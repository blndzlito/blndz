import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { getDictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Manifesto({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).vision;

  return (
    <section id="vision" className="relative bg-ink py-20 md:py-40">
      <div className="shell">
        <Eyebrow className="mb-10 text-ash md:mb-14">{t.eyebrow}</Eyebrow>

        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {t.pillars.map((pillar, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="group h-full">
                <div className="relative mb-7 aspect-[16/11] overflow-hidden bg-coal md:aspect-[4/5]">
                  <Image
                    src={site.media.vision[i]}
                    alt={pillar.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover grayscale-[0.35] transition-[transform,filter] duration-[1.2s] ease-expo group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                  <span className="eyebrow absolute left-4 top-4 text-bone/80">
                    0{i + 1}
                  </span>
                </div>
                <h2 className="font-display text-4xl text-bone md:text-[clamp(1.5rem,3.3vw,3rem)]">
                  {pillar.title}
                </h2>
                <p className="mt-4 max-w-[34ch] text-[0.95rem] leading-relaxed text-ash">
                  {pillar.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
