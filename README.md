# todo-frontend

React SPA for the Todo App, built with Vite and TypeScript.

## Stack

- **React** 18
- **Vite** — build tool and dev server (port 3000)
- **TypeScript**
- **TanStack Query** (React Query v5) — server state management
- **axios** — HTTP client

## Running locally

Requires the backend running on `:8000`. Easiest via [todo-infra](https://github.com/briansokol/todo-infra):

```bash
# in todo-infra/
docker compose up
```

Or start just the backend from `todo-backend/` with `make dev`, then:

```bash
npm install
npm run dev   # Vite dev server on :3000, proxies /api/* → :8000
```

## Building for production

```bash
npm run build   # outputs to dist/
```

## Project structure

```
src/
  api/
    client.ts       — axios instance (baseURL: /api)
    types.ts        — TypeScript types matching todo-contracts/openapi.yaml
  features/
    lists/          — List sidebar, create modal, useLists hook
    todos/          — Todo board, todo item, create modal, filter bar, useTodos hook
  components/
    tags/           — Tag UI components (stubbed — tags feature not yet complete)
```

## Generating the API client

Types in `src/api/types.ts` are hand-written to match `todo-contracts/openapi.yaml`. To regenerate from the spec:

```bash
npm run generate-api   # writes to src/api/generated/
```
