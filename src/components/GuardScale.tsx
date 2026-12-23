"use client";

import { motion, useScroll, useSpring } from "motion/react";

// Clipper guard sizes, shortest to longest: the page's scroll progress is
// shown as a marker travelling down the scale.
const GUARDS = ["0", "1", "2", "3", "4", "5", "6", "7", "8"];

export default function GuardScale() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-5 top-1/2 z-40 hidden h-64 -translate-y-1/2 mix-blend-difference xl:block"
    >
      <div className="relative h-full w-px bg-bone/25">
        <motion.div
          style={{ scaleY: progress }}
          className="absolute inset-0 origin-top bg-bone"
        />
      </div>
      <ul className="absolute inset-y-0 left-0 flex flex-col justify-between">
        {GUARDS.map((guard) => (
          <li key={guard} className="flex items-center gap-2">
            <span className="h-px w-2 bg-bone/60" />
            <span className="font-mono text-[0.6rem] leading-none text-bone/60">#{guard}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
