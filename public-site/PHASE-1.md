# FIK-140 public website

## Carry-forward review

- FIK-11 at 8599236 supplies inclusive multi-sport positioning. The new content uses the December brief's public wording.
- FIK-12 at 19848bd supplies separate Board and Executive Administration groups. The About page carries these groups without importing a stale personnel roster.
- FIK-13 at e1e9a89 supplies the partner approval rule. No partner marks are seeded.
- FIK-10 at a544a6f supplies the package tooling review. The EmDash app has its own package and Workers configuration. The legacy build is independent.
- FIK-14, FIK-15 and FIK-17 at 8e044a5, 4fb8311 and b8538aa concern callbacks, sessions and member onboarding. Preserve for Phase 2.
- Stash cf863094 contains wordmark work. Reuse the existing approved logo asset.
- Stash d1fb8b7d contains editable hero, event, leadership and partner imagery. The EmDash collections retain editable copy and a featured image field. Port assets only with current publication rights. The Sanity-specific code remains with the old app.

Both stashes were inspected without applying them. The existing application and Vercel deployment are independent of this app.

## Release checks

The Phase 1 preview needs isolated D1 and media bindings, restricted editor setup and verified account ownership. Use the official EmDash tooling to seed and initialise the CMS. Verify all six guest routes and the partner redirect after initialisation. Intake routes, Turnstile, private staff workflow, cleared photography and approved downloadable documents are outstanding.

## Local validation

EmDash 1.7.1 validated and seeded six entries. Astro checked 14 files without diagnostics and built the Cloudflare Worker. The Wrangler dry run produced the Worker bundle. After initialising the local CMS, all six public pages returned 200 and the partner route returned 308. The account selection for the hosted Preview, isolated bindings and editor setup are still open.

## Hosted Preview

FIKANOVA LIMITED owns the isolated Worker, D1, R2 and session KV namespace. Worker version f6d836b5-6d40-42b7-ac51-bfe25b27d774 was deployed at https://jenga365-public-preview.nya-onmoseti.workers.dev. The initial request applied the CMS schema. Six seed records and their revisions were loaded into Preview D1. All six guest pages returned HTTP 200 with their expected titles, and /partner returned 308 to /get-involved. CMS setup and API routes are blocked on the hosted Preview until editor access is configured. No production routes or bindings were changed.
