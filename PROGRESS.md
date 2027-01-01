# Progress: Jenga365 V1 partner logos
Last session: 2027-01-01

## Done
- Started from GitHub `main` at `912d28c` in a FIK-150 worktree.
- Changed the Sanity partner projection to require explicit publication, public artwork approval and an opaque permission reference. New records default to hidden.
- Replaced the repeated marquee with a single responsive grid and a guest-safe `/contact` invitation.
- Added regression tests for zero, one and three approved fixtures, duplicate IDs, legacy records and placeholder artwork.
- Focused tests: 6 passed. Full suite: 521 passed, 1 file skipped, 3 todo. Typecheck and ESLint passed.

## In progress
- Preview `dpl_Fa6BJjAJrQ8mJ3bDUssj58oxfghV` is Ready at commit `2dc0bba`; read-only rendered HTML shows the invitation on `/`, `/about` and `/impact`. A 360px visual and keyboard check remains.
- Draft PR #124 is open for independent review.

## Deviations
- The roadmap's `/get-involved` destination is not on current GitHub main, so the invitation uses the existing guest `/contact` route until V3 is merged.

## Blocked
- Real partner marks remain hidden until FIK-25 records permission decisions. No rights were inferred from CMS data.
- Deslop requires a Cursor API key and did not run. A manual style review found no redundant comments or abstractions in the changed code.
- Preview service isolation is unresolved under FIK-146, so no synthetic writes or payment tests are authorised there.
- The Vercel Preview has a blocking deployment check: Neon branch limit reached. Do not delete a branch or use a production database to make the check pass.

## Proposed additions
- None.
