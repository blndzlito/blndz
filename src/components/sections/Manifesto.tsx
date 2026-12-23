"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

const STATEMENT =
  "BLNDZ is not another barbershop. It is precision you can feel, confidence you can see, and a standard you come back for. Built in South Miami. Made for whoever you are becoming.";

// Words that get the red serif treatment.
const ACCENT = new Set(["precision", "confidence", "becoming."]);

const PILLARS = [
  {
    title: "Precision",
    alt: "Clippers, a steel comb, a straight razor and a row of guards on black slate",
    note: "Every blend is deliberate. Nothing leaves the chair until the detail is right.",
  },
  {
    title: "Individuality",
    alt: "A single black leather barber chair in front of a mirror edged in red light",
    note: "No templates. The cut is built around your head, your hair and your life.",
  },
  {
    title: "Transformation",
    alt: "A client in the barber chair checking his fresh fade in a mirror edged in red light",
    note: "You walk out different. That feeling is the product.",
  },
];

function Word({
  children,
  progress,
  range,
  accent,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.13, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={accent ? "font-serif italic normal-case text-blood" : undefined}
    >
      {children}{" "}
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLHeadingElement>(null);
  // The statement lights up word by word as it crosses the viewport.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.5"],
  });
  const words = STATEMENT.split(" ");

  return (
    <section id="vision" className="relative bg-ink py-20 md:py-44">
      <div className="shell">
        <Eyebrow className="mb-10 text-ash md:mb-14">The vision</Eyebrow>

        <h2
          ref={ref}
          className="max-w-[22ch] font-display text-[clamp(2.6rem,7.4vw,7.5rem)] text-bone"
        >
          {words.map((word, i) => {
            const start = i / words.length;
            return (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[start, Math.min(1, start + 1.6 / words.length)]}
                accent={ACCENT.has(word.toLowerCase())}
              >
                {word}
              </Word>
            );
          })}
        </h2>

        <div className="mt-20 grid gap-12 md:mt-32 md:grid-cols-3 md:gap-8">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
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
                <h3 className="font-display text-4xl text-bone md:text-[clamp(1.5rem,3.3vw,3rem)]">
                  {pillar.title}
                </h3>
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
