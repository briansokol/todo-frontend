# todo-frontend

React SPA for the Todo App, built with Vite and TypeScript.

## Stack

- **React** 18
- **Vite** — build tool and dev server (port 3000)
- **TypeScript**
- **TanStack Query** (React Query v5) — all server state management
- **axios** — HTTP client

## Running locally

Requires the backend running on :8000 (use `todo-infra` or `make dev` in `todo-backend`):

```bash
npm install
npm run dev
```

The Vite dev server proxies `/api/*` → `http://localhost:8000/*`.

## State management

- **Server state** (todos, lists): TanStack Query — never use `useState` for data that comes from the API
- **Local UI state** (modals open, filter values): `useState` in the component that owns it

## Project structure

```
src/
  api/
    client.ts     — axios instance (baseURL: /api)
    types.ts      — TypeScript types matching todo-contracts/openapi.yaml
  features/
    lists/        — List sidebar, create modal, useLists.ts hooks
    todos/        — Todo board, item, create modal, filter bar, useTodos.ts hooks
  components/
    tags/         — Tag UI components (STUBBED — see below)
```

## Generating the API client

The types in `src/api/types.ts` are hand-written to match `todo-contracts/openapi.yaml`.
To regenerate them automatically from the spec:

```bash
npm run generate-api
```

This runs `openapi-ts` and writes to `src/api/generated/`.

## Design reference

UI decisions (colors, spacing, component style, layout) should follow `DESIGN.md` at the repo root. Check it before implementing any visual changes.

## Testing UI changes

Use the **Playwright MCP server** to test UI changes in a real browser. After making frontend changes, drive the browser through the affected flows to verify behavior — don't rely solely on TypeScript compilation or static analysis.

## Known stubs

`src/components/tags/TagBadge.tsx` — renders `null`. Referenced in `TodoItem.tsx` but produces no output.
`src/components/tags/TagFilter.tsx` — renders a placeholder dashed box. Used in `TodoBoard.tsx`.

These stubs are intentional. The Tags feature is not complete:
- The `tags` array on each `Todo` is always empty (backend returns empty array)
- No API calls for tags exist in the frontend
- See `specs/add-tags/` in `todo-meta` for the full implementation spec
