# Spec: Preserve account status when an NDA is signed again
Status: Approved via FIK-254 and the instruction to proceed    Date: 2026-12-30
Client: Jenga365    Type: internal tool

## Problem

Signing an NDA currently rewrites the member's account status. A later signature can undo a moderator's approval or suspension.

## Users

- Members need to sign a revised NDA without changing their account decision.
- Moderators need their account decisions to remain in force.

## Scope

1. Change the NDA action so an initial pending mentee can become active when signing for the first time.
2. Preserve the stored status for other signatures, including accounts that are active, approved or suspended.
3. Add regression tests for the initial transition and later signatures.

## Non-goals

- Changing moderator approval, suspension or appeal workflows.
- Changing NDA content, versions or who may sign.
- Releasing this change before its parent FIK-252 work is approved.

## Constraints

- Keep the existing Next.js, Drizzle and Better Auth flow.
- Use the database's current status in the update so a concurrent account decision cannot be overwritten by a stale read.
- Build on FIK-252 because both issues change the NDA action.

## Acceptance criteria

- [ ] First signature for a pending mentee changes status to active.
- [ ] A later signature leaves active, approved and suspended statuses unchanged.
- [ ] A pending non-mentee remains pending.
- [ ] Regression tests pass, as do the full test suite, type check and build.
- [ ] No secrets in the commit.

## Open questions

- The status column is free text rather than an enum. Preserve every value except the initial pending mentee transition.
