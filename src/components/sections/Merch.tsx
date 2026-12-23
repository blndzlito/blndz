import Reveal from "@/components/Reveal";
import SignupForm from "@/components/SignupForm";
import { Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

type Kind = (typeof site.merch)[number]["kind"];

// Line drawings stand in for product shots until the first drop exists.
const SHAPES: Record<Kind, string> = {
  tee: "M38 14 14 26l8 16 10-5v49h56V37l10 5 8-16-24-12c-3 7-10 11-22 11s-19-4-22-11Z",
  cap: "M16 64c0-24 18-40 44-40s44 16 44 40M16 64c14-5 30-7 44-7s30 2 44 7M16 64c-4 6-6 12-6 18 16-5 34-8 50-8M60 24v-6",
  bottle: "M48 12h24v14H48zM44 26h32l6 14v50H38V40ZM38 56h44M38 78h44",
  box: "M18 38 60 20l42 18v46L60 102 18 84ZM18 38l42 18 42-18M60 56v46",
};

export default function Merch() {
  return (
    <section id="merch" className="relative overflow-hidden bg-ink py-28 md:py-40">
      {/* Oversized outline type drifting behind the content. */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-0 whitespace-nowrap font-display text-[30vw] leading-none text-transparent [-webkit-text-stroke:1px_rgb(243_241_236/0.07)]"
      >
        Drop 001
      </p>

      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Eyebrow className="mb-6 whitespace-nowrap text-ash">
              Merch
              <span className="border border-blood px-2 py-1 text-blood">Coming soon</span>
            </Eyebrow>
            <h2 className="font-display text-[clamp(3rem,8.4vw,8rem)] text-bone">
              Wear <br />
              the <span className="font-serif italic normal-case text-blood">blend.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:pt-16">
            <p className="max-w-[42ch] text-lg leading-relaxed text-fog">
              BLNDZ is moving past the chair. Apparel, accessories and grooming
              products, released in small numbered drops. The list hears first.
            </p>
            <div className="mt-10">
              <p className="eyebrow mb-4 text-ash">Early access to drop 001</p>
              <SignupForm list="merch" cta="Get early access" />
            </div>
          </Reveal>
        </div>

        <ul className="mt-20 grid grid-cols-2 gap-2 md:mt-28 md:grid-cols-4 md:gap-3">
          {site.merch.map((item, i) => (
            <li key={item.name}>
              <Reveal delay={i * 0.06}>
                <div className="group relative aspect-[4/5] overflow-hidden bg-coal">
                  <div
                    aria-hidden="true"
                    className="halftone absolute inset-0 text-blood/0 transition-colors duration-700 [mask-image:linear-gradient(to_top,black,transparent_70%)] group-hover:text-blood/60"
                  />
                  <svg
                    viewBox="0 0 120 120"
                    aria-hidden="true"
                    className="absolute inset-0 m-auto w-[58%] fill-none stroke-bone/45 transition-[stroke,transform] duration-700 ease-expo group-hover:-translate-y-2 group-hover:stroke-bone"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  >
                    <path d={SHAPES[item.kind]} />
                  </svg>
                  <span className="eyebrow absolute left-4 top-4 text-ash">
                    00{i + 1} / 004
                  </span>
                  <span className="absolute inset-x-4 bottom-4 font-display text-2xl text-bone md:text-3xl">
                    {item.name}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
