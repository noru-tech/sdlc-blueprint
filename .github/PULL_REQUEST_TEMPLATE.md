## Description
<!-- Summarize what changed and why. -->

## Linked Issue
<!-- Reference the issue or ticket authorizing this change (e.g. Closes #123). -->
- Closes #

## Impact Assessment
<!-- Describe security, privacy, AI governance, data-flow, or availability impact. -->
- Security / Privacy / AI impact:

## Test Evidence
<!-- Record automated tests and manual verification run before merge. -->
- [ ] `npm test` passes locally and in CI
- [ ] Privacy Data Map (`.fides/datamap.yml`) and AI Inventory (`.noru/ai-inventory.yml`) updated if data flows or AI systems changed

## Rollback Plan
<!-- Describe how to safely revert this change in production. -->
- Revert commit via PR or redeploy previous signed release tag.
