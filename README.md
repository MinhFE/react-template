# React Admin Template (Vite + React 19 + Tailwind 4)

Boilerplate for internal admin/management apps with:

- Vite 7 + React 19 + TypeScript 5.9
- React Router 7 (SPA, protected routes, 403/404)
- Auth flow (login + access/refresh token skeleton + RBAC)
- Axios instance with interceptors (cookie + refresh token)
- Tailwind CSS 4 + basic shadcn-style UI primitives
- Toast system
- Error boundary with stack trace
- ESLint 9 (flat config) + TypeScript-ESLint 8
- Prettier 3 + prettier-plugin-tailwindcss
- Simple CLI: `npx create-feature <name>`

## Getting started

```bash
npm install
# or pnpm install / yarn
```

Copy env example:

```bash
cp .env.example .env
```

Update `VITE_API_BASE_URL` to point to your backend.

## Scripts

- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview production build
- `npm run lint` – run ESLint
- `npm run lint:fix` – ESLint with `--fix`
- `npm run format` – Prettier format
- `npm run test:types` – TypeScript type-check
- `npm run create:feature -- users` – create new feature module

Or use the CLI directly:

```bash
npx create-feature reports
```

## Folder structure (base)

```text
src/
  app/
    layout/
    routes/
    providers/
    boundaries/
  components/
    common/
    ui/
  features/
    auth/
    users/
  hooks/
  services/
  store/
  types/
  utils/
scripts/
  create-feature.mjs
```

You can push this folder as a template repo and fork it for each new project.
