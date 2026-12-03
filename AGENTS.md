# AGENTS.md

Guide for AI coding agents working in this repo. Human docs: `README.md`.

## Stack

Vite 5 + React 18 + TypeScript, Tailwind CSS 3 (`tailwind.config.ts`), shadcn/ui (`src/components/ui/`),
React Router 6 (`src/App.tsx`), TanStack Query, Supabase JS v2. Package manager: **npm** (`package-lock.json`).

## Commands

- `npm run dev` — dev server, http://localhost:8080
- `npm run typecheck` — must pass
- `npm run lint` — must have no errors
- `npm run build` — must pass

Run typecheck, lint and build before you call a change done.

## Layout

- `src/pages/` — route pages; `src/pages/dashboard/` — admin/user dashboard
- `src/components/` — site sections; `src/components/ui/` — shadcn primitives (edit sparingly)
- `src/hooks/` — data hooks wrapping Supabase queries (`useBlogs`, `useCareers`, ...) and `useAuth`
- `src/integrations/supabase/` — client and generated DB types
- `src/assets/` — images imported by components
- `src/data/` — static content (services)

## Rules

- Import alias: `@/` → `src/`.
- Do not hand-edit `src/integrations/supabase/types.ts`; regenerate with the Supabase CLI.
- Never commit `.env` or any secret. Only `VITE_*` public values belong in the frontend.
  Never use the Supabase `service_role` key in browser code.
- Security relies on Supabase RLS. Any new table needs RLS policies.
- Keep the design: colors and fonts are Tailwind theme tokens in `tailwind.config.ts` and `src/index.css`.
- Do not add Lovable tooling (`lovable-tagger`, `@lovable.dev/*`) or paid services.
- Keep changes small. No drive-by refactors of `src/components/ui/`.
