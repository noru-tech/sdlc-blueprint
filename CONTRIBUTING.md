# Contributing to sdlc-blueprint

Thank you for helping improve this reference repository. Every file here is a working example that
teams copy into real production repositories, so we keep it minimal, honest, deterministic, and
strictly verified.

## Everything here is public

This repository and every pull request against it are world-readable. Never commit or paste:

- Real API keys, bearer tokens, OIDC tokens, or credentials (use `<NORU_API_KEY>` or `${VAR}` placeholders).
- Real customer identifiers, personal data, production schemas, or audit evidence (use RFC 2606
  synthetic domains such as `example.com` and `example.org` in fixtures).
- Private internal paths, undocumented endpoints, or internal implementation details. Every API
  endpoint or scope referenced here must be part of the published Noru API (`https://api.noru.tech/llms.txt`).

## Ground rules

- **Zero runtime dependencies.** The sample service (`src/`), tests (`tests/`), SBOM generator
  (`scripts/generate-sbom.mjs`), and repository hygiene checker (`scripts/check_repo.mjs`) use
  Node.js built-ins only so forks stay fast, reproducible, and free of third-party noise.
- **Pinned and least-privilege CI.** Every workflow under `.github/workflows/` must declare
  top-level `permissions: contents: read` (granting write permissions only on the specific job that
  needs them) and pin every third-party GitHub Action to a full 40-character commit SHA.
- **Keep manifests in sync with code.** If you change `src/ai/`, update `.noru/ai-inventory.yml`.
  If you change `src/db/schema.sql`, update `.fides/datamap.yml`. If you change the architecture or
  trust boundaries, update `security/app.otm.json`.
- **Every claim gets a check.** Any guarantee stated in `README.md` or `SECURITY.md` must be
  enforced by `npm test`, `npm run check`, or a workflow step.
- **Update `CHANGELOG.md`** for user-visible changes, and keep `package.json` and `CITATION.cff`
  versions in sync on releases.

## Local verification

Before opening a pull request, run:

```bash
npm test
npm run check
npm run sbom -- /tmp/sbom.cdx.json
git diff --check
```

## Pull request process

1. Branch from `main` (direct pushes to `main` are blocked by the branch protection ruleset).
2. Fill out all sections of `.github/PULL_REQUEST_TEMPLATE.md` (Description, Linked Issue, Impact
   Assessment, Test Evidence, Rollback Plan).
3. Ensure both required checks (`CI / test-and-scan` and `Compliance / sdlc-verify`) pass and at
   least one independent reviewer / CODEOWNER approves.
4. Keep commits clean and descriptive (Conventional Commits such as `feat:`, `fix:`, `docs:`, `chore:`).

## Licensing

By contributing, you agree that your contributions are licensed under this repository's
[MIT License](./LICENSE).
