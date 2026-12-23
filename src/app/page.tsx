import GuardScale from "@/components/GuardScale";
import Hero from "@/components/hero/Hero";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import Film from "@/components/sections/Film";
import Footer from "@/components/sections/Footer";
import Manifesto from "@/components/sections/Manifesto";
import Merch from "@/components/sections/Merch";
import Rewards from "@/components/sections/Rewards";
import Services from "@/components/sections/Services";
import Social from "@/components/sections/Social";
import TryOn from "@/components/sections/TryOn";
import Work from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <GuardScale />
      <main>
        <Hero />
        <Marquee
          className="border-y border-bone/10 bg-ink text-bone"
          items={[
            "The next level",
            "Precision fades",
            "South Miami",
            "More than a haircut",
            "Cut by cut",
          ]}
        />
        <Manifesto />
        <Film />
        <TryOn />
        <Services />
        <Work />
        <Rewards />
        <Merch />
        <Social />
      </main>
      <Footer />
    </>
  );
}
