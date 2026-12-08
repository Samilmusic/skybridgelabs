# Sky Bridge Labs — skybridgelab.com

Corporate website, interactive platform demo and client portal for **Sky Bridge Labs LLC**
(Wyoming filing ID 2026-002153753, principal operating location Dubai, UAE).

## Stack

React 18 · TypeScript · Vite 5 · Tailwind CSS 3 · Framer Motion · Lucide icons · Supabase (client portal) ·
Cloudflare Pages + Pages Functions.

Every public route is **prerendered to static HTML at build time** (`scripts/prerender.mjs`), so each page ships
with its own title, description, canonical URL, Open Graph tags, JSON-LD and full content, then hydrates in the browser.

## Commands

```bash
npm install
npm run dev        # Vite dev server (no Pages Functions)
npm run build      # typecheck → client build → SSR build → prerender + sitemap.xml
npm run preview    # wrangler pages dev dist — serves dist with _redirects, _headers and /functions
```

## Cloudflare Pages settings

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` (also declared in `wrangler.toml`) |
| Node version | 22 (`.nvmrc`) |

### Environment variables

Browser (build-time, public — safe to expose):

| Name | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL — enables the client portal |
| `VITE_SUPABASE_ANON_KEY` | Supabase **anon** key (RLS enforces all access) |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key for the inquiry form (optional but recommended) |

Pages Functions (runtime, set as **encrypted secrets**, never prefixed `VITE_`):

| Name | Purpose |
| --- | --- |
| `SUPABASE_URL` | Same project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Used only by `/api/inquiry` to store inquiries. Never exposed to the browser |
| `TURNSTILE_SECRET_KEY` | Verifies Turnstile tokens server-side |
| `RESEND_API_KEY`, `INQUIRY_NOTIFY_FROM`, `INQUIRY_NOTIFY_TO` | Optional e-mail notification of each inquiry |

The inquiry endpoint needs **at least one** delivery target (Supabase or Resend). Until then it returns HTTP 503
and the form tells the visitor to e-mail office@skybridgelab.com — it never pretends to succeed.

## Supabase setup

1. Create a project, then run `supabase/migrations/20261208000000_client_portal.sql`
   (SQL editor, or `supabase db push`).
2. Auth → disable public sign-ups; invite client users from the dashboard.
3. Mark Sky Bridge Labs administrators: `update profiles set is_staff = true where email = '…';`
4. Create an organisation and link users:
   `insert into organisation_members (org_id, user_id, role) values (…, …, 'client_admin');`
5. Auth → URL configuration: add `https://skybridgelab.com/portal` as a redirect URL.

All tables use Row Level Security. Clients can read only their own organisation's records, can create service
requests, tickets, messages and documents only in their own organisation, and cannot change statuses, projects,
invoices or their own staff flag. The policy set has been exercised against Postgres with 17 isolation tests.

## Project layout

```
src/
  pages/        marketing, service, legal and utility pages
  components/   header + mega menu, footer, logo, hero bridge canvas, diagrams, FAQ
  data/         services, industries, legal text, per-route SEO metadata
  demo/         interactive platform demo (14 modules, fictional seeded data)
  portal/       Supabase client portal
  lib/          company facts, head/SEO helpers, shared inquiry validation
functions/api/  Cloudflare Pages Function for project inquiries
supabase/       database migration with RLS
public/         _headers (security headers + CSP), _redirects (legacy URLs), robots.txt, icons, OG image
```

## Content rules

The site must not show invented clients, testimonials, certifications, partnerships, prices or operating statistics.
All demo data is fictional and labelled as such. Company facts live in `src/lib/company.ts`.
