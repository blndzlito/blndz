"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { Arrow, BookLink, Eyebrow } from "@/components/ui";
import { clientPhotos } from "@/lib/clients";
import { fill, getDictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

const COUNT = clientPhotos.length;

/** Real client photos in a wall that opens into a full-screen viewer. */
export default function Clients({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.clients;
  const [expanded, setExpanded] = useState(false);
  // Which photo the viewer is showing; null while it is closed.
  const [viewing, setViewing] = useState<number | null>(null);

  const viewer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const swipeFrom = useRef<number | null>(null);

  const step = useCallback((by: number) => {
    setViewing((at) => (at === null ? at : (at + by + COUNT) % COUNT));
  }, []);

  useEffect(() => {
    const dialog = viewer.current;
    if (!dialog) return;
    if (viewing !== null && !dialog.open) dialog.showModal();
    if (viewing === null && dialog.open) dialog.close();
  }, [viewing]);

  const close = () => {
    setViewing(null);
    // Put the keyboard back on the photo that was opened.
    opener.current?.focus();
  };

  const label = (n: number) =>
    fill(t.alt, { name: site.name, n: String(n + 1), count: String(COUNT) });
  const photo = viewing === null ? null : clientPhotos[viewing];

  return (
    <section id="clients" className="border-t border-bone/10 bg-ink py-20 md:py-40">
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
            <p className="max-w-[34ch] text-fog">{fill(t.note, { count: String(COUNT) })}</p>
          </div>
        </Reveal>

        {/* The wall is clipped from outside: a height limit on the columns
            themselves would push the extra photos into columns off screen. */}
        <div
          className={`relative mt-10 ${
            expanded ? "" : "max-h-[165vw] overflow-hidden md:max-h-[68rem]"
          }`}
        >
          <ul className="columns-2 gap-2 md:columns-3 md:gap-3 lg:columns-4">
            {clientPhotos.map((item, i) => (
              <li key={item.src} className="mb-2 break-inside-avoid md:mb-3">
                <button
                  type="button"
                  aria-label={fill(t.open, { n: String(i + 1), count: String(COUNT) })}
                  onClick={(event) => {
                    opener.current = event.currentTarget;
                    setViewing(i);
                  }}
                  className="group relative block w-full cursor-zoom-in overflow-hidden bg-steel"
                >
                  <Image
                    src={item.src}
                    alt={label(i)}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="h-auto w-full transition-transform duration-700 ease-expo group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="eyebrow absolute bottom-0 left-0 bg-ink/75 px-2 py-1.5 text-bone opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    {String(i + 1).padStart(2, "0")} / {COUNT}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {!expanded && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-44 items-end justify-center bg-gradient-to-t from-ink via-ink/55 to-transparent">
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="pointer-events-auto inline-flex h-12 items-center gap-3 border border-bone/30 bg-ink px-6 font-display text-lg text-bone transition-colors hover:border-blood hover:bg-blood"
              >
                {fill(t.showAll, { count: String(COUNT) })}
                <Arrow className="size-4 rotate-135" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="eyebrow text-ash">{t.source}</p>
          <BookLink>{dict.common.bookNow}</BookLink>
        </div>
      </div>

      <dialog
        ref={viewer}
        aria-label={t.viewer}
        data-lenis-prevent
        onClose={() => setViewing(null)}
        onCancel={() => opener.current?.focus()}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        onPointerDown={(event) => {
          swipeFrom.current = event.clientX;
        }}
        onPointerUp={(event) => {
          const from = swipeFrom.current;
          swipeFrom.current = null;
          if (from === null || event.pointerType === "mouse") return;
          const moved = event.clientX - from;
          if (Math.abs(moved) > 48) step(moved < 0 ? 1 : -1);
        }}
        className="fixed inset-0 m-0 size-full max-h-none max-w-none bg-ink/95 p-0 text-bone backdrop:bg-ink"
      >
        {photo && viewing !== null && (
          <div className="flex size-full flex-col">
            <div className="flex h-16 shrink-0 items-center justify-between px-4 md:px-8">
              <p className="eyebrow text-fog" aria-live="polite">
                {String(viewing + 1).padStart(2, "0")} / {COUNT}
              </p>
              <button
                type="button"
                onClick={close}
                className="eyebrow h-10 border border-bone/30 px-4 text-bone transition-colors hover:border-blood hover:bg-blood"
              >
                {t.close}
              </button>
            </div>

            {/* A click beside the photo closes the viewer, like any lightbox. */}
            <div
              className="relative min-h-0 flex-1 px-4 md:px-24"
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <Image
                key={photo.src}
                src={photo.src}
                alt={label(viewing)}
                width={photo.width}
                height={photo.height}
                sizes="100vw"
                className="pointer-events-none mx-auto h-full w-auto max-w-full animate-fade-in object-contain [animation-duration:0.35s]"
              />
              <StepButton side="left" label={t.prev} onClick={() => step(-1)} />
              <StepButton side="right" label={t.next} onClick={() => step(1)} />
            </div>
            <div className="h-6 shrink-0 md:h-10" />
          </div>
        )}
      </dialog>
    </section>
  );
}

function StepButton({
  side,
  label,
  onClick,
}: {
  side: "left" | "right";
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-bone/30 bg-ink/70 text-bone transition-colors hover:border-blood hover:bg-blood ${
        side === "left" ? "left-2 md:left-8" : "right-2 md:right-8"
      }`}
    >
      <Arrow className={`size-4 ${side === "left" ? "-rotate-135" : "rotate-45"}`} />
    </button>
  );
}
