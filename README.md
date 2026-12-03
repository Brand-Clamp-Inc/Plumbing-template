# Plumbing Template (Aquafix)

Marketing site and lead dashboard for a plumbing / home-services business.
Built with Vite, React 18, TypeScript, Tailwind CSS 3, shadcn/ui and Supabase.

## Features

- Public pages: Home, About, Services (+ detail), Work (+ detail), Blog (+ detail), Career, Pricing, Quote Calculator, Contact, Privacy Policy, 404.
- Auth (`/auth`) with email + password via Supabase Auth.
- Dashboard (`/dashboard`): contacts, quote requests, service inquiries, blogs (rich-text editor), careers, job applications, profile. Admin access via the `has_role` database function.

## Rebrand for a prospect

1. Edit `src/config/site.ts`: company name, phone, email, address, contact person, social URLs (empty = hidden).
2. Edit `<title>` and the `og:` / `twitter:` meta tags in `index.html`.
3. `npm run build` and deploy.

`showAccountLinks` (default `false`) hides Sign In / Dashboard from the public header. The `/auth` and
`/dashboard` routes still exist. Blog posts fall back to demo posts in `src/data/demoBlogs.ts` while the
database has none.

## Requirements

- Node.js 20+ (tested with Node 24) and npm.
- A Supabase project (free tier is enough). See "Backend" below.

## Getting started

```sh
npm install
cp .env.example .env   # then fill in your Supabase values
npm run dev            # http://localhost:8080
```

## Scripts

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Dev server on port 8080               |
| `npm run build`     | Production build into `dist/`         |
| `npm run preview`   | Serve the production build locally    |
| `npm run typecheck` | TypeScript check (no emit)            |
| `npm run lint`      | ESLint                                |

## Environment variables

| Name                            | Used by          | Notes                                          |
| ------------------------------- | ---------------- | ---------------------------------------------- |
| `VITE_SUPABASE_URL`             | browser client   | Public. `https://<ref>.supabase.co`            |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | browser client   | Public publishable / anon key.                 |
| `VITE_SUPABASE_PROJECT_ID`      | Supabase CLI     | Project ref. Not read by app code.             |

All `VITE_*` values are shipped to the browser. Never put the `service_role` / secret key in this file.
`.env` is git-ignored; only `.env.example` is committed.

## Backend (Supabase)

The app talks to Supabase directly from the browser (`src/integrations/supabase/client.ts`).
Data access is protected only by Row Level Security in the database.

Schema used by the app (see `src/integrations/supabase/types.ts`):

- Tables: `blogs`, `careers`, `contacts`, `job_applications`, `profiles`, `quote_requests`, `service_inquiries`, `user_roles`
- Function: `has_role(_user_id, _role)`
- Enum: `app_role` = `admin | moderator | user`

**The SQL migrations, RLS policies and triggers are not in this repo.** The original project
ran on a Lovable-managed Supabase instance. Full details: [docs/BACKEND_MIGRATION.md](docs/BACKEND_MIGRATION.md). Short version:

1. Create a Supabase project (free tier).
2. Recreate the schema above, including RLS policies, the `has_role` function, and a trigger that
   creates a `profiles` row on sign-up. Export them from the original instance if you can, or write them from `types.ts`.
3. Put the SQL in `supabase/migrations/` and apply with the Supabase CLI.
4. Regenerate types: `npx supabase gen types typescript --project-id <ref> > src/integrations/supabase/types.ts`.
5. Update `.env` and `supabase/config.toml` (`project_id`).
6. Make your first admin: insert a row into `user_roles` with role `admin`.

## Deployment

Any static host works (Vercel, Netlify, Cloudflare Pages free tiers). Build command `npm run build`,
output `dist/`. Set the `VITE_*` variables in the host. Add an SPA fallback (all routes →
`index.html`) so deep links like `/blog/some-post` work.

Social previews: `og:image` / `twitter:image` in `index.html` point to `/og-image.webp`. Most crawlers
need an absolute URL, so change them to `https://<your-domain>/og-image.webp` once the domain is known.

## Licenses

Third-party packages keep their own licenses (see `node_modules/*/LICENSE`).
UI components in `src/components/ui/` come from [shadcn/ui](https://ui.shadcn.com) (MIT).
