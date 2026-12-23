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
worker/index.ts          Cloudflare Worker that stores signups (/api/subscribe)
wrangler.jsonc           Cloudflare deploy config
public/_headers          security and caching headers
docs/                    the Claude Design prompt
```

## Brand assets and imagery

- `public/brand/` holds the logo: `blndz-wordmark.svg` (light, for dark backgrounds),
  `blndz-wordmark-dark.svg` (for light backgrounds), `blndz-wordmark-on-black.svg/.png`
  and the `blndz-monogram` mark used for the favicon and home-screen icon.
  The site draws the wordmark from `src/components/Logo.tsx`.
- `public/img/` holds the mood imagery and `public/og.jpg` is the link-preview image.
  Paths are set in `site.media` in `src/lib/site.ts`.
- These images were generated for launch. They are atmosphere, not photos of the
  real shop or of real client work. Replace them with real photography when it
  exists, and keep **The work** gallery for genuine cuts only.

## Deploy to Cloudflare

The site deploys as a Cloudflare Worker with static assets, configured in
[`wrangler.jsonc`](wrangler.jsonc). Pages and files in `out/` are served straight from the
edge; the small Worker in [`worker/index.ts`](worker/index.ts) only runs for `/api/*`.

1. In Cloudflare: **Workers & Pages → Create → Import a repository**, pick `blndzlito/blndz`.
2. Keep the defaults:
   - Project name: `blndz` (must match `name` in `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
3. Deploy. Every push to `main` redeploys; other branches get a preview URL.

To try the production setup on your own machine, signup endpoint included:

```bash
npm run preview
```

### Email signups

The rewards and try-on forms post to `/api/subscribe`, which saves each signup to a
Cloudflare KV namespace bound as `LEADS`. The namespace is created automatically on the first
deploy. To read the signups: **Storage & Databases → KV →** the namespace attached to `blndz`.

Under `npm run dev` the forms show a "try again" message, because the Worker is not running
there. Use `npm run preview` to test them locally.

### Domain (registered at GoDaddy)

1. In Cloudflare, **Add a site** for `blndz.com` (free plan) and note the two nameservers it gives you.
2. In GoDaddy: **Domain → DNS → Nameservers → Change → I'll use my own**, and enter them.
3. Back in the `blndz` Worker: **Settings → Domains & Routes → Add → Custom domain**, add `blndz.com` and `www.blndz.com`.

### Analytics

Turn on **Web Analytics** for `blndz.com` under **Analytics & Logs → Web Analytics** once the domain is on Cloudflare. No code change or cookie banner needed.
Booking clicks carry `data-cta="book"` if you later want to count them as events.

## Not built yet

These parts of the brief need a backend or a third-party account and are stubbed in the UI:

- **AI try-on generation.** The upload, style picker and before/after slider work; the image
  generation call is not connected to a model.
- **Rewards accounts.** The section collects early-access signups; logins and point tracking are not built.
- **Automated texts** (reminders, follow-ups, win-backs). Booksy covers reminders; the rest needs an
  SMS provider. The signup form already records SMS consent with a timestamp.
- **Live Instagram/TikTok feeds and Google reviews.** Links and manual review slots only.
