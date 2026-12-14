# Working in this repository

Read [CONTRIBUTING.md](./CONTRIBUTING.md) before making changes.

## Rules

- **Everything here is public.** Never commit credentials, customer data, private Noru repository
  paths, or undocumented endpoints.
- **Zero runtime dependencies.** Keep `src/`, `tests/`, and `scripts/` on Node.js built-ins only.
- **Hardened workflows.** Every file in `.github/workflows/` must keep top-level
  `permissions: contents: read` and pin every third-party `uses:` action to a 40-character SHA.
- **Keep governance artifacts aligned with code.** Update `.fides/datamap.yml` for schema changes,
  `.noru/ai-inventory.yml` for AI changes, `security/app.otm.json` for architecture/threat changes,
  and `CHANGELOG.md` for user-visible changes.
- **Verify before opening a PR:**

```bash
npm test
npm run check
npm run sbom -- /tmp/sbom.cdx.json
git diff --check
```
