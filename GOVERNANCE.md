# Governance

This document describes how `noru-tech/sdlc-blueprint` is governed.

## Overview

`sdlc-blueprint` is an open-source reference repository maintained by [Noru](https://noru.tech) with
community input. As a compliance blueprint, this repository models the same traceability,
accountability, and security controls it documents.

## Roles

- **Maintainers** — Noru team members responsible for repository direction, security review,
  manifest accuracy, and releases. They triage issues, review pull requests, and hold merge rights.
- **Contributors** — Anyone who submits issues, pull requests, examples, or documentation under
  our [Code of Conduct](./CODE_OF_CONDUCT.md) and [Contributing guidelines](./CONTRIBUTING.md).

## Decision Making

- Routine improvements are reviewed and merged by maintainers via pull request with at least one
  independent approval and passing CI/compliance checks.
- For changes affecting control mappings, security posture, or manifest schemas, correctness and
  auditability take precedence over speed.
- Changes to governance, rulesets, or security policies are made through pull request so the
  history of decisions remains transparent and auditable.

## Contact

For questions about governance or maintainership, open a GitHub issue or discussion. For security
matters, follow [SECURITY.md](./SECURITY.md).
