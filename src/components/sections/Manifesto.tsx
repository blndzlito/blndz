"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";

const STATEMENT =
  "BLNDZ is not another barbershop. It is precision you can feel, confidence you can see, and a standard you come back for. Built in South Miami. Made for whoever you are becoming.";

// Words that get the red serif treatment.
const ACCENT = new Set(["precision", "confidence", "becoming."]);

const PILLARS = [
  {
    title: "Precision",
    note: "Every blend is deliberate. Nothing leaves the chair until the detail is right.",
  },
  {
    title: "Individuality",
    note: "No templates. The cut is built around your head, your hair and your life.",
  },
  {
    title: "Transformation",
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
  const ref = useRef<HTMLParagraphElement>(null);
  // The statement lights up word by word as it crosses the viewport.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.5"],
  });
  const words = STATEMENT.split(" ");

  return (
    <section id="vision" className="relative bg-ink py-28 md:py-44">
      <div className="shell">
        <Eyebrow className="mb-10 text-ash md:mb-14">The vision</Eyebrow>

        <p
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
        </p>

        <div className="mt-20 grid gap-px bg-bone/10 md:mt-32 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08} className="bg-ink">
              <div className="h-full py-8 md:px-8 md:py-10 md:first:pl-0">
                <h3 className="font-display text-4xl text-bone md:text-5xl">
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
