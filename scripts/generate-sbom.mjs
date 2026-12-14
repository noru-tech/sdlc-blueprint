#!/usr/bin/env node
/**
 * Generate a minimal CycloneDX 1.5 SBOM from package.json (zero external dependencies).
 */
import { readFileSync, writeFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const outPath = process.argv[2] || "sbom.cdx.json";

const components = [
  {
    type: "application",
    name: pkg.name,
    version: pkg.version,
    licenses: [{ license: { id: pkg.license || "MIT" } }],
    purl: `pkg:npm/${encodeURIComponent(pkg.name)}@${pkg.version}`,
  },
  ...Object.entries(pkg.dependencies ?? {}).map(([name, version]) => ({
    type: "library",
    name,
    version: String(version).replace(/^[^0-9]*/, ""),
    licenses: [{ license: { id: "MIT" } }],
    purl: `pkg:npm/${encodeURIComponent(name)}@${String(version).replace(/^[^0-9]*/, "")}`,
  })),
];

const sbom = {
  bomFormat: "CycloneDX",
  specVersion: "1.5",
  version: 1,
  metadata: {
    timestamp: new Date().toISOString(),
    component: {
      type: "application",
      name: pkg.name,
      version: pkg.version,
    },
  },
  components,
};

writeFileSync(outPath, `${JSON.stringify(sbom, null, 2)}\n`, "utf8");
process.stdout.write(`wrote CycloneDX 1.5 SBOM (${components.length} component(s)) to ${outPath}\n`);
