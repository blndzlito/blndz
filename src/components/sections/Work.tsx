"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { Eyebrow, MaybeLink } from "@/components/ui";
import { site, workCategories, type WorkItem } from "@/lib/site";

const FILTERS = ["All", ...workCategories] as const;
type Filter = (typeof FILTERS)[number];

const SHAPE: Record<WorkItem["shape"], string> = {
  tall: "row-span-2 aspect-[3/4] md:aspect-auto",
  wide: "aspect-[4/3] md:col-span-2 md:aspect-auto",
  square: "aspect-square md:aspect-auto",
};

export default function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const items = site.work.filter(
    (item) => filter === "All" || item.category === filter,
  );

  return (
    <section id="work" className="bg-ink py-28 md:py-40">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow className="mb-6 text-ash">The work</Eyebrow>
              <h2 className="font-display text-[clamp(3rem,8.4vw,8rem)] text-bone">
                Proof, <span className="font-serif italic normal-case text-blood">cut by cut.</span>
              </h2>
            </div>
            <MaybeLink
              href={site.social.instagram}
              className="eyebrow border-b border-bone/30 pb-2 text-fog transition-colors hover:border-blood hover:text-bone"
            >
              Latest on Instagram
            </MaybeLink>
          </div>

          <div
            role="tablist"
            aria-label="Filter the portfolio"
            className="mt-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]"
          >
            {FILTERS.map((name) => {
              const active = name === filter;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(name)}
                  className={`h-10 shrink-0 border px-4 text-sm font-medium transition-colors ${
                    active
                      ? "border-blood bg-blood text-bone"
                      : "border-bone/20 text-fog hover:border-bone hover:text-bone"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul
          layout
          className="mt-10 grid grid-flow-dense grid-cols-2 gap-2 md:auto-rows-[19rem] md:grid-cols-4 md:gap-3"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden bg-steel ${SHAPE[item.shape]}`}
              >
                <Tile item={item} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

function Tile({ item }: { item: WorkItem }) {
  return (
    <figure className="absolute inset-0">
      {item.src ? (
        // eslint-disable-next-line @next/next/no-img-element -- static export, images are served as-is
        <img
          src={item.src}
          alt={`${item.title} by BLNDZ`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover grayscale transition-[filter,transform] duration-700 ease-expo group-hover:scale-105 group-hover:grayscale-0"
        />
      ) : (
        // Placeholder tile until a real photo is added in src/lib/site.ts.
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(155deg,#2a2a2f,#0e0e10_70%)]" />
          <div className="halftone absolute inset-0 text-bone/25 transition-colors duration-700 [mask-image:linear-gradient(to_top,black,transparent_75%)] group-hover:text-blood/70" />
          <span className="absolute -right-2 -top-4 font-display text-[9rem] leading-none text-transparent [-webkit-text-stroke:1px_rgb(243_241_236/0.18)] md:text-[12rem]">
            {item.id}
          </span>
          <span className="eyebrow absolute left-4 top-4 border border-bone/25 px-2 py-1.5 text-bone/60">
            Photo slot
          </span>
        </div>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-16">
        <span className="font-display text-2xl text-bone md:text-3xl">{item.title}</span>
        <span className="eyebrow shrink-0 pb-1 text-blood">{item.category}</span>
      </figcaption>
    </figure>
  );
}
