"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

/** The founder's welcome film. Shows a poster frame until `site.filmUrl` is set. */
export default function Film() {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const hasFilm = Boolean(site.filmUrl);

  // The frame opens up from letterbox to full width as it scrolls in.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.25"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);

  return (
    <section id="film" className="bg-ink pb-28 md:pb-44">
      <div className="shell">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <Eyebrow className="mb-6 text-ash">The film</Eyebrow>
            <h2 className="font-display text-[clamp(2.75rem,7vw,6.5rem)] text-bone">
              Welcome to <span className="text-blood">the next level.</span>
            </h2>
          </div>
          <p className="max-w-[36ch] text-[0.95rem] leading-relaxed text-ash">
            A message from the founder: the craft, the city and where BLNDZ goes
            from here.
          </p>
        </div>

        <motion.div
          ref={ref}
          style={{ scale }}
          className="relative aspect-video origin-top overflow-hidden bg-coal"
        >
          {playing && hasFilm ? (
            <video
              src={site.filmUrl}
              controls
              autoPlay
              playsInline
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <>
              {/* Poster frame: swap for a real still once the film is shot. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(80%_90%_at_72%_40%,rgb(227_17_31/0.42),transparent_62%),linear-gradient(120deg,#0e0e10_10%,#18181b_55%,#070708)]"
              />
              <div
                aria-hidden="true"
                className="halftone absolute inset-0 text-bone/20 [mask-image:linear-gradient(105deg,transparent_30%,black)]"
              />

              <div className="eyebrow absolute inset-x-5 top-5 flex justify-between text-bone/70 md:inset-x-8 md:top-8">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-blood" />
                  BLNDZ / Welcome film
                </span>
                <span>00:00:00:00</span>
              </div>
              <div className="eyebrow absolute inset-x-5 bottom-5 flex justify-between text-bone/70 md:inset-x-8 md:bottom-8">
                <span>{site.city}</span>
                <span>2.39 : 1</span>
              </div>

              <button
                type="button"
                disabled={!hasFilm}
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 grid place-items-center disabled:cursor-default"
              >
                <span className="flex flex-col items-center gap-5">
                  <span className="grid size-20 place-items-center rounded-full border border-bone/40 bg-ink/30 backdrop-blur-sm transition-[transform,background-color,border-color] duration-500 ease-expo group-enabled:group-hover:scale-110 group-enabled:group-hover:border-blood group-enabled:group-hover:bg-blood md:size-28">
                    <svg viewBox="0 0 24 24" className="ml-1 size-6 fill-bone md:size-8" aria-hidden="true">
                      <path d="M6 4.5v15l13-7.5z" />
                    </svg>
                  </span>
                  <span className="eyebrow text-bone">
                    {hasFilm ? "Play the film" : "Premiering soon"}
                  </span>
                </span>
              </button>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
