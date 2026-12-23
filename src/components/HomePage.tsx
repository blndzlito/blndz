import GuardScale from "@/components/GuardScale";
import Hero from "@/components/hero/Hero";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import Clients from "@/components/sections/Clients";
import Film from "@/components/sections/Film";
import Footer from "@/components/sections/Footer";
import Manifesto from "@/components/sections/Manifesto";
import Rewards from "@/components/sections/Rewards";
import Services from "@/components/sections/Services";
import Social from "@/components/sections/Social";
import TryOn from "@/components/sections/TryOn";
import Work from "@/components/sections/Work";
import { getDictionary, type Locale } from "@/lib/i18n";

/** The whole one-page site, in one language. */
export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Nav locale={locale} />
      <GuardScale />
      <main>
        <Hero locale={locale} />
        <Marquee
          className="border-y border-bone/10 bg-ink text-bone"
          items={getDictionary(locale).marquee}
        />
        <Manifesto locale={locale} />
        <Film locale={locale} />
        <TryOn locale={locale} />
        <Services locale={locale} />
        <Work locale={locale} />
        <Clients locale={locale} />
        <Rewards locale={locale} />
        <Social locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
