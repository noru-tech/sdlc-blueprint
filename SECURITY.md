# Security Policy

## Supported Versions

Security fixes are applied to the latest commit on `main` and the latest tagged release listed in
[CHANGELOG.md](./CHANGELOG.md).

| Version | Supported |
| --- | --- |
| Latest 1.x release (`main`) | Yes |
| Earlier releases | No |

## Reporting a Vulnerability

Please report security vulnerabilities privately. Do **not** open a public GitHub issue for an
unfixed vulnerability.

- **Preferred:** [GitHub Private Vulnerability Reporting](https://github.com/noru-tech/sdlc-blueprint/security/advisories/new)
- **Email:** `security@noru.tech` with subject prefix `[SECURITY] sdlc-blueprint`

Include the affected file or workflow, reproduction steps, and expected impact.

## Response & Remediation Targets

| Severity | Initial Acknowledgement | Target Remediation SLA |
| --- | --- | --- |
| Critical | 24 hours | 7 days |
| High | 48 hours | 14 days |
| Medium | 5 business days | 30 days |
| Low | 10 business days | 90 days |

## Threat Model & Controls

This repository is a public blueprint that teams copy into real repositories. Key threats and
enforced controls:

1. **Supply-chain compromise in CI workflows** — Every workflow declares top-level
   `permissions: contents: read`, grants write permissions only to the specific job that needs them,
   never uses `pull_request_target` with untrusted checkouts, and pins every third-party GitHub
   Action to a full 40-character commit SHA (verified by `npm run check` and CodeQL Actions analysis).
2. **Credential exposure on pull requests or forks** — Pull request workflows run offline without
   secrets. The OIDC evidence push runs only off pull requests (`if: github.event_name != 'pull_request'`),
   uses short-lived RFC 8693 OIDC tokens rather than long-lived API keys, and skips cleanly when
   `vars.NORU_TRUST_ID` is unset.
3. **Floating or privileged container images** — `infra/Dockerfile` pins its base image by immutable
   `@sha256:` digest and runs as the non-root `node` user (enforced in CI).
4. **Accidental secret or personal-data commits** — `npm run check` scans for credential-shaped
   strings and checks test fixtures for non-RFC 2606 email domains on every pull request.

## Secret Handling

This repository is public. Never commit:

- Noru API keys, OIDC trust tokens, or bearer tokens
- Cloud credentials or private keys
- Real customer identifiers, personal data, or production audit logs
- Machine-local `.noru/.cache/` files (ignored via `.gitignore`)
