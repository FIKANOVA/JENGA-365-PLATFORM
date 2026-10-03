# Engineering Protocol: Betterleaks & Deslop

All automated agents, contributors, and AI assistants working on the **Jenga365 AI Platform** MUST adhere to this strict workflow before committing and pushing any changes.

## 1. Secrets & Leaks Scanning (Betterleaks)

Before any commit is staged or pushed:
- **Command (Staged changes):**
  ```bash
  betterleaks protect --staged --verbose --config=.betterleaks.toml
  ```
- **Command (Working Directory):**
  ```bash
  betterleaks dir --verbose .
  ```
- **Command (Git History):**
  ```bash
  betterleaks git --verbose
  ```
- **Requirement:** Must exit with code `0` and `no leaks found`. No secrets, keys, connection strings, or sensitive tokens may be committed under any circumstances.

## 2. Slop Removal & Code Hygiene (Deslop)

All code modified or created must remain completely free of AI-generated slop:
- **Automated Tool:**
  ```bash
  deslop
  ```
  *(Requires `CURSOR_API_KEY` configured in the environment or keychain)*

- **Deslop Quality Checklist:**
  1. **No Extra Comments:** Eliminate comments that merely restate what code does, contain emojis (`// 🔥`, `// ✨`), or rephrase function names.
  2. **No Defensive Bloat:** Do not introduce abnormal, redundant try/catch blocks or redundant null/undefined checks for values already validated upstream.
  3. **No Unwarranted `any` Casts:** Retain strict TypeScript types. Never use `as any` to hide legitimate type errors.
  4. **Codebase Style Consistency:** Match formatting, naming conventions, and patterns of adjacent code in the module.
  5. **No AI Documentation Fluff:** Do not introduce unrequested generic markdown summaries or boilerplate docs.
  6. **No Reinventing the Wheel:** Reuse existing helpers (`normalizeRole`, `hasCapability`, `getBaseUrl`, UI primitives, Drizzle schema) rather than writing duplicate implementations.
  7. **No UI Slop:** Never use unnatural Title/Start Case or misplaced emojis in UI buttons, titles, or badges.

## 3. Repository-Driven Linear Workflow Protocol

All future coding agents and engineers working on Jenga365 MUST follow this workflow:

1. **Inspect Relevant Code First:** Inspect existing implementation, types, and schemas before writing any code. The repository is the technical source of truth.
2. **Read the Assigned Linear Issue:** Read the Linear issue description, problem statement, acceptance criteria, and dependencies before beginning work.
3. **Keep Work Within Issue Scope:** Implement strictly what is specified in the issue scope. Do not perform opportunistic refactoring outside the issue boundaries.
4. **Create Follow-Up Issues:** If you identify adjacent improvements or missing functionality, create a follow-up Linear issue instead of expanding current scope.
5. **Add Regression Tests:** Every bug fix or feature must include automated regression tests in `src/__tests__/`.
6. **Run Quality Gates:** Before submitting work, verify:
   - `npx vitest run` passes with 0 failures.
   - `npx tsc --noEmit` exits with 0 type errors.
   - Betterleaks and Deslop checks pass.
7. **Update Linear on Completion or Blocker:** Transition issue states in Linear when work starts (`In Progress`), is completed (`Done`), or encounters blockers (`Blocked`).
8. **Synchronize Documentation:** Keep `docs/implementation-status.md` synchronized whenever architecture, role models, or project status materially changes.
9. **Zero Secret Exposure:** Never commit or expose API keys, database credentials, or secret tokens.

### Git & Branch Conventions
- **Branch naming:** `fik-<issue-number>-<short-description>` (e.g. `fik-14-preview-auth-url`).
- **Commit format:** `<type>(<scope>): <summary> [FIK-<number>]` (e.g. `fix(auth): resolve preview URL routing in getBaseUrl [FIK-14]`).
- **Pull Requests:** Title must begin with `[FIK-<number>]` and link to the Linear issue URL.

