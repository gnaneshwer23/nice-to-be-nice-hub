# Working on this repository

- Hosted on Cloudflare Workers, deployed by Cloudflare Workers Builds (Git integration) on every push to `main`; GitHub Actions runs checks only (.github/workflows/checks.yml). Database and supporter sign-in are a Supabase project owned by the charity; payments are Stripe Checkout.
- Secrets live only in Cloudflare Worker secrets, never in the repo or in GitHub. `.env` holds public values only.
- Schema changes go in `drizzle/migrations/` and are applied to the Supabase project (see README).
- Never force-push `main`.

- Shared site chrome (Header, Footer, Btn, PageHero, DonateBand, meta helper) lives in src/components/site.tsx; each page is its own route file using Shell — keeps nav and footer consistent across pages.
- Newsletter signups are stored in Supabase with anonymous INSERT-only access and no public reads — collects supporter emails without exposing the subscriber list.
- Homepage count-up figures use a browser-only effect with stable server-rendered values; logo scrolling uses identical fixed-size groups — prevents hydration mismatches and loop jumps while respecting reduced motion.
- Contact-form messages are stored in Supabase with anonymous INSERT-only access and no public reads — messages reach the team without relying on the visitor's email app.
