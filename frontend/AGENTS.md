# AGENTS.md

## Critical Rules

- **Never** use `npm` — use `pnpm` for all package management
- **Never** use `any` type — define proper interfaces for API responses
- **Never** add new dependencies without asking

## Commands

- Build: `pnpm run build`
- Lint: `pnpm run lint`
- Lint fix: `pnpm run lint:fix`
- Check types: `pnpm run tsc`

## Environment

- `window.__USER__` is set server-side in production; in dev mode the app fetches it from `${VITE_API_URL}/dev/me`

## API Conventions

- All API calls use `fetch` with `credentials: 'include'` (cookie-based auth)
- Base URL comes from `src/lib/constants.ts` — uses `/api` in production, `VITE_API_URL` in dev
- Error handling: check `response.ok` and throw on failure (see `src/modules/login/api.ts` for the pattern)
- Auth mutations use `@solidjs/router`'s `action()` — see `src/modules/trackers/index.tsx` for the canonical example
- API functions live alongside their module in `api.ts` files

## Architecture

- Feature-based modules under `src/modules/{name}/` — each has its own `api.ts` and index
- Shared UI components live in `src/lib/components/`
- Route definitions in `src/routes.ts` using `lazy()` imports
- Two layouts: `GuestLayout` (redirects to `/` if authenticated) and `ProtectedLayout` (redirects to `/login` if not)
- Auth state via `UserContext` in `src/lib/context/auth.tsx`

## Tooling Notes

- Linter: **oxlint** (not eslint) — configured in `.oxlintrc.json`
- Styling: **Tailwind CSS v4** via `@tailwindcss/vite` plugin
- Solid DevTools is imported in dev only (`src/index.tsx`)

## Don't

- Don't use Options API — this is Solid with Composition API only
- Don't create new top-level directories — put code under existing `src/modules/`, `src/lib/`, or `src/pages/`
- Don't inline Tailwind classes excessively — extract into component props when reused (see `PasswordInput.tsx`)
