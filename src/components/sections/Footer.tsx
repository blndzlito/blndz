import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import { BookLink, MaybeLink } from "@/components/ui";
import { locationLine, site } from "@/lib/site";

export default function Footer() {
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
            {site.tagline}
          </p>
          <h2 className="mt-4 font-display text-[clamp(4.2rem,18.5vw,19rem)] leading-[0.8] text-bone">
            The next <br />
            level<span className="text-blood">.</span>
          </h2>
          <div className="mt-12 flex flex-wrap gap-3">
            <BookLink className="!h-16 !px-9 !text-[1.35rem]">Book your chair</BookLink>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-10 border-t border-bone/15 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="eyebrow mb-4 text-ash">Visit</p>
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
            <p className="eyebrow mb-4 text-ash">Hours</p>
            {site.hours.length ? (
              <dl className="space-y-1 text-fog">
                {site.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-6">
                    <dt>{row.days}</dt>
                    <dd>{row.time}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="leading-relaxed text-fog">
                By appointment. <br />
                Live availability on {site.booking.provider}.
              </p>
            )}
          </div>

          <div>
            <p className="eyebrow mb-4 text-ash">Contact</p>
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
                  Book on {site.booking.provider}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4 text-ash">Follow</p>
            <ul className="space-y-1 text-fog">
              <li>
                <MaybeLink href={site.social.instagram} className="-my-1.5 inline-block py-1.5 hover:text-bone">
                  Instagram
                </MaybeLink>
              </li>
              <li>
                <MaybeLink href={site.social.tiktok} className="-my-1.5 inline-block py-1.5 hover:text-bone">
                  TikTok
                </MaybeLink>
              </li>
              <li>
                <MaybeLink href={site.social.googleReviews} className="-my-1.5 inline-block py-1.5 hover:text-bone">
                  Google reviews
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
          <a href="#top" className="-my-1.5 inline-block py-1.5 hover:text-bone">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
