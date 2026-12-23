import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import { BookLink, MaybeLink } from "@/components/ui";
import { fill, getDictionary, localeHome, otherLocale, tr, type Locale } from "@/lib/i18n";
import { locationLine, site } from "@/lib/site";

export default function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.footer;
  const other = otherLocale(locale);
  const provider = site.booking.provider;
  const year = new Date().getFullYear();
  const { street, postalCode, phone, email } = site.contact;

  return (
    <footer className="relative overflow-hidden bg-ink pt-20 md:pt-40">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(70%_80%_at_50%_100%,rgb(227_17_31/0.3),transparent_70%)]"
      />

      <div className="shell relative">
        <Reveal>
          <p className="font-serif text-[clamp(1.6rem,3.4vw,3rem)] italic leading-tight text-fog">
            {dict.tagline}
          </p>
          <h2 className="mt-4 font-display text-[clamp(4.2rem,18.5vw,19rem)] leading-[0.8] text-bone">
            {t.heading} <br />
            {t.headingEnd}
            <span className="text-blood">.</span>
          </h2>
          <div className="mt-12 flex flex-wrap gap-3">
            <BookLink className="!h-16 !px-9 !text-[1.35rem]">{t.cta}</BookLink>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-10 border-t border-bone/15 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="eyebrow mb-4 text-ash">{t.visit}</p>
            <address className="not-italic leading-relaxed text-fog">
              {street && (
                <>
                  {street}
                  <br />
                </>
              )}
              {locationLine} {postalCode}
            </address>
          </div>

          <div>
            <p className="eyebrow mb-4 text-ash">{t.hours}</p>
            {site.hours.length ? (
              <dl className="space-y-1 text-fog">
                {site.hours.map((row, i) => (
                  <div key={i} className="flex justify-between gap-6">
                    <dt>{tr(row.days, locale)}</dt>
                    <dd>{tr(row.time, locale)}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="leading-relaxed text-fog">
                {t.byAppointment} <br />
                {fill(t.liveOn, { provider })}
              </p>
            )}
          </div>

          <div>
            <p className="eyebrow mb-4 text-ash">{t.contact}</p>
            <ul className="space-y-1 text-fog">
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="-my-1.5 inline-block py-1.5 hover:text-bone">
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="-my-1.5 inline-block py-1.5 hover:text-bone">
                    {email}
                  </a>
                </li>
              )}
              <li>
                <a
                  href={site.booking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-my-1.5 inline-block py-1.5 hover:text-bone"
                >
                  {fill(t.bookOn, { provider })}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4 text-ash">{t.follow}</p>
            <ul className="space-y-1 text-fog">
              <li>
                <MaybeLink href={site.social.instagram} soon={dict.common.linkSoon} className="-my-1.5 inline-block py-1.5 hover:text-bone">
                  Instagram
                </MaybeLink>
              </li>
              <li>
                <MaybeLink href={site.social.tiktok} soon={dict.common.linkSoon} className="-my-1.5 inline-block py-1.5 hover:text-bone">
                  TikTok
                </MaybeLink>
              </li>
              <li>
                <MaybeLink href={site.social.googleReviews} soon={dict.common.linkSoon} className="-my-1.5 inline-block py-1.5 hover:text-bone">
                  {t.googleReviews}
                </MaybeLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="eyebrow flex flex-wrap items-center justify-between gap-4 border-t border-bone/15 py-6 text-ash">
          <span className="flex items-center gap-4">
            <Logo className="h-5 w-auto text-bone" cutWeight={9} title="" />
            © {year} {site.name}®
          </span>
          <span className="flex items-center gap-6">
            <a
              href={localeHome[other]}
              hrefLang={other}
              lang={other}
              className="-my-1.5 inline-block py-1.5 hover:text-bone"
            >
              {dict.language.switchToLong}
            </a>
            <a href="#top" className="-my-1.5 inline-block py-1.5 hover:text-bone">
              {t.backToTop}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
