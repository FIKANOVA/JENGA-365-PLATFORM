# Spec: Jenga365 V0 baseline and recovery checks
Status: Approved     Date: 2027-01-01
Client: Jenga365     Type: internal tool

## Problem
The guest site work has several local and Preview revisions. A release cannot be reviewed safely until the active Vercel revision, rollback point, preserved local work and first responses for guest routes are recorded against one baseline.

## Users
Technology reviewers need a repeatable baseline before approving V1–V3 changes. The founder needs to see which checks have evidence and which remain open.

## Scope
1. Record the current source revision, Vercel Preview deployment revision and a usable rollback revision, with links or command output for each.
2. Inventory the existing local commits and stashes without applying, dropping or rewriting them.
3. Check the first response and final destination of the six public routes, `/partner` and `/events` on the same Preview revision.
4. Check that private routes stay closed to signed-out visitors and that Preview services use isolated bindings.
5. Record the results and unresolved checks in a reviewable V0 evidence document.

## Non-goals
- Changing page design, copy, partner assets or application behaviour.
- Switching production traffic or deploying to production.
- Applying stashes, rewriting historical commits or migrating Cloudflare configuration.

## Constraints
- FIK-146 and the Jenga365 roadmap define the V0 milestone. Work in this isolated branch.
- Read-only checks may inspect Vercel Preview. Any Preview mutation must use the project release path and isolated services.
- Do not print credentials or private records in evidence.

## Acceptance criteria
- [ ] The active Preview URL and deployed SHA are recorded and match a known source revision.
- [ ] A rollback revision and its deployment path are recorded.
- [ ] The seven stalled commits and both stashes are accounted for without changing them.
- [ ] First response, final destination and status are recorded for all six public routes, `/partner` and `/events` on one Preview revision.
- [ ] A signed-out request cannot reach private routes.
- [ ] Preview service bindings are documented as separate from production.
- [ ] The evidence names any check that could not be verified and why.
- [ ] No secrets are committed.

## Open questions
- Which Vercel Preview deployment is the current review target? Working assumption: use the deployment tied to the V0–V3 branch once its SHA is verified.
- What is the authorised rollback revision? Working assumption: do not nominate one from Git history alone; verify the deployable revision with the release owner.
