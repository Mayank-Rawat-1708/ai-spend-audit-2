# Tests

## Running tests

```bash
npm test
```

Or with coverage:

```bash
npm test -- --coverage
```

---

## Test files

### `__tests__/audit-engine.test.ts`

**How to run:** `npm test` or `npx jest __tests__/audit-engine.test.ts`

All tests cover the audit engine in `lib/audit-engine.ts` — the core product logic.

| Test | What it covers |
|---|---|
| Cursor Business ≤3 seats → downgrade to Pro | Plan right-sizing rule for Cursor |
| Cursor Pro ≤3 seats → keep | No false positives on already-optimal plans |
| Cursor Enterprise <10 seats → downgrade | Enterprise overkill detection |
| Copilot Enterprise <20 seats → downgrade | Copilot Enterprise right-sizing |
| Copilot for non-coding use → switch | Use-case mismatch detection |
| Claude Team <5 seats → downgrade | Below-minimum plan detection |
| Claude Pro 1 seat → keep | Optimal individual plan |
| ChatGPT Team 2 seats → downgrade | Team-vs-Plus comparison |
| ChatGPT Enterprise <15 seats → downgrade | Enterprise overkill |
| High OpenAI API spend → optimize | API spend optimization trigger |
| Low OpenAI API spend → keep | No false positives on small API spend |
| Cursor + Copilot overlap → cancel expensive | Overlap detection — 2 tools |
| Cursor + Copilot + Windsurf overlap → cancel most expensive | Overlap detection — 3 tools |
| Total savings = sum of individual savings | Totals calculation accuracy |
| Optimal stack → isOptimal = true | isOptimal flag correctness |
| Result has unique ID and valid timestamp | Result shape validation |
| Windsurf Teams 1 seat → downgrade | Windsurf right-sizing |
| Gemini Advanced multi-seat → switch | Use-case mismatch detection |

**Minimum:** 5 tests covering the audit engine. This file contains 18.

---

## Test infrastructure

- **Framework:** Jest with ts-jest
- **Config:** `jest.config.js`
- **CI:** `.github/workflows/ci.yml` runs `npm test` on every push to main
- **TypeScript:** Full type checking in tests via ts-jest

---

## What's not tested (and why)

- **API routes** (`/api/audit`, `/api/lead`): Require network calls to Supabase, Resend, and Anthropic. Mocking these correctly is possible but was deprioritized in favor of deep coverage on the audit engine, which contains all the business logic. The API routes are thin wrappers: validate → call audit engine → store → return.
- **UI components**: No component tests. The UI is relatively simple (no complex state machines, no async data-fetching logic outside of a single `useEffect`). Audit engine tests cover the logic; manual testing covers the UI.
- **AI summary**: Non-deterministic by nature; tested manually with known inputs.
