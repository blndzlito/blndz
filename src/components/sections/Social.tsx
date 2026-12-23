import Reveal from "@/components/Reveal";
import { Arrow, Eyebrow, MaybeLink } from "@/components/ui";
import { fill, getDictionary, tr, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

// The note under each name is in the dictionaries (social.channels).
const CHANNELS = [
  { id: "instagram", name: "Instagram", href: site.social.instagram },
  { id: "tiktok", name: "TikTok", href: site.social.tiktok },
  { id: "google", name: "Google", href: site.social.googleReviews },
] as const;

function Stars({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className={`flex gap-1 ${className}`}>
      {Array.from({ length: 5 }, (_, s) => (
        <svg key={s} viewBox="0 0 16 16" className="size-4 fill-current">
          <path d="m8 1 2.1 4.6 5 .6-3.7 3.4 1 4.9L8 12.1 3.6 14.5l1-4.9L.900 6.2l5-.6Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Social({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.social;
  const { rating } = site;
  // 203 reads as "200+", so the page stays true as new reviews come in.
  const ratingCount = `${Math.floor(rating.count / 50) * 50}+`;
  const ratingWords = { value: rating.value, count: ratingCount, source: rating.source };

  return (
    <section id="social" className="bg-bone py-20 text-ink md:py-40">
      <div className="shell">
        <Reveal>
          <Eyebrow className="mb-6 text-ink/60">{t.eyebrow}</Eyebrow>
          <h2 className="max-w-[14ch] font-display text-[clamp(3rem,8vw,7.5rem)]">
            {t.heading}{" "}
            <span className="font-serif italic normal-case text-blood">{t.headingAccent}</span>
          </h2>
        </Reveal>

        <Reveal>
          <div className="mt-14 grid gap-10 border border-ink/15 p-7 md:mt-20 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-14 md:p-12">
            <p
              aria-label={fill(t.ratingLabel, ratingWords)}
              className="flex items-end gap-4 font-display text-[clamp(7rem,17vw,14rem)] leading-[0.76]"
            >
              <span aria-hidden="true">{rating.value}</span>
              <span aria-hidden="true" className="eyebrow pb-2 text-ink/60">
                {t.ratingOutOf}
              </span>
            </p>
            <div aria-hidden="true">
              <Stars className="text-blood [&_svg]:size-7 md:[&_svg]:size-9" />
              <p className="mt-5 max-w-[16ch] font-serif text-[1.9rem] leading-[1.1] md:text-[2.5rem]">
                {fill(t.ratingCount, ratingWords)}
              </p>
            </div>
            <a
              href={rating.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap bg-ink px-6 font-display text-[1.05rem] leading-none tracking-[0.04em] text-bone transition-colors duration-300 hover:bg-blood"
            >
              {fill(t.ratingCta, ratingWords)}
              <Arrow />
            </a>
          </div>
        </Reveal>

        {site.reviews.length > 0 && (
          <ul className="mt-3 grid gap-3 md:grid-cols-3">
            {site.reviews.map((review, i) => (
              <li key={i}>
                <Reveal delay={i * 0.06} className="h-full">
                  <figure className="flex h-full flex-col gap-8 border border-ink/15 p-7 md:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <Stars className="text-blood" />
                      {review.sample && (
                        <span className="eyebrow border border-ink/25 px-2 py-1.5 text-ink/60">
                          {dict.common.sample}
                        </span>
                      )}
                    </div>
                    <blockquote className="font-serif text-[1.7rem] leading-[1.15] md:text-[2rem]">
                      &ldquo;{tr(review.quote, locale)}&rdquo;
                    </blockquote>
                    <figcaption className="eyebrow mt-auto flex justify-between gap-4 text-ink/60">
                      <span>{tr(review.name, locale)}</span>
                      <span>{review.source}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-3 grid gap-3 md:grid-cols-3">
          {CHANNELS.map((channel, i) => (
            <li key={channel.name}>
              <Reveal delay={i * 0.06}>
                <MaybeLink
                  href={channel.href}
                  soon={dict.common.linkSoon}
                  className="group flex items-end justify-between gap-6 bg-ink p-7 text-bone transition-colors duration-300 hover:bg-blood md:p-9"
                >
                  <span className="min-w-0">
                    <span className="block font-display text-[clamp(2.5rem,4.2vw,3.75rem)]">{channel.name}</span>
                    <span className="mt-3 block text-[0.95rem] text-fog transition-colors group-hover:text-bone">
                      {channel.href ? t.channels[channel.id] : t.linkSoon}
                    </span>
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center border border-bone/25">
                    <Arrow />
                  </span>
                </MaybeLink>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
