# ITCS333 — Assignment 7 (OPTIONAL): React SPA

Build a small **React single-page app** that consumes a JSON API: a list view, a detail view, an add-form with validation, plus loading and error states.

> Optional assignment: a passing A7 can **replace your lowest core-assignment grade** (see course README).

## Learning outcomes
CILO 3 — components, props, state, effects, data fetching, conditional rendering.

## Stack
- Vite + React 18
- Tests: Vitest + React Testing Library + MSW (the API is mocked — no real backend needed)

## What you must build
An app that talks to `GET /api/items` and `POST /api/items` (mocked in tests):
1. **List view** — fetch and render all items.
2. **Loading state** — shown while the request is in flight.
3. **Error state** — shown when the request fails.
4. **Detail view** — clicking an item shows its details.
5. **Add form** — validates non-empty name; on valid submit POSTs and refreshes the list.
6. **Component decomposition** — at least 3 components.

## Rubric (100 points)
| # | Check | Points |
|---|---|---|
| 1 | Renders list from mocked API data | 20 |
| 2 | Loading indicator shown before resolve | 10 |
| 3 | Error state rendered on API failure | 15 |
| 4 | Detail navigation renders item details | 15 |
| 5 | Form validation blocks empty submit; valid submit POSTs and updates list | 25 |
| 6 | Component decomposition ≥3 components | 15 |

## How to work
Fork → enable Actions → clone → `npm install` → build in `src/` → push → submit fork URL in Blackboard (Sunday 23:59, Week 14).

## Run the tests locally
```bash
npm install
./run_tests.sh    # = npx vitest run
npm run dev       # develop in the browser (uses src/mocks for data)
```

## Rules
Individual assignment. Do not modify `tests/` or `.github/`. Official grading uses the instructor's pristine test copy.
