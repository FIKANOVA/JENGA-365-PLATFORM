# Progress: Jenga365 V0
Last session: 2027-01-01

## Done
- Approved the V0 spec and created an isolated FIK-146 worktree from the local `origin/main` revision.
- Inventoried the five identifiable V0–V3 commits and both preserved stashes in `V0-EVIDENCE.md`.
- Extracted the historical Preview route results, with their date and revision, without treating them as current results.
- Verified the Vercel team, project, two V0–V3 Preview deployments and current production SHA through the authenticated CLI.
- Ran signed-out first-response checks on the later V0–V3 Preview; Vercel SSO intercepted every path.
- Used authenticated `vercel curl` to check the application responses without changing Deployment Protection. Public and private route statuses match the V0 expectations.

## In progress
- Preview isolation — resource bindings and email handling remain to be verified.
- Recovery baseline — need the authorised, deployable rollback revision and path.

## Deviations
- The roadmap says seven stalled commits; the named V0–V3 range contains five. The evidence records the discrepancy without altering history.

## Blocked
- Rollback approval — current and prior production deployments are identified, but the rollback choice and CI path remain unapproved and untested.

## Proposed additions
- None.
