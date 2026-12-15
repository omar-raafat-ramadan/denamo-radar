# Denamo Radar — Frontend

Hackathon-ready Next.js foundation for Denamo Radar with a complete mock authentication workflow.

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

## Environment

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_USE_MOCK_API` | `true` enables mock auth in development. Forced off in production builds. |
| `NEXT_PUBLIC_API_BASE_URL` | Real API base URL when mock mode is disabled. |
| `NEXT_PUBLIC_APP_ENV` | App environment label. |
| `NEXT_PUBLIC_PHONE_DEFAULT_COUNTRY` | Default phone country for shared inputs. |

## Key routes

| Route | Access | Purpose |
|-------|--------|---------|
| `/register` | Public | Employee registration |
| `/check-email` | Public | Registration confirmation |
| `/verify-email?token=...` | Public | Email verification |
| `/create-password?token=...` | Public | Password creation |
| `/login` | Public | Employee login |
| `/` | Protected | Home page inside DefaultLayout |
| `/ui-showcase` | Dev-only | Component preview |

## Mock credentials

Development password for seeded accounts with completed password setup:

`Test@1234`

| Email | Role | Notes |
|-------|------|-------|
| `employee@yourparts.com` | EMPLOYEE | Verified and active |
| `hod@yourparts.com` | HOD | Verified and active |
| `admin@yourparts.com` | ADMIN | Verified and active |
| `unverified@yourparts.com` | EMPLOYEE | Email not verified |
| `pending@yourparts.com` | EMPLOYEE | Password not created |
| `inactive@yourparts.com` | EMPLOYEE | Inactive |

## Testing the registration workflow

1. Open `/register`.
2. Enter a unique `@yourparts.com` email and select an active department.
3. Submit and confirm redirect to `/check-email`.
4. In development mock mode, click **Open verification link (dev)**.
5. Confirm redirect through `/verify-email` into `/create-password`.
6. Create a password that matches the policy and continue to `/login`.
7. Sign in and confirm protected home access.

## Testing email verification states

- Valid token: use the development verification button after registration.
- Invalid token: visit `/verify-email?token=bad-token`.
- Already used / expired tokens are simulated by the mock service after reuse or TTL expiry.

## Testing roles and permissions

1. Log in as `employee@yourparts.com` — Requests card visible, Approvals hidden.
2. Log in as `hod@yourparts.com` — Requests and Approvals visible.
3. Log in as `admin@yourparts.com` — full temporary permission set.

Use `usePermission()` / `PermissionGuard` for feature checks. Do not hardcode role checks in UI.

## Resetting mock data

In the browser console while mock mode is enabled:

```js
await window.__resetDenamoAuthMock?.();
```

Or clear these local/session keys and reload:

- `denamo_radar_auth_mock_store`
- `denamo_radar_auth_session`
- `denamo_radar_auth_registration`

## Switching from mock APIs to real APIs

1. Set `NEXT_PUBLIC_USE_MOCK_API=false`.
2. Set `NEXT_PUBLIC_API_BASE_URL` to the backend base URL.
3. Restart the Next.js server.
4. Confirm provisional endpoint contracts in `src/modules/auth/constants/defaultValues.ts` (`AUTH_ENDPOINTS`) match backend docs before go-live.

Mock authentication cannot be enabled in production builds.

## Scripts

- `bun run dev` — development server
- `bun run build` — production build
- `bun run tsc` / `bun run typecheck` — TypeScript
- `bun run lint` — ESLint
- `bun run test` — auth module unit tests (Bun test runner)

## Architecture notes

Auth follows:

`Next.js Route → Page → Container → Hook → Service → Mock/Real API`

- Business logic lives in hooks.
- Components are presentational.
- Containers only wire hooks to components.
- Mock data stays inside `modules/auth/mocks`.
- No plaintext user-entered passwords are persisted.

## Auth note

Client-side route guards and mock sessions are for frontend behavior only. The backend must enforce authentication and authorization during integration.
