# Progress: Jenga365 V0
Last session: 2027-01-01

## Done
- Approved the V0 spec and created an isolated FIK-146 worktree from the local `origin/main` revision.
- Inventoried the five identifiable V0–V3 commits and both preserved stashes in `V0-EVIDENCE.md`.
- Extracted the historical Preview route results, with their date and revision, without treating them as current results.
- Verified the Vercel team, project, two V0–V3 Preview deployments and current production SHA through the authenticated CLI.
- Ran signed-out first-response checks on the later V0–V3 Preview; Vercel SSO intercepted every path.

## In progress
- Current Preview checks — deployment URL and SHA are known; application responses remain behind Vercel SSO.
- Recovery baseline — need the authorised, deployable rollback revision and path.

## Deviations
- The roadmap says seven stalled commits; the named V0–V3 range contains five. The evidence records the discrepancy without altering history.

## Blocked
- Application route verification — Vercel SSO returns 302 before the app. The release owner can review signed in through the existing protection; an approved automation bypass credential is the alternative path. Do not disable protection merely to run tests.

## Proposed additions
- None.
