# Configure the portfolio client

Follow the [root setup guide](../README.md) to preview the site. For local content, edit [projects.json](src/data/projects.json). Changes to that file stay local to the build.

## Enable Supabase

1. Use a Supabase project with the `projects` and `categories` tables. Compare their fields with the [client types](src/types/index.ts) and [queries](src/hooks/). This workspace has no database migrations.
2. Configure the `portfolio-images` storage bucket for project uploads and public image URLs. Restrict writes to the intended administrator in the database and storage policies.
3. Enable Google sign-in and check the project site URL. [useAuth](src/hooks/useAuth.ts) requests Google OAuth without a redirect override.
4. In this directory, copy [the environment template](.env.example) to `.env` if the file does not exist. Otherwise update the existing file.

   | Variable | Value |
   | --- | --- |
   | `VITE_SUPABASE_URL` | HTTPS project URL |
   | `VITE_SUPABASE_ANON_KEY` | Public anonymous key |
   | `VITE_ADMIN_EMAIL` | Exact email returned by Google for the dashboard owner |

   Vite exposes these values to the browser. Keep privileged keys out of this file.

5. Restart Vite. Open a project and confirm its details load. Sign in at `/admin` with the configured account and open `/dashboard`.

If the list loads but a detail page fails, check the [data sources](../ARCHITECTURE.md). The list can display bundled data even when Supabase is unavailable.
