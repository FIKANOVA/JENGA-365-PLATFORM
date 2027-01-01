# Progress: Jenga365 V1 partner logos
Last session: 2027-01-01

## Done
- Started from GitHub `main` at `912d28c` in a FIK-150 worktree.
- Changed the Sanity partner projection to require explicit publication, public artwork approval and an opaque permission reference. New records default to hidden.
- Replaced the repeated marquee with a single responsive grid and a guest-safe `/contact` invitation.
- Added regression tests for zero, one and three approved fixtures, duplicate IDs, legacy records and placeholder artwork.
- Focused tests: 6 passed. Full suite: 521 passed, 1 file skipped, 3 todo. Typecheck and ESLint passed.

## In progress
- Verify the empty state at 360px on the new Vercel Preview and check the shared marketing layout.
- Complete independent review and open a draft PR.

## Deviations
- The roadmap's `/get-involved` destination is not on current GitHub main, so the invitation uses the existing guest `/contact` route until V3 is merged.

## Blocked
- Real partner marks remain hidden until FIK-25 records permission decisions. No rights were inferred from CMS data.
- Deslop requires a Cursor API key and did not run. A manual style review found no redundant comments or abstractions in the changed code.
- Preview service isolation is unresolved under FIK-146, so no synthetic writes or payment tests are authorised there.

## Proposed additions
- None.
