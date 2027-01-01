# Spec: V3 guest journeys and partner redirect
Status: Approved        Date: 2027-01-01
Client: Jenga365        Type: client-site

## Problem
The founder information routes exist only in an old local commit. Signed-out visitors need stable public destinations before the later content and migration milestones can be reviewed.

## Users
Visitors need to read the two pillars, Sports for Change and ways to participate without signing in. Technology needs a reproducible route check in protected Preview.

## Scope
1. Bring the four historical founder information routes into current main's isolated branch: `/pillars`, `/sports-for-change`, `/get-involved` and `/partner`.
2. Allow those exact routes through the guest middleware. `/partner` permanently redirects to `/get-involved#sponsors`.
3. Check the six journeys named in FIK-151, plus `/events` and closed private routes, against the Preview commit.

## Non-goals
- Final content alignment, programme expansion or claim verification; those are V5 issues.
- Production release, DNS changes or stateful Preview writes.

## Constraints
- Keep existing Vercel/Next.js stack and signed-in permissions.
- Use existing guest-safe contact path for participation; no intake form or sensitive data collection here.
- Preserve shared Preview services read-only until environment isolation is proven.

## Acceptance criteria
- [ ] All six guest pages return 200 in protected Preview with a title and expected destination.
- [ ] `/partner` returns 308 to the sponsor section; `/events` returns 200; private routes redirect to sign-in.
- [ ] The four new routes work at 360px without horizontal overflow or keyboard traps.
- [ ] Semantic headings, title/description and link names are present; JSON-LD is added only where it has a supported entity.
- [ ] Measured 3G-like LCP is under two seconds or the measured exception and cause are recorded for review.
- [ ] Regression tests, typecheck, build and secret scan pass; no secrets enter Git.

## Open questions
- Founder copy will receive its full V5 review; use the historical V3 text for this route proof.
