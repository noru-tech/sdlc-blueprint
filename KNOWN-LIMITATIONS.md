# Known limitations

A transparent index of what this blueprint repository demonstrates, what it deliberately excludes,
and what still requires human ownership in a real organization.

## Automated evidence vs. human-owned controls

- **Policies, procedures, management reviews, and training are not automated here.** Automated SDLC
  scans and CI workflows never satisfy policy, procedure, review, agreement, plan, standard, or
  training requirements. Those remain human-owned records in Noru.
- **Third-party penetration testing is out of scope.** SAST, SCA, IaC, and passive DAST checks do
  not substitute for an independent penetration test report.
- **Completed DPIAs remain human-owned.** The committed `.fides/datamap.yml` records data
  categories, systems, and processing purposes (GDPR Art. 30); high-risk processing still requires
  a formal DPIA review and sign-off.

## Reference-repository boundaries

- **No live cloud deployment or production database.** `infra/main.tf` and `src/db/schema.sql` are
  minimal, hardened reference templates for static IaC and Privacy Data Map scanning; they are not
  applied against a live cloud project by this repository's CI.
- **No Noru organization credentials are stored in this public repo.** The `Compliance / sdlc-push`
  job in `.github/workflows/compliance.yml` runs in fork-safe skip mode until you configure
  `vars.NORU_TRUST_ID` in your own fork or repository.
- **Production environment reviewer gates must be assigned per organization.** GitHub environments
  (`staging`, `production`) are created as part of the blueprint, but required human reviewers must
  be configured by each adopting organization.
- **Source backup mirroring is a template.** `.github/workflows/source-backup.yml` verifies a full
  `git bundle` weekly; pushing that bundle to an off-platform mirror requires configuring your own
  `BACKUP_MIRROR_URL` and dedicated backup credentials.
- **Zero-dependency SBOM.** Because this blueprint deliberately keeps zero external runtime npm
  dependencies, `scripts/generate-sbom.mjs` emits a minimal CycloneDX 1.5 SBOM for the application
  component itself. Production repositories with third-party lockfiles should generate SBOMs from
  their lockfile (for example with Syft, cdxgen, or GitHub Dependency Graph) and pair them with
  OSV-Scanner or Trivy.
