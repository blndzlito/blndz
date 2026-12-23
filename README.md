# BLNDZ® — litoblndz.com

Marketing site for BLNDZ, a barber and grooming brand in South Miami.
Next.js 16 (App Router, static export) · Tailwind CSS 4 · Motion · Lenis.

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
| Instagram, TikTok, Google reviews links | `social` |
| Phone, email, opening hours (the address is filled in) | `contact`, `hours` |
| Service names, prices, durations | `services` |
| Portfolio photos | put files in `public/work/`, set `src` on each `work` item, delete its `sample: true`, run `npm run images` |
| Brand film | replace `public/film/blndz-film.mp4` (H.264 MP4), or change `filmUrl` |
| Try-on cuts, their thumbnails and how the AI draws them | `src/lib/tryOnStyles.ts`; thumbnails are 320×400 files in `public/cuts/` |
| Rating and client reviews | `rating` holds the Booksy score and review count; `reviews` is empty, paste real ones in to show them as cards |
| Client gallery photos | `public/clients/` and the list in `src/lib/clients.ts`, then run `npm run images` |

## Two languages

The site is in English at `/` and in Spanish at `/es/`. Visitors switch with the EN / ES button
in the header (also in the phone menu and the footer); search engines are told the two pages
are the same page in two languages.

- **Headings, buttons and messages** are in `src/lib/dictionaries/en.ts` and `es.ts`. The two
  files have the same keys: change a line in one, change its twin in the other.
- **Content in `src/lib/site.ts`** (services, gallery titles, reviews, rewards, hours) holds both
  languages side by side: `{ en: "Cut + Beard", es: "Corte + Barba" }`. A plain `"..."` shows
  the same words in both, which suits a client's review in their own words.
- Cut names clients ask for in English (Fade, Taper, Line-Up) are left in English on purpose.
- The Spanish was written for this launch and has not been read by a native speaker from the
  shop. Have one read it, above all the SMS consent line (`signup.smsConsent`), which is legal
  wording.
- A signup made from the Spanish page is stored with `lang:es`, so replies can match.

## Where things are

```
src/app/(en)/            the English page and its layout ("/")
src/app/(es)/es/         the Spanish page ("/es/"); its layout is src/app/(es)/layout.tsx
src/app/                 the 404 page, sitemap, robots, global styles
src/components/HomePage.tsx  the page itself: every section, in one language
src/components/hero/     Hero.tsx: the wordmark over the skyline picture (public/img/hero-wide, hero-tall)
src/components/sections/ one file per page section
src/components/          nav, signup form, shared buttons
src/lib/site.ts          all editable content
src/lib/dictionaries/    fixed wording in English (en.ts) and Spanish (es.ts)
src/lib/seo.ts           page title, description, share tags, structured data
src/lib/imageLoader.ts   picks the right photo size for each screen
scripts/images.mjs       makes the smaller photo copies (npm run images)
public/r/                those copies; generated, do not edit by hand
worker/                  Cloudflare Worker: signups, AI try-on, video streaming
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
  real shop or of real clients. Replace them with real photography when it exists.
- **The work** gallery currently holds stand-ins: eight generated haircut images. Each one
  carries a small "Sample" tag on the page so nobody takes it for a real BLNDZ cut. The tag
  comes from `sample: true` in `src/lib/site.ts`; delete that flag on each item as you
  replace it with the real thing.
- **The client gallery** holds real photos from the shop's Booksy portfolio, in
  `public/clients/`, listed in `src/lib/clients.ts`.
- **Reviews.** The page shows the shop's overall Booksy rating from `rating` in
  `src/lib/site.ts`. To feature individual reviews, copy them word for word into `reviews`.

### Adding or replacing a photo

1. Put the file in `public/img/`, `public/work/` or `public/clients/` (JPG, PNG or WebP, about 1600 px wide).
2. Point to it in `src/lib/site.ts` (client gallery photos: `src/lib/clients.ts`).
3. Run `npm run images`. It writes phone, tablet and desktop sizes to `public/r/`, so a phone
   downloads a small file instead of the full one. Commit those files with the photo.

Skipping step 3 shows a broken image, because the page asks for the resized copies.

## Deploy to Cloudflare

The site deploys as a Cloudflare Worker with static assets, configured in
[`wrangler.jsonc`](wrangler.jsonc). Pages and files in `out/` are served straight from the
edge; the small Worker in [`worker/index.ts`](worker/index.ts) only runs for `/api/*` (signups, try-on) and `/film/*` (video).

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

The rewards form posts to `/api/subscribe`, which saves each signup to a
Cloudflare KV namespace bound as `LEADS`. The namespace is created automatically on the first
deploy. To read the signups: **Storage & Databases → KV →** the namespace attached to `blndz`.

Under `npm run dev` the forms show a "try again" message, because the Worker is not running
there. Use `npm run preview` to test them locally.

### AI try-on

The try-on is live. The page crops the visitor's photo to 4:5, shrinks it to 400×500 and posts it
to `/api/try-on` ([worker/try-on.ts](worker/try-on.ts)). The Worker asks an image-editing model on
**Cloudflare Workers AI** to redraw only the hair and returns the picture. No API key is needed:
the model runs on the same Cloudflare account as the site.

- **Privacy.** The photo goes to the model and back. Nothing is written to storage, and the daily
  counters hold a one-day hash, not an IP address.
- **Cost.** The default model, `flux-2-klein-9b`, uses about 1,400 "neurons" a preview (roughly
  1.5 cents). Cloudflare gives every account 10,000 neurons a day free, which is about 7 previews.
  Past that the account needs the **Workers Paid** plan ($5 a month) or visitors see an "at
  capacity" message until midnight UTC. `flux-2-klein-4b` costs about a tenth as much (around 100
  free previews a day) and follows the chosen cut a little less closely.
- **Limits.** 3 previews a minute and 5 a day per visitor, 100 a day for the whole site. With the
  default model that caps spend at about $1.50 a day.
- **Changing any of it.** Model and limits are the `vars` in [wrangler.jsonc](wrangler.jsonc).
- **Known limit.** The model redraws the whole picture, so the face can shift slightly. The page
  labels every result "AI preview" and says the barber tailors the real cut.

`npm run preview` runs the real model from your machine (and counts against the same allowance).

### Film

`/film/*` goes through the Worker so video can be fetched in byte ranges, which Safari needs
to play it.

### Domain (registered at GoDaddy)

1. In Cloudflare, **Add a site** for `litoblndz.com` (free plan) and note the two nameservers it gives you.
2. In GoDaddy: **Domain → DNS → Nameservers → Change → I'll use my own**, and enter them.
3. Back in the `blndz` Worker: **Settings → Domains & Routes → Add → Custom domain**, add `litoblndz.com` and `www.litoblndz.com`.

### Analytics

Turn on **Web Analytics** for `litoblndz.com` under **Analytics & Logs → Web Analytics** once the domain is on Cloudflare. No code change or cookie banner needed.
Booking clicks carry `data-cta="book"` if you later want to count them as events.

## Not built yet

These parts of the brief need accounts or a third-party service and are stubbed in the UI:

- **Rewards accounts.** The section collects early-access signups; logins and point tracking are not built.
- **Automated texts** (reminders, follow-ups, win-backs). Booksy covers reminders; the rest needs an
  SMS provider. The signup form already records SMS consent with a timestamp.
- **Live Instagram/TikTok feeds and Google reviews.** Links and manual review slots only.
