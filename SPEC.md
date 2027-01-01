# Spec: V1 partner logo safety
Status: Approved        Date: 2027-01-01
Client: Jenga365        Type: client-site

## Problem
The shared marketing layout can show legacy partner marks without explicit clearance and repeats logos to fill a marquee. A CMS failure must not expose an unapproved mark.

## Users
Visitors need accurate partner information. Partnerships and Technology need a safe public projection while FIK-25 tracks rights decisions.

## Scope
1. Hide legacy partner records unless they have explicit public approval and a permission reference.
2. Display each cleared mark once, with zero, one and three mark layouts that work on mobile.
3. Show a useful guest-safe invitation when no mark is cleared or CMS loading fails.
4. Cover the shared marketing layout and source projection with regression tests.

## Non-goals
- Deciding rights for any named organisation; FIK-25 owns those decisions.
- Publishing real partner marks or changing production traffic.
- Building the full proposal, approval and withdrawal workflow in P1–P4.

## Constraints
- Next.js and Sanity remain the source for this Vercel milestone.
- Existing records must be hidden until independently cleared.
- No Preview writes until service isolation is proved.

## Acceptance criteria
- [ ] Old records without explicit approval do not appear.
- [ ] Zero approved marks or CMS failure show the invitation.
- [ ] One and three approved fixtures each render once, without filler.
- [ ] The shared layout gives every marketing page the same safe result.
- [ ] Mobile layout works at 360px, with keyboard-accessible links and alt text.
- [ ] Typecheck, focused tests and secret scan pass.

## Open questions
- Which real partner marks are cleared? Assume none until FIK-25 records separate permission evidence.
