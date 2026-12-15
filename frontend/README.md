# Denamo Radar — Frontend

Hackathon-ready Next.js foundation for Denamo Radar.

Authentication and authorization are deferred until the backend APIs are ready. The app opens directly to the Home page inside the main layout.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 + Radix UI (shadcn-style kit)
- TanStack Query + Axios
- react-hook-form + Zod
- Bun

## Getting started

```bash
cd frontend
cp .env.example .env.local
bun install
bun run dev
```

App: [http://localhost:3000](http://localhost:3000)

## Key routes

| Route | Purpose |
|-------|---------|
| `/` | Home page inside DefaultLayout |
| `/ui-showcase` | Dev-only component preview (`notFound` in production) |

## Scripts

- `bun run dev` — development server
- `bun run build` — production build
- `bun run tsc` / `bun run typecheck` — TypeScript
- `bun run lint` — ESLint

## API hooks (usage)

```ts
import { useGet, usePost, usePut, usePatch, useDelete } from '@/core/http';

const { response, isLoading, refetch } = useGet<User[]>('/users', {
  keys: ['users'],
  queryParams: { page: 1 },
});

const { submit, isPending, validationErrors } = usePost<User, CreateUserBody>('/users', {
  invalidateKeys: [['users']],
});

submit({ payload: { name: 'Ada' } });
```

## Auth note

Do not ship with real/sensitive business data until authentication is reintroduced against the Radar backend.

## Reference

Denamo Gear is a read-only reference. The nested `../Denamo-Gear` directory is gitignored and must not be modified or committed.
