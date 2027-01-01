# V0 baseline and recovery evidence

Checked 1 January 2027 for FIK-146. This is a source and historical evidence check; it is not a current Vercel Preview verification.

## Source baseline

- This worktree starts at `origin/main` revision `b8538aa5c0d867e08b7fc00aa44ea8d0422acdbe` in the local Jenga365 clone. The remote named `origin` points to `/home/moseti/Projects/Jenga365/code`; this check did not fetch GitHub.
- The isolated earlier V0–V3 sequence from `a776169` to `2e80fb6` contains **five** commits: `ef503c7`, `4201cd6`, `a5cdd87`, `a3457c1`, `2e80fb6`. The roadmap says seven stalled commits, so two remain unidentified. Do not rewrite this sequence until the discrepancy is resolved.
- The original Jenga365 checkout is on `fik-16-guest-checkout-receipts`. It has two stashes: `cf863094` (header and hero work) and `d1fb8b7d` (image management work). Both were listed without applying or dropping them.

## Historical Preview record

`MILESTONES.md` at commit `b698d1e` records V3 deployment `dpl_EynjG5oMfeDBVBtZcSEd82QgXEZs` as Ready at `a3457c1`. It records signed-out first responses of 200 for `/`, `/about`, `/pillars`, `/sports-for-change`, `/impact`, `/get-involved` and `/events`, and 308 from `/partner` to `/get-involved#sponsors`. That document was updated 15 December 2026. These responses have **not** been repeated against the current review deployment.

The same historical record lists V1 at `ef503c7`, V2 at `4201cd6`, and a later FIK-11/FIK-12 Preview deployment `dpl_6gjGbdwdMdvfwBx1ppDDRJbJC2e6`. A deployment ID alone does not establish the current URL, SHA, isolation or rollback path.

## Current checks still required

| Check | State | Evidence needed |
|---|---|---|
| Current Vercel Preview URL and SHA | Open | Deployment metadata tying URL to an exact commit. |
| Rollback revision and path | Open | A deployable prior revision and documented CI rollback route. |
| Seven stalled commits | Open | Identify the two additional commits, or correct the roadmap count. |
| Eight guest first responses | Open | One signed-out capture from the same current Preview SHA, including Location and final destination. |
| Private-route denial | Open | Signed-out first responses for staff, member and write routes on that Preview. |
| Preview isolation | Open | Deployment environment bindings and email sink or equivalent, checked without exposing credentials. |

No production traffic, stashes or deployment configuration were changed during this check.
