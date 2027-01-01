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
- Preview isolation — shared Production/Preview/Development credential entries were found; branch-specific overrides and safe sinks must be proved before Preview writes.
- Recovery baseline — need the authorised, deployable rollback revision and path.

## Deviations
- The seven stalled October commits and later five V0–V3 commits were initially conflated. Both sequences are now separately identified in the evidence.

## Blocked
- Rollback approval — current and prior production deployments are identified, but the rollback choice and CI path remain unapproved and untested.

## Proposed additions
- None.
