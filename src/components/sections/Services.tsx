import Reveal from "@/components/Reveal";
import { Arrow, BookLink, Eyebrow } from "@/components/ui";
import { fill, getDictionary, tr, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Services({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).services;
  const provider = site.booking.provider;

  return (
    <section id="services" className="bg-bone py-20 text-ink md:py-40">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow className="mb-6 text-ink/60">{t.eyebrow}</Eyebrow>
            <h2 className="font-display text-[clamp(3rem,7.5vw,7rem)]">
              {t.heading} <br className="hidden lg:block" />
              {t.headingEnd}
            </h2>
            <p className="mt-8 max-w-[38ch] text-lg leading-relaxed text-ink/70">
              {fill(t.intro, { provider })}
            </p>
            <BookLink tone="ink" className="mt-10">
              {t.cta}
            </BookLink>
          </Reveal>

          <ul className="border-t border-ink/15">
            {site.services.map((service, i) => (
              <li key={i}>
                <Reveal delay={i * 0.04}>
                  <a
                    href={site.booking.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="book-service"
                    className="group -mx-4 flex items-center gap-5 border-b border-ink/15 px-4 py-6 transition-colors duration-300 hover:bg-ink hover:text-bone md:gap-8 md:py-8"
                  >
                    <span className="eyebrow w-6 shrink-0 text-ink/45 transition-colors group-hover:text-blood">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[clamp(2rem,4.4vw,3.75rem)]">
                        {tr(service.name, locale)}
                      </span>
                      <span className="mt-2 block text-[0.95rem] text-ink/60 transition-colors group-hover:text-fog">
                        {tr(service.note, locale)}
                      </span>
                    </span>
                    <span className="hidden shrink-0 text-right sm:block">
                      {service.price && (
                        <span className="mb-2 block font-display text-3xl">{service.price}</span>
                      )}
                      <span className="eyebrow block text-ink/50 transition-colors group-hover:text-fog">
                        {service.duration || (service.price ? "" : fill(t.priceOn, { provider }))}
                      </span>
                    </span>
                    <span className="grid size-11 shrink-0 place-items-center border border-current/20 transition-colors group-hover:border-blood group-hover:bg-blood group-hover:text-bone">
                      <Arrow />
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
