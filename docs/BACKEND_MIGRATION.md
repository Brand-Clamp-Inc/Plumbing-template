# Backend migration: off the Lovable-managed Supabase

## Current state

- The app still uses the Supabase project created by Lovable Cloud (ref in the local, untracked `.env`).
  It works today, but the company does not own or control that database.
- The repo has **no SQL migrations, RLS policies, functions or triggers**. The only schema record is
  the generated `src/integrations/supabase/types.ts`. Everything below is derived from that file and
  from how the frontend queries the data. Confirm each item against the live database before relying on it.
- No Edge Functions, Storage buckets or third-party APIs are used. Images are stored as URLs (`blogs.image_url`).

## Target

A Supabase project owned by the company (free tier is enough), with the schema kept as migrations in
`supabase/migrations/` so it can be rebuilt from git.

## Schema the app needs

Enum `app_role`: `admin`, `moderator`, `user`.

`?` = nullable. All tables have `id uuid` primary key; most have `created_at` / `updated_at` timestamps.

| Table               | Columns |
| ------------------- | ------- |
| `profiles`          | user_id, full_name?, phone? |
| `user_roles`        | user_id, role (`app_role`) |
| `blogs`             | title, slug, category, excerpt?, content?, image_url?, is_featured?, published?, read_time? |
| `careers`           | title, slug, type, location, is_active, about_the_role, short_term_goals, what_you_bring, why_you_might_love |
| `contacts`          | full_name, phone, email?, service?, notes?, status |
| `job_applications`  | career_id? (→ careers), full_name, email, phone, job_title, current_company?, cv_link?, linkedin_url?, note?, status |
| `quote_requests`    | user_id?, full_name, phone, email?, service_slug, service_title, service_date?, urgency, base_price, complexity_label, complexity_multiplier, estimated_hours, estimated_min, estimated_max, notes?, status |
| `service_inquiries` | user_id?, full_name, phone, service_name, note?, status |

Column types and defaults: copy them from the source database (see step 1). Do not guess them from `types.ts`.

Function `public.has_role(_user_id uuid, _role app_role) returns boolean`. `useAuth` calls it over RPC
to decide admin access. It should be `security definer` with a fixed `search_path`, so RLS policies can call it
without recursion on `user_roles`.

Trigger on `auth.users` insert that creates the `profiles` row. The client never inserts profiles. Sign-up
passes `full_name` and `phone` in `raw_user_meta_data`.

## Access rules (RLS) the frontend expects

Enable RLS on every table. Expected policies, inferred from frontend usage:

| Table               | Anonymous / any user                   | Signed-in user                     | Admin (`has_role(auth.uid(),'admin')`) |
| ------------------- | -------------------------------------- | ---------------------------------- | -------------------------------------- |
| `blogs`             | read published                         | —                                  | full CRUD                              |
| `careers`           | read active                            | —                                  | full CRUD                              |
| `contacts`          | insert (contact form)                  | —                                  | read, update status, delete            |
| `job_applications`  | insert (apply form)                    | —                                  | read, update status, delete            |
| `quote_requests`    | insert (contact + quote forms)         | read own (`user_id = auth.uid()`)  | read, update status, delete            |
| `service_inquiries` | insert                                 | read own (`user_id = auth.uid()`)  | read, update status, delete            |
| `profiles`          | —                                      | read own                           | read all                               |
| `user_roles`        | —                                      | read own                           | manage (or via SQL only)               |

Never expose `user_roles` writes to normal users: that is privilege escalation.

## Environment variables

| Name                            | Where            | Secret? |
| ------------------------------- | ---------------- | ------- |
| `VITE_SUPABASE_URL`             | `.env`, host     | No (public) |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `.env`, host     | No (public, guarded by RLS) |
| `VITE_SUPABASE_PROJECT_ID`      | `.env`, CLI only | No |

The `service_role` / `sb_secret_*` key must never be put in a `VITE_*` variable or committed.

## Steps

1. **Export the current schema.** Ask the Lovable project owner (account `n4f1s`) for database access,
   or use Lovable's Cloud/database export, then run:
   `npx supabase db dump --db-url "<source connection string>" --schema public -f supabase/migrations/0001_init.sql`.
   Also dump the `auth.users` trigger and the `has_role` function. If no export is possible,
   write the SQL by hand from this document.
2. **Create a company Supabase project** (free plan) under the company account.
3. **Apply migrations:** `npx supabase link --project-ref <new-ref>` then `npx supabase db push`.
4. **Copy data** you want to keep (blogs, careers, submissions). Use `supabase db dump --data-only`,
   or CSV export/import per table. Users cannot be moved with their passwords unless you migrate `auth` too.
   Users who only need to log in again can sign up fresh.
5. **Auth settings:** set Site URL and Redirect URLs to the deploy domain and `http://localhost:8080`.
   Sign-up email confirmation redirects to `window.location.origin`.
6. **Seed an admin:** `insert into user_roles (user_id, role) values ('<auth user id>', 'admin');`
7. **Regenerate types:** `npx supabase gen types typescript --project-id <new-ref> > src/integrations/supabase/types.ts`.
8. **Switch env:** update `.env` and the host's env vars; set `project_id` in `supabase/config.toml`.
9. **Verify:** public forms insert, admin dashboard lists and updates rows, a normal user sees only their own
   quotes and inquiries, and an anonymous user cannot read `contacts`.
10. Retire the Lovable Cloud project once the new one is live.
