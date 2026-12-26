# Portfolio database

Run commands from the repository root after `npm install`.

Production uses the [jolin-portfolio Supabase project](https://supabase.com/dashboard/project/jtjczncwppzczlhqckhq).

## Apply the migrations

Use a Supabase project for this portfolio. The migrations create `categories`, `projects`, and the public `portfolio-images` bucket. They import the bundled projects with their existing URLs.

```sh
npx supabase login
npx supabase link --project-ref jtjczncwppzczlhqckhq
npx supabase db push --remote --dry-run
npx supabase db push --remote
```

To test locally, start Docker and run `npx supabase start`. Configure the client using the local API keys printed by the CLI.

For automatic migrations, open **Project Settings → Integrations** in Supabase. Authorize the GitHub integration for `Jeffrey-Matthew/jolinPortfolio`, set the working directory to `.`, and enable **Deploy to production** for `main`. See the [Supabase GitHub integration guide](https://supabase.com/docs/guides/deployment/branching/github-integration).

## Grant admin access

Visitors can read projects and categories. Database writes and image uploads require the `portfolio_admin` flag in the user's server-managed app metadata.

1. Configure the client environment and enable Google OAuth. See the [deployment guide](../docs/DEPLOYMENT.md#enable-production-project-details-and-admin-access).
2. Sign in once at `/admin` with the administrator's Google account.
3. Find that account's user UUID under **Authentication → Users** in Supabase. Replace the placeholder in the following command and run it in the Supabase SQL Editor.

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
       || '{"portfolio_admin": true}'::jsonb
   where id = 'ADMIN_USER_UUID';
   ```

4. Sign out and sign back in to refresh the session. Confirm that a project edit saves and that an incognito window can still read the project.

The email in `VITE_ADMIN_EMAIL` controls access to the dashboard screen. The metadata flag controls database and storage writes.
