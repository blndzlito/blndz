# BLNDZ® — blndz.com

Marketing site for BLNDZ, a barber and grooming brand in South Miami.
Next.js 16 (App Router, static export) · Tailwind CSS 4 · three.js · Motion · Lenis.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` writes the finished static site to `out/`.

## Change the content

Almost everything the owner will want to edit is in one file: [`src/lib/site.ts`](src/lib/site.ts).
Values marked `TODO` are placeholders and must be replaced before launch:

| What | Where |
| --- | --- |
| Booksy profile link | `booking.url` |
| Instagram, TikTok, Google reviews links | `social` |
| Address, phone, email, opening hours | `contact`, `hours` |
| Service names, prices, durations | `services` |
| Portfolio photos | put files in `public/work/`, set `src` on each `work` item |
| Welcome film | put the file in `public/film/`, set `filmUrl` |
| Client reviews | `reviews` (empty slots show until real ones are added) |

## Where things are

```
src/app/                 layout (fonts, SEO, structured data), page, sitemap, robots
src/components/hero/     the 3D hero: Hero.tsx (type) + HeroField.tsx (three.js scene)
src/components/sections/ one file per page section
src/components/          nav, signup form, shared buttons
src/lib/site.ts          all editable content
functions/api/           Cloudflare Pages Function that stores signups
public/_headers          security and caching headers for Cloudflare Pages
docs/                    the Claude Design prompt
```

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, pick the repo.
3. Build settings:
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npx next build`
   - Build output directory: `out`
4. Deploy. Every push to `main` redeploys; every pull request gets a preview URL.

### Email signups

The merch, rewards and try-on forms post to `/api/subscribe`
([`functions/api/subscribe.ts`](functions/api/subscribe.ts)), which saves each signup to a
Cloudflare KV namespace. To switch it on:

1. **Storage & Databases → KV → Create** a namespace, e.g. `blndz-leads`.
2. In the Pages project: **Settings → Bindings → Add → KV namespace**, variable name `LEADS`.
3. Redeploy.

Until the binding exists the forms show a "try again" message; they also do that under
`npm run dev`, because Pages Functions only run on Cloudflare.

### Domain (registered at GoDaddy)

1. In Cloudflare, **Add a site** for `blndz.com` (free plan) and note the two nameservers it gives you.
2. In GoDaddy: **Domain → DNS → Nameservers → Change → I'll use my own**, and enter them.
3. Back in the Pages project: **Custom domains → Set up a domain**, add `blndz.com` and `www.blndz.com`.

### Analytics

Turn on **Web Analytics** in the Pages project's Metrics tab. No code change or cookie banner needed.
Booking clicks carry `data-cta="book"` if you later want to count them as events.

## Not built yet

These parts of the brief need a backend or a third-party account and are stubbed in the UI:

- **AI try-on generation.** The upload, style picker and before/after slider work; the image
  generation call is not connected to a model.
- **Rewards accounts.** The section collects early-access signups; logins and point tracking are not built.
- **Automated texts** (reminders, follow-ups, win-backs). Booksy covers reminders; the rest needs an
  SMS provider. The signup form already records SMS consent with a timestamp.
- **Live Instagram/TikTok feeds and Google reviews.** Links and manual review slots only.
