# Workspace Rules: Betterleaks & Deslop Protocol

Before committing or pushing any changes to this repository:
1. Run Betterleaks to scan for leaked secrets or keys:
   - `betterleaks protect --staged --verbose --config=.betterleaks.toml`
   - `betterleaks dir --verbose .`
   - No commit may proceed if any leak is detected.

2. Run Deslop or verify code against the Deslop checklist:
   - Eliminate redundant comments and comments restating code.
   - Avoid abnormal defensive checks or unnecessary try/catches.
   - Retain clean TypeScript types without `any` bypasses.
   - Adhere to the established repository code and UI patterns.

3. Repository-Driven Linear Workflow:
   - Inspect relevant code before implementing; repository is technical source of truth.
   - Read the assigned Linear issue (e.g. FIK-10, FIK-14) and stay strictly within scope.
   - Create follow-up Linear issues instead of expanding scope.
   - Add automated regression tests in `src/__tests__/` for every bug fix.
   - Run quality gates (`npx vitest run`, `npx tsc --noEmit`).
   - Update Linear status and keep `docs/implementation-status.md` synchronized.
   - Use branch naming `fik-<id>-short-description` and commit format `<type>(<scope>): <summary> [FIK-<id>]`.
   - Never commit or expose secrets.

