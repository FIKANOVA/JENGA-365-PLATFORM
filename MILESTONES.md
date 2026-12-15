# Jenga365 migration milestones

Updated 15 December 2026. The approved detailed plan is in `/home/moseti/Projects/Jenga365/docs/2026-12-13-frontend-migration/SPEC.md`.

| Milestone | Goal | State and evidence | Next acceptance gate |
|---|---|---|---|
| V0 | Preserve baseline and add partner regressions | Partial. Original checkout and two stashes untouched. Existing full suite 401 passed, three focused tests passed. | Add first-hop guest route tests and compare deployed SHA. |
| V1 | Remove fabricated partner marks | Preview verified at ef503c7. Protected homepage 200, safe invitation shown, dummy marks absent. | Review approval evidence and revoke the CLI-created automation bypass. |
| V2 | Review Design A at 360px | Preview at 4201cd6 returned 200 with both pillars, two actions and noindex. | Mobile screenshot, keyboard review and working guest destinations before homepage replacement. |
| V3 | Open six founder-approved guest pages | Preview deployment dpl_EynjG5oMfeDBVBtZcSEd82QgXEZs at a3457c1 is Ready. Signed-out first responses for /, /about, /pillars, /sports-for-change, /impact and /get-involved were 200. /partner was 308 to /get-involved#sponsors. /events remained 200. | Review mobile layout, page depth, metadata and CTA behaviour before any production release. The enquiry page is informational until V6. |
| Stalled FIK-11 and FIK-12 | Restore multi-sport wording and separate governance | Carried forward in 03f35c6 and 0494f75, with the empty-state correction in a18d9a6. Twelve focused tests passed. Preview dpl_6gjGbdwdMdvfwBx1ppDDRJbJC2e6 is Ready. /about returned 200 with both governance headings. | Review and approve actual people, portraits and roles before publishing the roster. |
| Stalled FIK-25 | Approve partner names and logos | Pending written permission for each organisation. | Partnerships confirms status and rights. |
| V4 | Release founder content and approved media | Pending. | Programme and Communications approval, image rights, metadata and downloads. |
| V5 | Complete admin and partner workflow | Pending. | Server-side role tests, explicit logo rights and withdrawal. |
| V6 | Open four enquiry tracks | Pending. | Private queue, ownership, retry, consent and denial tests. |
| C1–C5 | Move content collections to EmDash | Pending. | One writer and reconciled import for each collection. |
| R1–R6 | Transfer public routes to Cloudflare | Pending. | Preview parity, CI release and route rollback rehearsal. |
| App, reporting, commerce | Migrate remaining systems in slices | Pending. | Account, Kobo, Data Studio, matching and payment reconciliations. |

Production remains on the earlier Vercel deployment. Each release requires its own verification and approval.
