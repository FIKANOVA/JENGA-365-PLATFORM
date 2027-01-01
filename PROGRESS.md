# FIK-145 Design A progress

## Implementation
- Isolated `/design-a` review route. It returns 404 outside Vercel Preview and carries `noindex` metadata.
- Mobile dialog uses pinned UI SDK React `0.1.0-beta.26`; action styling uses the existing shadcn Button.
- Navigation and actions lead to existing guest routes on current main. The pillar action points to `/about` until the V3 pillar route is available.

## Verification, 1 January 2027
- Local Preview-mode check at 360, 390, 768 and 1440 CSS pixels: document scroll width matched viewport width at each size; both pillars and actions rendered. Screenshots captured with Playwright during review.
- Mobile menu opened as a named dialog. Escape closed it and returned focus to Menu. Eight successive Tab presses remained inside the dialog.
- Full suite: 521 passed, one file skipped, three tests marked todo. TypeScript and focused ESLint passed.
- Betterleaks directory scan: no leaks.
- Protected Vercel Preview `dpl_424QS8JL3VLFjYanFYZaTEB8THvs` at `bc39885` is Ready. An authenticated read-only request to `/design-a` returned HTTP 200 with both pillar headings and `noindex`.
- Current production remains at `912d28c`; its `/design-a` request redirects to login (HTTP 307) because that route is absent from its public middleware. The new branch guards the route with `notFound()` outside Preview; the post-merge production 404 cannot yet be observed.
- GitHub CI build, tests, typecheck and secret scan passed. Vercel's integration check still shows the Neon branch-limit failure.
- Bundle cost comparison with the existing mobile menu remains open; a production build measurement is needed.

## Release gates
- Preview environment metadata shows secrets shared across environments. Do not perform synthetic writes, payments or email in Preview until isolation is established.
- No production release or homepage replacement authorised by this review branch.
