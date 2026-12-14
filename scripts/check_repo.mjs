#!/usr/bin/env node
/**
 * Offline repository hygiene and conformance checker (zero external dependencies).
 *
 * Enforces every claim made in README.md, CONTRIBUTING.md, and SECURITY.md:
 * 1. Every GitHub Actions workflow declares top-level read-only `permissions:` and pins
 *    every third-party `uses:` action to a 40-character commit SHA.
 * 2. `package.json` and `CITATION.cff` agree on the release version.
 * 3. `infra/Dockerfile` pins base images by `@sha256:` digest and sets a non-root USER.
 * 4. `security/app.otm.json` is valid Open Threat Model JSON with threats and mitigations.
 * 5. `tests/fixtures/` uses only RFC 2606 synthetic email domains.
 * 6. No credential-shaped strings appear anywhere in tracked source/docs.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const problems = [];

function checkWorkflows() {
  const wfDir = join(ROOT, ".github", "workflows");
  const files = readdirSync(wfDir).filter((f) => f.endsWith(".yml") || f.endsWith(".yaml")).sort();
  const usesRe = /^\s*(?:-\s+)?uses:\s*['"]?([^\s'"#]+)/gm;

  for (const file of files) {
    const rel = `.github/workflows/${file}`;
    const text = readFileSync(join(wfDir, file), "utf8");
    const topPerm = text.match(/^permissions:(.*)$/m);
    if (!topPerm) {
      problems.push(`${rel}: missing top-level permissions block`);
    } else if (/write-all/.test(topPerm[1]) || /^permissions:\n(?:  .*\n)*  [\w-]+:\s*write\b/m.test(text)) {
      problems.push(`${rel}: top-level permissions must be read-only; grant write per job`);
    }
    if (/pull_request_target\b/.test(text)) {
      problems.push(`${rel}: must never use pull_request_target`);
    }
    for (const match of text.matchAll(usesRe)) {
      const ref = match[1];
      if (ref.startsWith("./") || ref.startsWith("docker://")) continue;
      const at = ref.lastIndexOf("@");
      const sha = at >= 0 ? ref.slice(at + 1) : "";
      if (!/^[0-9a-f]{40}$/.test(sha)) {
        problems.push(`${rel}: action '${ref}' is not pinned to a 40-character commit SHA`);
      }
    }
  }
}

function checkCitationSync() {
  const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
  const cff = readFileSync(join(ROOT, "CITATION.cff"), "utf8");
  const verMatch = cff.match(/^version:\s*["']?([^"'\s]+)["']?/m);
  if (!verMatch) {
    problems.push("CITATION.cff: missing version field");
  } else if (verMatch[1] !== pkg.version) {
    problems.push(`CITATION.cff version (${verMatch[1]}) disagrees with package.json (${pkg.version})`);
  }
  const zenodoPath = join(ROOT, ".zenodo.json");
  if (!existsSync(zenodoPath)) {
    problems.push("missing .zenodo.json");
  } else {
    JSON.parse(readFileSync(zenodoPath, "utf8"));
  }
}

function checkDockerfile() {
  const text = readFileSync(join(ROOT, "infra", "Dockerfile"), "utf8");
  const froms = [...text.matchAll(/^\s*FROM\s+(?:--platform=\S+\s+)?(\S+)/gim)];
  if (froms.length === 0) {
    problems.push("infra/Dockerfile: missing FROM instruction");
  }
  for (const [, image] of froms) {
    if (image.toLowerCase() === "scratch") continue;
    if (!/@sha256:[0-9a-f]{64}$/.test(image)) {
      problems.push(`infra/Dockerfile: base image '${image}' is not digest-pinned (@sha256:...)`);
    }
  }
  if (!/^\s*USER\s+(?:node|nonroot|[1-9][0-9]*)\b/m.test(text)) {
    problems.push("infra/Dockerfile: must run as a non-root USER");
  }
}

function checkOtm() {
  const otm = JSON.parse(readFileSync(join(ROOT, "security", "app.otm.json"), "utf8"));
  if (!otm.otmVersion || !Array.isArray(otm.threats) || otm.threats.length === 0) {
    problems.push("security/app.otm.json: must declare otmVersion and at least one threat");
  }
  if (!Array.isArray(otm.mitigations) || otm.mitigations.length === 0) {
    problems.push("security/app.otm.json: must declare at least one mitigation");
  }
}

function checkFixtures() {
  const dir = join(ROOT, "tests", "fixtures");
  const safeDomains = new Set(["example.com", "example.org", "example.net", "example.test", "test.invalid"]);
  const emailRe = /[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isFile()) continue;
    const content = readFileSync(full, "utf8");
    for (const m of content.matchAll(emailRe)) {
      if (!safeDomains.has(m[1].toLowerCase())) {
        problems.push(`tests/fixtures/${name}: non-synthetic email domain '${m[1]}'`);
      }
    }
  }
}

function checkSecrets() {
  const patterns = [
    [/\bnoru_[A-Za-z0-9]{12,}/, "Noru API key"],
    [/\bsk-[A-Za-z0-9]{20,}/, "OpenAI-style secret key"],
    [/Bearer\s+[A-Za-z0-9._~+/=-]{20,}/, "bearer token"],
    [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
    [/\bgh[pousr]_[A-Za-z0-9]{20,}/, "GitHub token"],
  ];
  const allowedExts = new Set([".mjs", ".js", ".json", ".yml", ".yaml", ".md", ".txt", ".sql", ".tf", ".cff"]);
  const skipDirs = new Set([".git", "node_modules", ".noru-toolkit"]);

  function walk(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (skipDirs.has(entry.name)) continue;
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (allowedExts.has(extname(entry.name)) || entry.name === "Dockerfile") {
        const text = readFileSync(full, "utf8");
        for (const [re, label] of patterns) {
          const match = text.match(re);
          if (match && !match[0].includes("<") && !match[0].includes("${")) {
            problems.push(`${relative(ROOT, full)}: looks like a ${label}`);
          }
        }
      }
    }
  }
  walk(ROOT);
}

checkWorkflows();
checkCitationSync();
checkDockerfile();
checkOtm();
checkFixtures();
checkSecrets();

if (problems.length > 0) {
  for (const p of problems) {
    process.stderr.write(`FAIL: ${p}\n`);
  }
  process.exit(1);
}

process.stdout.write("OK: workflows, citation metadata, Dockerfile, OTM, fixtures, and secret hygiene are clean.\n");
