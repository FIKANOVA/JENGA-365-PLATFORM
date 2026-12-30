# Review: Jenga365 Cloudflare public site — 30 December 2026

Verdict: FIX FIRST

## Blocking issues

1. The Phase 1 guest-to-staff acceptance criterion is not met. `public-site/src/pages/get-involved.astro` lists fields and a contact email but does not save an enquiry, route it to an owner, or issue a reference. Build and test the private intake and staff workflow before describing sign-up as live.
2. The mobile layout is not accepted. The existing hosted Preview was measured with 253px of navigation at 360px in the frontend migration spec. Review the integrated branch at 360px and correct the header, actions and type scale before cutover.
3. CMS editor access is not configured on the hosted Preview. Confirm isolated editor setup and content publishing and withdrawal before production.

## Non-blocking issues

- The local build could not reach Google Fonts metadata and copied no Noto Sans files. Check hosted font loading and a local fallback.
- The build reports a chunk above 500 kB. Measure LCP on a throttled phone before release.

## Acceptance criteria results

| Criterion | Result | Evidence |
| --- | --- | --- |
| Six public routes and partner redirect | PASS in earlier hosted Preview; CANNOT VERIFY on this new branch | `public-site/PHASE-1.md` records six 200 responses and a 308 redirect for the earlier identical commits. New branch has only local build evidence. |
| Four enquiry tracks reach the correct team once | FAIL | The page has no submission endpoint or durable intake. |
| Mobile 360px, keyboard and accessible form errors | FAIL | Earlier 360px measurement shows excessive header height; no live form exists. |
| Safe isolated preview bindings | PASS for configuration | `public-site/wrangler.jsonc` names preview D1, R2 and KV; no production binding is configured. |
| Local quality and secret checks | PASS with limits | Seed validation, typecheck, build and committed archive Betterleaks passed. Font metadata fetch was unavailable in this sandbox. |
| Production readiness | CANNOT VERIFY | No release, editorial access test, form workflow, rights approval, rollback rehearsal or production smoke test. |
