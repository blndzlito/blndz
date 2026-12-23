"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Eyebrow } from "@/components/ui";
import { getDictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/** The brand film. Shows the poster frame until someone presses play. */
export default function Film({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).film;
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
    <section id="film" className="bg-ink pb-20 md:pb-44">
      <div className="shell">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <Eyebrow className="mb-6 text-ash">{t.eyebrow}</Eyebrow>
            <h2 className="font-display text-[clamp(2.75rem,7vw,6.5rem)] text-bone">
              {t.heading} <span className="text-blood">{t.headingAccent}</span>
            </h2>
          </div>
          <p className="max-w-[36ch] text-[0.95rem] leading-relaxed text-ash">
            {t.note}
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
              poster={site.media.filmPoster}
              controls
              autoPlay
              playsInline
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <>
              {/* Poster frame: a mood still. Swap for a real frame once the film is shot. */}
              <Image
                src={site.media.filmPoster}
                alt=""
                fill
                sizes="(min-width: 1536px) 1440px, 100vw"
                className="origin-left scale-[1.12] object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(7_7_8/0.55),transparent_28%,transparent_70%,rgb(7_7_8/0.7))]"
              />
              <div
                aria-hidden="true"
                className="halftone absolute inset-0 text-bone/10 [mask-image:linear-gradient(105deg,black,transparent_45%)]"
              />

              <div className="eyebrow absolute inset-x-5 top-5 flex justify-between text-bone/70 md:inset-x-8 md:top-8">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-blood" />
                  {t.slate}
                </span>
                <span className="hidden sm:inline">00:00:22:00</span>
              </div>
              <div className="eyebrow absolute inset-x-5 bottom-5 hidden justify-between text-bone/70 sm:flex md:inset-x-8 md:bottom-8">
                <span>{site.city}</span>
                <span>16 : 9</span>
              </div>

              <button
                type="button"
                disabled={!hasFilm}
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 flex items-center disabled:cursor-default"
              >
                {/* Sits in the dark half of the frame, clear of the subject. */}
                <span className="flex w-[46%] flex-col items-center gap-5">
                  <span className="grid size-14 place-items-center rounded-full sm:size-20 border border-bone/40 bg-ink/30 backdrop-blur-sm transition-[transform,background-color,border-color] duration-500 ease-expo group-enabled:group-hover:scale-110 group-enabled:group-hover:border-blood group-enabled:group-hover:bg-blood md:size-28">
                    <svg viewBox="0 0 24 24" className="ml-1 size-6 fill-bone md:size-8" aria-hidden="true">
                      <path d="M6 4.5v15l13-7.5z" />
                    </svg>
                  </span>
                  <span className="eyebrow text-bone">
                    {hasFilm ? t.play : t.soon}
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
