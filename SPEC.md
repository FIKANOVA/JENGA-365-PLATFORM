# Spec: V2 Design A review
Status: Approved        Date: 2027-01-01
Client: Jenga365        Type: client-site

## Problem
The current mobile header hides or crowds public actions. The founder's two pillars need a clear first screen and a keyboard-safe menu before a homepage replacement is considered.

## Users
Visitors need to understand both pillars and reach a public next step. Design and Technology need a reviewable Preview with measured layout and behaviour.

## Scope
1. Bring the existing Design A review route forward under FIK-145, without changing the production homepage.
2. Trial the pinned UI SDK React Dialog for the mobile menu, reusing existing shadcn controls where appropriate.
3. Point every review action to a guest route that exists on the current branch; revise to the final V3 destinations when those routes are ready.
4. Verify 360, 390, 768 and 1440px layouts, keyboard and focus behaviour, response status and script cost in Preview.

## Non-goals
- Replacing the production homepage or shared signed-in navigation.
- Publishing unapproved images, partner marks or copy beyond the review fixture.
- Changing accounts, payment, CMS ownership or production routing.

## Constraints
- Keep the review route out of public navigation and search indexing.
- Keep Preview protection enabled and do not write to shared Preview services.
- Pin UI SDK beta packages to tested versions; use the existing shadcn controls for styled actions.

## Acceptance criteria
- [ ] Review route is available in protected Preview and absent from production.
- [ ] At 360px, both pillars and two actions are visible with no horizontal scroll.
- [ ] Menu has a labelled trigger, title, close action, Escape, focus containment and focus return.
- [ ] All links open guest-safe destinations; no private route is exposed by the menu.
- [ ] 360, 390, 768 and 1440px screenshots and keyboard results are recorded.
- [ ] Bundle cost is compared with the existing mobile menu.
- [ ] Typecheck, regression tests and secret scan pass.

## Open questions
- V3 routes are not on current GitHub main. Use `/about` and `/contact` for the review until those routes are ready.
