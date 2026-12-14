# OpenSSF Best Practices Self-Assessment

This document tracks how `noru-tech/sdlc-blueprint` satisfies the
[OpenSSF Best Practices](https://www.bestpractices.dev/) passing-level criteria with direct
evidence links.

| Area | Status | Evidence |
| --- | --- | --- |
| Project description, purpose, and usage | Met | [`README.md`](../README.md), [`llms.txt`](../llms.txt), [`KNOWN-LIMITATIONS.md`](../KNOWN-LIMITATIONS.md) |
| OSI-approved license & attribution | Met | [`LICENSE`](../LICENSE) (MIT), [`NOTICE`](../NOTICE) |
| Citation metadata | Met | [`CITATION.cff`](../CITATION.cff), [`.zenodo.json`](../.zenodo.json) |
| Contribution guidelines & governance | Met | [`CONTRIBUTING.md`](../CONTRIBUTING.md), [`GOVERNANCE.md`](../GOVERNANCE.md), [`CODE_OF_CONDUCT.md`](../CODE_OF_CONDUCT.md), [`SUPPORT.md`](../SUPPORT.md) |
| Public version control & branch protection | Met | Active `main` branch ruleset requiring PR review, CODEOWNERS, and passing status checks ([`.github/rulesets/main-protection.json`](../.github/rulesets/main-protection.json)) |
| Changelog & semantic versioning | Met | [`CHANGELOG.md`](../CHANGELOG.md), `package.json`, `CITATION.cff` (version sync enforced by `npm run check`) |
| Issue & PR templates | Met | [`.github/ISSUE_TEMPLATE/`](../.github/ISSUE_TEMPLATE/), [`.github/PULL_REQUEST_TEMPLATE.md`](../.github/PULL_REQUEST_TEMPLATE.md) |
| Private vulnerability reporting & SLA | Met | [`SECURITY.md`](../SECURITY.md) + GitHub Private Vulnerability Reporting enabled |
| Automated unit & repository hygiene tests | Met | `npm test` + `npm run check` in [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) |
| Static analysis (SAST) | Met | CodeQL (`javascript-typescript`, `actions`) in [`.github/workflows/codeql.yml`](../.github/workflows/codeql.yml) |
| Supply-chain security & provenance | Met | SHA-pinned Actions, top-level read-only permissions, digest-pinned non-root Dockerfile, Dependabot across all 4 ecosystems, CycloneDX SBOM, SLSA build provenance (`actions/attest-build-provenance`), OpenSSF Scorecard ([`.github/workflows/scorecard.yml`](../.github/workflows/scorecard.yml)) |
| No leaked credentials or PII | Met | Automated secret & RFC 2606 fixture check in `scripts/check_repo.mjs` |
