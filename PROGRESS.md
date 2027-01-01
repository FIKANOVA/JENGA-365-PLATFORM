# Jenga365 implementation progress

## FIK-139 homepage recovery · 13 December 2026

The homepage on GitHub main at 1f695ca rejected when the optional Sanity events query failed. The homepage now omits events when the feed is unavailable or empty. The regression test reproduces the failure before the fix and verifies that returned events still render.

Production returned HTTP 500 before this work. The deployed SHA and server logs were unavailable then, so the production cause remained unconfirmed. Before a release, check Vercel logs against the failing request and verify the candidate in an isolated Preview. Revert the recovery commit if the candidate regresses the homepage.

The original checkout at b8538aa and its two stashes were preserved. No production deployment was attempted.

## FIK-146 V0 baseline · 1 January 2027

### Done
- Approved the V0 spec and created an isolated FIK-146 worktree from the local `origin/main` revision.
- Inventoried the five identifiable V0–V3 commits and both preserved stashes in `V0-EVIDENCE.md`.
- Extracted the historical Preview route results, with their date and revision, without treating them as current results.
- Verified the Vercel team, project, two V0–V3 Preview deployments and current production SHA through the authenticated CLI.
- Ran signed-out first-response checks on the later V0–V3 Preview; Vercel SSO intercepted every path.
- Used authenticated `vercel curl` to check application responses without changing Deployment Protection. Public and private route statuses matched the V0 expectations.

### In progress
- Preview isolation: shared Production/Preview/Development credential entries were found; branch-specific overrides and safe sinks must be proved before Preview writes.
- Recovery baseline: need the authorised, deployable rollback revision and path.

### Deviations
- The seven stalled October commits and later five V0–V3 commits were initially conflated. Both sequences are separately identified in the evidence.

### Blocked
- Rollback approval: current and prior production deployments are identified, but the rollback choice and CI path remain unapproved and untested.
