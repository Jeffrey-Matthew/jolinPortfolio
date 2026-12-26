# Deploy the portfolio on Vercel

The [public portfolio](https://jolin-portfolio-eosin.vercel.app) runs on the `jolin-portfolio` Vercel project. Push updates to `main` in [jolinPortfolio](https://github.com/Jeffrey-Matthew/jolinPortfolio) to trigger a production build.

## Connect GitHub to Vercel

1. Push the `main` branch to a GitHub repository you control. A private repository keeps the job-search workspace private while the deployed portfolio is public.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Set **Root Directory** to `client` and **Production Branch** to `main`. Select Node.js 22.x in **Build and Deployment**.
4. Deploy. The [Vercel config](../client/vercel.json) installs dependencies with `npm ci`, builds the Vite app, and routes direct page requests through React Router.
5. Open the production URL in a signed-out browser. Check the home page and reload `/projects` directly. If Vercel prompts you to sign in, check **Deployment Protection** for the production domain.

Vercel publishes the output of the Vite build. Express and the job-search guides stay outside that output.

See the [Vite deployment guide](https://vercel.com/docs/frameworks/frontend/vite) for the framework settings.

## Enable production project details and admin access

1. Prepare Supabase using the [client setup guide](../client/README.md).
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to the Vercel **Production** environment. Use the publishable or anonymous key.
3. In Supabase Auth, set the **Site URL** to the production URL and allow the exact `/admin/reset` URL. See the [Supabase redirect settings](https://supabase.com/docs/guides/auth/redirect-urls).
4. Redeploy so Vite includes the new environment variables in the build.
5. Open a project from `/projects` and reload its detail page. Test sign-in at `/admin` with a [provisioned admin account](../supabase/README.md#grant-admin-access). In a signed-out window, verify that opening `/dashboard` redirects to `/admin`.

The home page and bundled project list can run without Supabase. Project detail pages and dashboard changes require a configured Supabase project.
