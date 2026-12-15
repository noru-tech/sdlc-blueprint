<p align="center">
  <img src="./docs/assets/sdlc-blueprint-logo.png" alt="sdlc-blueprint logo" width="480">
</p>

# Noru SDLC Blueprint

[![Release](https://img.shields.io/github/v/release/noru-tech/sdlc-blueprint)](https://github.com/noru-tech/sdlc-blueprint/releases/latest)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25197624.svg)](https://doi.org/10.5281/zenodo.25197624)
[![CI](https://github.com/noru-tech/sdlc-blueprint/actions/workflows/ci.yml/badge.svg)](https://github.com/noru-tech/sdlc-blueprint/actions/workflows/ci.yml)
[![Compliance](https://github.com/noru-tech/sdlc-blueprint/actions/workflows/compliance.yml/badge.svg)](https://github.com/noru-tech/sdlc-blueprint/actions/workflows/compliance.yml)
[![CodeQL](https://github.com/noru-tech/sdlc-blueprint/actions/workflows/codeql.yml/badge.svg)](https://github.com/noru-tech/sdlc-blueprint/actions/workflows/codeql.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/noru-tech/sdlc-blueprint/badge)](https://scorecard.dev/viewer/?uri=github.com/noru-tech/sdlc-blueprint)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Reference repository demonstrating end-to-end **SDLC, Privacy Data Map, and AI Inventory**
compliance evidence collection for **ISO/IEC 27001 & 27002:2022**, **SOC 2**, **FedRAMP 20x**,
**GDPR**, **ISO/IEC 42001**, **EU AI Act**, **NIS2**, and **PCI DSS** — supporting **both** Noru
collection paths out of the box:

1. **Path 1 — Noru Code (GitHub App):** Connect this repository in Noru and get automatic,
   continuous SDLC, Privacy Data Map, and AI Inventory evidence with zero custom CI scripts.
2. **Path 2 — [`noru-grc-engineering`](https://github.com/noru-tech/noru-grc-engineering) + CI/CD OIDC:**
   Use committed GRC manifests (`.fides/datamap.yml`, `.noru/ai-inventory.yml`, `.noru/enforcement.yml`),
   standard CI scanners, and short-lived OIDC tokens (`POST /v1/oidc/token`) to push the exact same
   canonical evidence (`POST /v1/sdlc/evidence/batch`, `POST /v1/privacy/datamaps`,
   `POST /v1/ai-register/inventory`).

---

## Repository Layout

| Path | Compliance purpose |
| --- | --- |
| `src/server.mjs` | Hardened Node 22 HTTP API with security headers and input validation |
| `src/ai/summarizer.mjs` | AI feature with `store: false`, operator kill switch, and EU AI Act Art. 50 disclosure |
| `src/db/schema.sql` | Relational personal-data schema feeding the Privacy Data Map (GDPR Art. 30) |
| `tests/server.test.mjs` | Automated unit + AI governance tests (`npm test`) |
| `tests/fixtures/users.fixture.json` | Clean synthetic RFC 2606 (`@example.com` / `@example.org`) test fixtures |
| `infra/main.tf` | Hardened Terraform configuration (uniform access, public access prevention, versioning) |
| `infra/Dockerfile` | Digest-pinned Node 22 LTS slim image running as non-root `USER node` |
| `security/app.otm.json` | Committed Open Threat Model (OTM 0.2.0) documenting threats and mitigations |
| `.fides/datamap.yml` | Validated Fideslang Privacy Data Map synced to Noru Privacy Data Map |
| `.noru/ai-inventory.yml` | Validated AI Inventory manifest synced to Noru AI Register |
| `.noru/enforcement.yml` | Repository GRC enforcement policy |
| `.github/CODEOWNERS` | Full-repository ownership (`* @noru-tech/engineering`) + security review paths |
| `.github/PULL_REQUEST_TEMPLATE.md` | Structured change record (Description, Linked Issue, Impact, Tests, Rollback) |
| `.github/dependabot.yml` | Automated dependency updates across `npm`, `github-actions`, `docker`, and `terraform` |
| `.github/rulesets/main-protection.json` | Branch protection ruleset template requiring PRs, CODEOWNERS, and green checks |
| `.github/workflows/ci.yml` | SHA-pinned tests, SBOM generation, OTM check, and container hygiene check |
| `.github/workflows/compliance.yml` | Offline manifest validation on PRs + OIDC SDLC/Privacy/AI push on `main` & weekly schedule |
| `.github/workflows/release.yml` | Production-gated release with CycloneDX SBOM and SLSA build provenance (`actions/attest-build-provenance`) |
| `.github/workflows/source-backup.yml` | Weekly off-platform git bundle verification and backup mirror template |
| `SECURITY.md`, `CHANGELOG.md`, `LICENSE` | Vulnerability disclosure policy, release history, and license |

---

## Quick Start — Path 1: Noru Code (GitHub App)

1. In Noru, open **Settings → Integrations → Code** and install the **Noru Code** GitHub App on your fork or repository.
2. Default SDLC, Privacy Data Map, and AI Inventory capabilities are enabled automatically on connect; optionally click **Enable PR gates** to enforce change-record, SAST/SCA/IaC/secrets diff checks, and threat-model checks on every pull request.
3. Wait for the initial sync to complete. Each evidence item appears in the **Evidence Vault** with direct deep links to **Code → Changes**, **Code → Repositories**, **Privacy → Data Map**, and **Privacy → AI Register**.
4. If an emergency hotfix is ever merged without standard pre-merge review, resolve the exception directly in **Code → Changes** with a disposition (`retrospectively_reviewed`, `emergency_documented`, or `remediated`) and rationale so your population control reflects the resolved state cleanly.

---

## Quick Start — Path 2: `noru-grc-engineering` + CI/CD OIDC

1. Fork or copy this repository template.
2. In Noru, open **Settings → Developer → CI trust** and create an OIDC trust record bound to:
   - **Repository:** `<your-org>/<your-repo>`
   - **Ref:** `refs/heads/main`
   - **Scopes:** `write:evidence`, `write:privacy`, `write:ai-inventory`
3. In GitHub **Settings → Secrets and variables → Actions → Variables**, add:
   - `NORU_TRUST_ID` = your trust record id from step 2
   - `NORU_API_URL` = `https://api.noru.tech` (optional; defaults to `https://api.noru.tech`)
4. Push to `main` (or manually trigger `.github/workflows/compliance.yml`). The job exchanges its GitHub Actions OIDC JWT at `POST /v1/oidc/token` for a 15-minute scoped token and pushes:
   - Normalized SDLC posture, SBOM, license, test, and threat-model items → `POST /v1/sdlc/evidence/batch`
   - `.fides/datamap.yml` → `POST /v1/privacy/datamaps`
   - `.noru/ai-inventory.yml` → `POST /v1/ai-register/inventory`

Pull requests and forks never require credentials — `compliance.yml` runs offline validation and dry-run posture checks on every PR and skips upload when `NORU_TRUST_ID` is unset.

---

## Control Coverage Matrix (Representative Mapping)

Both Path 1 (Noru Code) and Path 2 (`POST /v1/sdlc/evidence/batch`) evaluate the exact same
canonical proof predicates in Noru so evidence qualifies consistently across frameworks:

| SDLC / Privacy / AI Signal | ISO 27001 / 27002:2022 | SOC 2 (TSC) | Other Frameworks |
| --- | --- | --- | --- |
| Pull request reviews & SoD (`pr_review`) | A.8.32 | CC8.1 | FedRAMP 20x, PCI DSS |
| Branch protection rulesets (`branch_rules`) | A.8.4, A.8.32 | CC8.1 | FedRAMP 20x |
| Change records & impact (`change_record`) | A.8.32 | CC8.1 | ISO 27001, DORA |
| Automated CI testing & PR gates (`ci_testing`, `pr_report`) | A.8.29, A.8.25 | CC8.1, CC7.1 | NIS2, PCI DSS |
| Static analysis (`sast`, `code_scanning`) | A.8.28 | CC7.1, CC8.1 | FedRAMP 20x, PCI DSS |
| Dependency / SCA & updates (`dependencies`, `dependency_updates`) | A.8.8 | CC7.1 | EU CRA, NIS2, FedRAMP 20x |
| SBOM & open-source licenses (`sbom`, `licenses`) | A.5.19, A.5.32 | CC9.2 | EU CRA, FedRAMP 20x |
| Build provenance & signed commits (`provenance`, `signed_commits`) | A.8.25, A.8.32 | CC8.1 | SLSA, FedRAMP 20x |
| Hardened CI pipelines (`actions_hardening`) | A.8.25, A.8.9 | CC6.1, CC8.1 | OpenSSF, NIS2 |
| IaC & container hygiene (`iac_scan`, `container_images`, `eol_runtimes`) | A.8.9, A.8.8 | CC6.1, CC7.1 | CIS v8, PCI DSS |
| Secret scanning (`secrets_scan`, `secrets_scanning`) | A.8.28, A.8.24 | CC6.1 | FedRAMP 20x |
| Threat modelling (`threat_model`) | A.8.25, A.8.26 | CC3.2 | NIS2, EU CRA |
| Test data sanitization (`test_data`) | A.8.33 | CC8.1 | GDPR |
| Environments & deploy approvals (`environments`, `deploy_approval`) | A.8.31, A.8.32 | CC8.1 | PCI DSS, SOC 2 |
| Governance docs & backup (`repo_docs`, `repo_inventory`, `source_backup`, `advisories`) | A.5.9, A.8.13, A.8.8 | CC7.1, A1.2 | ISO 27001 |
| Privacy Data Map (`.fides/datamap.yml`) | A.5.34, A.8.10 | P1–P8 | GDPR Art. 30 |
| AI Inventory (`.noru/ai-inventory.yml`) | — | — | ISO/IEC 42001, EU AI Act Art. 50 |

> **Audit integrity note:** Automated SDLC tools never auto-satisfy human-owned policies,
> procedures, management reviews, third-party penetration tests, or completed DPIAs. Those remain
> human-owned records in Noru.

---

## Local Verification

```bash
npm test
npm run check
npm run sbom -- /tmp/sbom.cdx.json
```

## Trust & Open-Source Practices

- **Pinned, least-privilege workflows.** Every workflow declares top-level `permissions: contents: read` and pins every third-party GitHub Action to a 40-character commit SHA; `npm run check` fails CI otherwise.
- **Static analysis & supply-chain checks.** [CodeQL](./.github/workflows/codeql.yml) scans JavaScript/TypeScript and GitHub Actions; [OpenSSF Scorecard](./.github/workflows/scorecard.yml) publishes weekly results; [docs/openssf-best-practices.md](./docs/openssf-best-practices.md) maps every criterion to repository evidence.
- **Honest scope boundaries.** See [KNOWN-LIMITATIONS.md](./KNOWN-LIMITATIONS.md) for what this blueprint proves and what remains human-owned.
- **Private vulnerability reporting.** Follow [SECURITY.md](./SECURITY.md) or submit a [private security advisory](https://github.com/noru-tech/sdlc-blueprint/security/advisories/new).

## Citing This Repository

Releases are archived on Zenodo under DOI [10.5281/zenodo.25197624](https://doi.org/10.5281/zenodo.25197624). Machine-readable [CITATION.cff](./CITATION.cff) and [.zenodo.json](./.zenodo.json) metadata are included (GitHub also renders the **Cite this repository** button in the sidebar).

```bibtex
@software{noru_sdlc_blueprint_2026,
  author       = {{Noru}},
  title        = {{sdlc-blueprint: reference repository for full SDLC, Privacy Data Map, and AI Inventory compliance automation}},
  year         = {2026},
  version      = {1.0.0},
  license      = {MIT},
  doi          = {10.5281/zenodo.25197624},
  url          = {https://doi.org/10.5281/zenodo.25197624}
}
```

## Community & Governance

- [Contributing guidelines](./CONTRIBUTING.md) · [Code of Conduct](./CODE_OF_CONDUCT.md) · [Governance](./GOVERNANCE.md) · [Support](./SUPPORT.md)
- [AI agent instructions](./AGENTS.md) · [LLM index (`llms.txt`)](./llms.txt) · [Third-party attributions (`NOTICE`)](./NOTICE) · [Changelog](./CHANGELOG.md)

Maintained by [Noru](https://noru.tech), a continuous compliance platform.
