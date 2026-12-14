# Changelog

All notable changes to this blueprint repository are documented in this file.

## Unreleased

### Added
- Citation and archive metadata (`CITATION.cff`, `.zenodo.json`) and LLM index (`llms.txt`).
- Open-source community and governance documentation (`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `GOVERNANCE.md`, `SUPPORT.md`, `AGENTS.md`, `NOTICE`, `KNOWN-LIMITATIONS.md`, `docs/openssf-best-practices.md`, and `.github/ISSUE_TEMPLATE/`).
- CodeQL SAST (`.github/workflows/codeql.yml`), OpenSSF Scorecard (`.github/workflows/scorecard.yml`), `.editorconfig`, `.gitattributes`, and automated repository hygiene checker (`scripts/check_repo.mjs`).

## [1.0.0] - 2026-12-14

### Added
- Sample Node 22 HTTP service (`src/server.mjs`), AI summarizer with EU AI Act Art. 50 disclosure and operator kill switch (`src/ai/summarizer.mjs`), and Postgres personal-data schema (`src/db/schema.sql`).
- Hardened Terraform (`infra/main.tf`), digest-pinned non-root Dockerfile (`infra/Dockerfile`), and Open Threat Model (`security/app.otm.json`).
- Complete governance files: `SECURITY.md`, `.github/CODEOWNERS`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/dependabot.yml`, `.github/rulesets/main-protection.json`.
- Validated Privacy Data Map (`.fides/datamap.yml`) and AI Inventory (`.noru/ai-inventory.yml`).
- SHA-pinned, least-privilege CI, compliance (OIDC push), release (SBOM + SLSA build provenance), and source-backup GitHub Actions workflows.
