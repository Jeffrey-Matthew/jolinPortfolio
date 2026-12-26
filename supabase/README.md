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

1. Add the account under **Authentication → Users** in Supabase. Production disables public signup.
2. Find the new account's UUID. Replace the placeholder in the following command and run it in the Supabase SQL Editor.

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
       || '{"portfolio_admin": true}'::jsonb
   where id = 'ADMIN_USER_UUID';
   ```

3. Open [portfolio admin](https://jolin-portfolio-eosin.vercel.app/admin) to sign in. Use **Forgot your password?** to set a password if recovery email is configured for your address.
4. Confirm that a project edit saves and that an incognito window can still read the project.

Supabase uses the metadata flag for dashboard access and write permissions. Its [default email service](https://supabase.com/docs/guides/auth/auth-smtp) only sends to addresses authorized on the Supabase team. Configure custom SMTP if you need to send recovery emails to other addresses.
