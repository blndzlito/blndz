"use client";

import { useEffect, useState } from "react";
import { BookLink } from "@/components/ui";
import Logo from "@/components/Logo";
import { fill, getDictionary, localeHome, otherLocale, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Nav({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const other = otherLocale(locale);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the open menu; Escape closes it.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-5">
        <div
          className={`mx-auto flex h-14 max-w-[96rem] items-center justify-between border pl-5 pr-2 transition-[background-color,border-color,backdrop-filter] duration-500 ${
            scrolled || open
              ? "border-bone/10 bg-ink/75 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a
            href="#top"
            aria-label={fill(t.nav.home, { name: site.name })}
            onClick={() => setOpen(false)}
            className="flex items-start text-bone"
          >
            <Logo className="h-6 w-auto" cutWeight={8} title={site.name} />
            <sup className="ml-1 text-[0.65rem] font-medium leading-none" aria-hidden="true">
              ®
            </sup>
          </a>

          <nav aria-label={t.nav.primary} className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="eyebrow text-fog transition-colors hover:text-bone"
                  >
                    {t.nav.items[item.id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* The other language. A plain link: each language is its own page. */}
            <a
              href={localeHome[other]}
              hrefLang={other}
              lang={other}
              aria-label={t.language.switchLabel}
              className="eyebrow grid size-10 place-items-center border border-bone/20 text-bone transition-colors hover:border-bone hover:bg-bone hover:text-ink"
            >
              {t.language.switchTo}
            </a>
            <BookLink className="!h-10 !px-4 !text-[0.95rem]">{t.common.bookNow}</BookLink>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((v) => !v)}
              className="relative grid size-10 place-items-center border border-bone/20 text-bone lg:hidden"
            >
              <span
                className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`}
              />
              <span
                className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col bg-ink px-5 pb-8 pt-28 transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label={t.nav.mobile}>
          <ul>
            {site.nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden border-b border-bone/10">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-baseline justify-between py-4 font-display text-[3.25rem] text-bone transition-transform duration-700 ease-expo ${
                    open ? "translate-y-0" : "translate-y-full"
                  }`}
                  style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                >
                  {t.nav.items[item.id]}
                  <span className="eyebrow text-ash">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex items-end justify-between gap-6">
          <p className="font-serif text-2xl italic text-fog">{t.tagline}</p>
          <a
            href={localeHome[other]}
            hrefLang={other}
            lang={other}
            className="eyebrow shrink-0 border-b border-bone/30 pb-2 text-bone"
          >
            {t.language.switchToLong}
          </a>
        </div>
      </div>
    </>
  );
}
