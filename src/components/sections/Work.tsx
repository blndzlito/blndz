"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { Eyebrow, MaybeLink } from "@/components/ui";
import { fill, getDictionary, tr, type Dictionary, type Locale } from "@/lib/i18n";
import { site, workCategories, type WorkItem } from "@/lib/site";

const FILTERS = ["All", ...workCategories] as const;
type Filter = (typeof FILTERS)[number];

const SHAPE: Record<WorkItem["shape"], string> = {
  tall: "row-span-2",
  wide: "col-span-2",
  square: "",
};

// How wide each tile is on screen, so the browser picks the right photo size.
const SIZES: Record<WorkItem["shape"], string> = {
  tall: "(min-width: 768px) 25vw, 50vw",
  wide: "(min-width: 768px) 50vw, 100vw",
  square: "(min-width: 768px) 25vw, 50vw",
};

export default function Work({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.work;
  const [filter, setFilter] = useState<Filter>("All");
  const items = site.work.filter(
    (item) => filter === "All" || item.category === filter,
  );

  return (
    <section id="work" className="bg-ink py-20 md:py-40">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow className="mb-6 text-ash">{t.eyebrow}</Eyebrow>
              <h2 className="font-display text-[clamp(3rem,8.4vw,8rem)] text-bone">
                {t.heading}{" "}
                <span className="font-serif italic normal-case text-blood">{t.headingAccent}</span>
              </h2>
            </div>
            <MaybeLink
              href={site.social.instagram}
              soon={dict.common.linkSoon}
              className="eyebrow border-b border-bone/30 pb-2 text-fog transition-colors hover:border-blood hover:text-bone"
            >
              {t.instagram}
            </MaybeLink>
          </div>

          <div
            role="tablist"
            aria-label={t.filterLabel}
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
                  {name === "All" ? t.all : t.categories[name]}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul
          layout
          className="mt-10 grid grid-flow-dense auto-rows-[46vw] grid-cols-2 gap-2 md:auto-rows-[19rem] md:grid-cols-4 md:gap-3"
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
                <Tile item={item} locale={locale} dict={dict} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

function Tile({ item, locale, dict }: { item: WorkItem; locale: Locale; dict: Dictionary }) {
  const t = dict.work;
  const title = tr(item.title, locale);

  return (
    <figure className="absolute inset-0">
      {item.src ? (
        <>
          <Image
            src={item.src}
            alt={fill(item.sample ? t.sampleAlt : t.photoAlt, { title })}
            fill
            sizes={SIZES[item.shape]}
            className="work-photo object-cover transition-[filter,transform] duration-700 ease-expo group-hover:scale-105"
          />
          {item.sample && (
            <span className="eyebrow absolute left-2 top-2 border border-bone/25 bg-ink/60 px-1.5 py-1 text-bone/80 md:left-4 md:top-4 md:px-2 md:py-1.5">
              {dict.common.sample}
            </span>
          )}
        </>
      ) : (
        // Placeholder tile until a real photo is added in src/lib/site.ts.
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(155deg,#2a2a2f,#0e0e10_70%)]" />
          <div className="halftone absolute inset-0 text-bone/25 transition-colors duration-700 [mask-image:linear-gradient(to_top,black,transparent_75%)] group-hover:text-blood/70" />
          <span className="absolute -right-2 -top-4 font-display text-[9rem] leading-none text-transparent [-webkit-text-stroke:1px_rgb(243_241_236/0.18)] md:text-[12rem]">
            {item.id}
          </span>
          <span className="eyebrow absolute left-4 top-4 border border-bone/25 px-2 py-1.5 text-bone/60">
            {t.photoSlot}
          </span>
        </div>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 flex flex-col-reverse gap-1.5 bg-gradient-to-t from-ink/85 to-transparent p-3 pt-14 md:flex-row md:items-end md:justify-between md:gap-3 md:p-4 md:pt-16">
        <span className="font-display text-xl text-bone md:text-3xl">{title}</span>
        <span className="eyebrow shrink-0 text-blood md:pb-1">{t.categories[item.category]}</span>
      </figcaption>
    </figure>
  );
}
