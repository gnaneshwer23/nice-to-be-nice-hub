# Nice To Be Nice

Website for Nice to be Nice CIO (registered charity 1213147), supporting education in The Gambia.
Live at https://nicetobenice.org.uk once the domain is pointed at Cloudflare (see below).

Stack: TanStack Start (React 19, Vite 8, Tailwind 4), deployed to **Cloudflare Workers** by Cloudflare's Git
integration (Workers Builds) on every push to `main`. GitHub Actions runs the checks.
Newsletter signups, contact messages and supporter sign-in use a **Supabase** project owned by the charity.
Donations are **Stripe Checkout** (one-off and monthly) with Stripe's billing portal for cancellations.

## Develop locally

```sh
bun install
bun run dev        # http://127.0.0.1:8080
bun run test
bun run build      # Cloudflare Worker build in dist/
bun run preview:worker   # run the built Worker locally with wrangler
```

`.env` holds only public values (Supabase URL and publishable key). Server secrets are never committed.
To test Stripe locally, export `STRIPE_SECRET_KEY=sk_test_...` in your shell before `bun run dev`.

## How deploys work

Cloudflare Workers Builds is connected to this GitHub repository (Worker `nice-to-be-nice-hub`, live at
`https://nice-to-be-nice-hub.nicetobenice.workers.dev`). Every push to `main` is built and deployed by
Cloudflare with its own credentials, so the repository holds no deploy secrets. Pull requests run the checks
in `.github/workflows/checks.yml` (type-check, tests, build).

To see a deploy, open the Worker in the Cloudflare dashboard and look at *Deployments* or *Builds*.

Two things start a build, and either is enough:

- **Cloudflare's GitHub app.** When it is installed on the repository, Cloudflare builds every push to `main`
  by itself. If pushes do not show up under *Builds*, open https://github.com/settings/installations, find
  *Cloudflare Workers and Pages*, and make sure `nice-to-be-nice-hub` is in its repository access (install it
  from https://github.com/apps/cloudflare-workers-and-pages if it is missing). Then reconnect the repository
  in the Worker's *Settings → Build*.
- **The GitHub Actions workflow.** After the checks pass on `main`, the `deploy` job in
  `.github/workflows/checks.yml` asks Cloudflare to build that exact commit. It needs the repository secret
  `CLOUDFLARE_API_TOKEN`: in Cloudflare go to *My Profile → API Tokens → Create Token*, use the
  *Edit Cloudflare Workers* template (or a custom token with *Workers Builds Configuration: Edit*), then add
  it under the repository's *Settings → Secrets and variables → Actions*. It belongs on GitHub only: do not add it to
  the Worker's *Variables and Secrets* in Cloudflare. Without the secret the job only
  prints a notice.

A build can also be started by hand from the Worker's *Builds* tab (*Retry* or *Deploy*). To check that
automatic deploys work, push a commit to `main` and look for a new entry under *Builds* within a minute.

## One-time setup after leaving Lovable

1. **Connect the repository to Cloudflare.** In the Cloudflare dashboard: *Workers & Pages → Create →
   Import a repository*, authorise GitHub and choose `nice-to-be-nice-hub`. Settings:
   - Project name: `nice-to-be-nice-hub` (must match `name` in `wrangler.jsonc`)
   - Production branch: `main`
   - Build command: `bun run build`
   - Deploy command: `npx wrangler deploy --config dist/server/wrangler.json`
   - Root directory: leave empty
   Save and deploy. The first build publishes the site at `https://nice-to-be-nice-hub.nicetobenice.workers.dev`.

2. **Stripe secret on the Worker.** The key must come from the **charity's** Stripe account: the price,
   product and billing-portal IDs in `src/lib/donations.ts` exist only there. A restricted key with write
   access to Checkout Sessions, Customers, Prices and Billing Portal sessions is enough. In the Worker's
   *Settings → Variables and Secrets* add it as type **Secret** named `STRIPE_SECRET_KEY` (the names
   `STRIPE_API_KEY` and `STRIPE-API-KEY` are accepted too) and click **Deploy**. `keep_vars` in
   `wrangler.jsonc` keeps it across deploys.
   Check with `https://<site>/api/health`: it reports whether the Worker sees the key, which name it found,
   whether Stripe accepts it and which write permissions it has, and whether the site's address passes the
   donation origin allowlist. It never returns secret values.
   Without the secret the donate form shows "Donation payments are not configured yet".

3. **Supabase auth settings** (project `nice-to-be-nice`, London). In *Authentication → URL Configuration* set
   Site URL to `https://nicetobenice.org.uk` and add redirect URLs `https://nicetobenice.org.uk/**`,
   `https://www.nicetobenice.org.uk/**`, your `*.workers.dev` URL and `http://127.0.0.1:8080/**`.
   Monthly donors sign in with an emailed magic link. Supabase's built-in mailer is rate-limited to a handful
   of emails per hour, so before launch set a custom SMTP sender in *Authentication → SMTP Settings*
   (any provider; the charity's Microsoft 365 mailbox works). To offer "Continue with Google", enable the
   Google provider in Supabase and set `VITE_ENABLE_GOOGLE_SIGN_IN="true"` in `.env`.

4. **Export existing data from Lovable.** Newsletter subscribers and contact messages collected so far live in
   Lovable Cloud, not in the new project. Export both tables as CSV from the Lovable Cloud database view
   before cancelling Lovable, then import them in the Supabase dashboard (*Table Editor → Import data*).

5. **Point the domain at Cloudflare.** `nicetobenice.org.uk` is currently on Microsoft 365 nameservers
   (`ns1-4.bdm.microsoftonline.com`) because the charity's email is Microsoft 365. Workers custom domains need
   the zone on Cloudflare:
   - In Cloudflare, *Add a domain* → `nicetobenice.org.uk` (free plan). Cloudflare scans and imports the
     existing records. Check these are present before switching, so email keeps working:
     `MX @ → nicetobenice-org-uk.mail.protection.outlook.com (priority 0)`,
     `TXT @ → v=spf1 include:spf.protection.outlook.com -all`,
     `TXT @ → mscid=…` (Microsoft verification), `CNAME autodiscover → autodiscover.outlook.com`, plus any
     DKIM `selector1._domainkey` / `selector2._domainkey` CNAMEs shown in the Microsoft 365 admin centre.
     Delete the imported `A @ → 91.197.229.72` and `CNAME www` records (they point at the old WordPress host).
   - At the domain registrar, change the nameservers to the two Cloudflare gives you.
   - Uncomment the `routes` block in `wrangler.jsonc`, push to `main`, and Cloudflare issues the certificate
     and serves the site on both `nicetobenice.org.uk` and `www`.
   - The old WordPress site (wp-admin) stops being reachable at the domain at that point. Take a final
     WordPress export first if anything there is still needed.

6. **Retire Lovable.** Disconnect the GitHub repo in the Lovable project settings, then cancel the Lovable
   subscription. Nothing in this repo depends on Lovable any more.

## Database changes

Schema history is in `drizzle/migrations/`. Apply a new migration to the Supabase project with the
Supabase SQL editor or `drizzle-kit migrate` with `DATABASE_URL` set to the project's connection string.
Both tables are insert-only for anonymous visitors (row level security); reads need the dashboard or a service role.
