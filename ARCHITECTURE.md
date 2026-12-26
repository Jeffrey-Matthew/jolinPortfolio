# How the portfolio works

The React client reads portfolio content directly from Supabase. Express provides a separate health check. Starting Express alone cannot restore missing project details or enable sign-in.

## Routes and data

[App.tsx](client/src/App.tsx) wraps the routes in theme, error, and authentication providers. The navigation bar and footer stay visible across pages.

| Route | What happens |
| --- | --- |
| `/` | The home page renders Hero, About, and Skills. |
| `/projects` | The project list uses [useProjects](client/src/hooks/useProjects.ts). |
| `/projects/:id` | [ProjectDetails](client/src/pages/ProjectDetails.tsx) queries one Supabase row by ID. A failed lookup redirects to `/404`. |
| `/admin` | [AdminLogin](client/src/pages/AdminLogin.tsx) offers email and password sign-in, password recovery, and Google sign-in when configured. |
| `/admin/reset` | The password recovery link opens a form to set a new password. |
| `/dashboard` | [ProtectedAdminRoute](client/src/components/common/ProtectedAdminRoute.tsx) checks `app_metadata.portfolio_admin` and sends other visitors to `/admin`. |
| Any other path | The router renders the missing-page view. |

[AuthContext](client/src/context/AuthContext.tsx) tracks the Supabase session. The browser uses the same admin flag as the Supabase database and storage policies.

## Local data

[supabase.ts](client/src/supabase.ts) selects a mock client if the URL lacks an HTTPS prefix or the anonymous key is missing.
The project and [work history](client/src/hooks/useWorkExperiences.ts) hooks can use [bundled JSON](client/src/data/). No current route mounts the work history section or its editor. The detail page and [category hook](client/src/hooks/useCategories.ts) have no equivalent fallback.

## Express

[app.ts](server/src/app.ts) sets the allowed origin and defines `GET /api/health`. [index.ts](server/src/index.ts) loads dotenv and listens on `PORT`, defaulting to `3000`.

The app reads `CLIENT_URL` during import, before dotenv runs. Set it in the process environment before startup to override `http://localhost:5173`.

[api.test.ts](server/src/api.test.ts) uses Supertest to check the response. See [commands](COMMANDS.md) for the test and build scripts.
