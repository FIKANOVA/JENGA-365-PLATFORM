# V0 baseline and recovery evidence

Checked 1 January 2027 for FIK-146. This is a source and historical evidence check; it is not a current Vercel Preview verification.

## Source baseline

- This worktree starts at `origin/main` revision `b8538aa5c0d867e08b7fc00aa44ea8d0422acdbe` in the local Jenga365 clone. The remote named `origin` points to `/home/moseti/Projects/Jenga365/code`; this check did not fetch GitHub.
- The seven stalled October changes are the separate FIK-10 through FIK-17 sequence: `a544a6f`, `8599236`, `19848bd`, `e1e9a89`, `8e044a5`, `4fb8311`, `b8538aa`. All seven are present in the local Git history. The later V0–V3 sequence from `a776169` to `2e80fb6` contains five commits: `ef503c7`, `4201cd6`, `a5cdd87`, `a3457c1`, `2e80fb6`. Both sets remain untouched.
- The original Jenga365 checkout is on `fik-16-guest-checkout-receipts`. It has two stashes: `cf863094` (header and hero work) and `d1fb8b7d` (image management work). Both were listed without applying or dropping them.

## Historical Preview record

`MILESTONES.md` at commit `b698d1e` records V3 deployment `dpl_EynjG5oMfeDBVBtZcSEd82QgXEZs` as Ready at `a3457c1`. It records signed-out first responses of 200 for `/`, `/about`, `/pillars`, `/sports-for-change`, `/impact`, `/get-involved` and `/events`, and 308 from `/partner` to `/get-involved#sponsors`. That document was updated 15 December 2026. These responses have **not** been repeated against the current review deployment.

The same historical record lists V1 at `ef503c7`, V2 at `4201cd6`, and a later FIK-11/FIK-12 Preview deployment `dpl_6gjGbdwdMdvfwBx1ppDDRJbJC2e6`. A deployment ID alone does not establish the current URL, SHA, isolation or rollback path.

## Current checks still required

| Check | State | Evidence needed |
|---|---|---|
| Current Vercel Preview URL and SHA | Open | Deployment metadata tying URL to an exact commit. |
| Rollback revision and path | Open | A deployable prior revision and documented CI rollback route. |
| Seven stalled commits | Checked | The older FIK-10 through FIK-17 commits are present; the five V0–V3 commits are a different set. |
| Eight guest first responses | Open | One signed-out capture from the same current Preview SHA, including Location and final destination. |
| Private-route denial | Open | Signed-out first responses for staff, member and write routes on that Preview. |
| Preview isolation | Open | Deployment environment bindings and email sink or equivalent, checked without exposing credentials. |

No production traffic, stashes or deployment configuration were changed during this check.

## Authenticated Vercel check · 1 January 2027

The Vercel CLI is authenticated as `jengaccclxv-4926` and lists team `jengaccclxv-4926s-projects` and project `jenga-365-platform-bvjh`. The V0–V3 Preview deployment `dpl_EynjG5oMfeDBVBtZcSEd82QgXEZs` is still Ready at full SHA `a3457c1e7feae48ede9177d0615e1dc283f41f21`, URL `https://jenga-365-platform-bvjh-piodqasf5-jengaccclxv-4926s-projects.vercel.app`.

The later Ready deployment on the same branch is `dpl_6gjGbdwdMdvfwBx1ppDDRJbJC2e6` at `a18d9a6675ebba32fd65c38871b93e22e412b215`, URL `https://jenga-365-platform-bvjh-qc3rhggjz-jengaccclxv-4926s-projects.vercel.app`. A signed-out first-response check of the six public pages, `/partner`, `/events`, `/dashboard` and `/admin` on this later deployment returned **302 to Vercel SSO** for every path. The gate prevents verification of application route statuses from an anonymous request. The older route results remain historical evidence only. The existing protection was not changed.

The current production deployment is `dpl_C7MbGWujbRPWbkfB88McX9aAEGvL` at `912d28c2d7103a915f19870ba67cb9a0a89b22c4` on `main`. Its predecessor in the deployment list is `dpl_7k7BZTjmxCHF4yCZN2xmZDLKU1Ga` at `e8cb8d9289177a7ef3d237d58e265cda826e80df`. This establishes deployment history, **not** an authorised rollback choice or tested rollback path. The local clone's `origin/main` is older than the deployed production revision and must not be used as a release baseline without fetching and reconciliation.

Using authenticated `vercel curl` on deployment `dpl_6gjGbdwdMdvfwBx1ppDDRJbJC2e6`, the application first responses were: `/`, `/about`, `/pillars`, `/sports-for-change`, `/impact`, `/get-involved` and `/events` **200**; `/partner` **308** to `/get-involved#sponsors`; `/dashboard` and `/admin` **307** to `/login?next=` with the respective path. The CLI explicitly says this access bypasses Deployment Protection for the request. These are application responses through existing authorised access; they do not show that the Preview is publicly accessible. Ordinary anonymous requests still receive Vercel SSO 302.

The Vercel Preview environment listing shows shared configuration entries scoped to **Production, Preview and Development** for `SANITY_API_TOKEN`, `PAYSTACK_SECRET_KEY`, `PAYSTACK_WEBHOOK_SECRET`, `RESEND_API_KEY`, `SUPERADMIN_PASSWORD`, `OPENROUTER_API_KEY`, `KOBO_WEBHOOK_SECRET` and `CRON_SECRET`, among others. This is a metadata observation; no secret value was read or recorded in this evidence. It does not prove that the inspected branch has no override for every variable, but it is enough to **fail the isolation gate pending an explicit binding audit**. No synthetic submission, email, payment or database write should target this Preview until isolation is proved.
