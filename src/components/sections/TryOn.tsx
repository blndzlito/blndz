"use client";

import { useEffect, useRef, useState, type ChangeEvent, type PointerEvent } from "react";
import Reveal from "@/components/Reveal";
import SignupForm from "@/components/SignupForm";
import { BookLink, Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

/**
 * AI virtual try-on. The interface is real: upload, pick a cut, drag the
 * before/after divider. The generation step is not wired to a model yet, so
 * the "after" side says so plainly and collects early-access signups instead.
 * The photo never leaves the browser.
 */
export default function TryOn() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [style, setStyle] = useState<string>(site.tryOnStyles[0]);
  const [split, setSplit] = useState(52);
  const [asked, setAsked] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  // Free the object URL when the photo is replaced or the section unmounts.
  useEffect(() => {
    return () => {
      if (photo) URL.revokeObjectURL(photo);
    };
  }, [photo]);

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setPhoto(URL.createObjectURL(file));
    }
  }

  function moveTo(clientX: number) {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(96, Math.max(4, pct)));
  }
  function onDown(e: PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  }
  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (dragging.current) moveTo(e.clientX);
  }
  function onUp() {
    dragging.current = false;
  }

  const portrait = photo ? (
    // eslint-disable-next-line @next/next/no-img-element -- local blob URL, nothing to optimise
    <img src={photo} alt="Your uploaded photo" className="absolute inset-0 size-full object-cover" />
  ) : (
    <Silhouette />
  );

  return (
    <section id="try-on" className="relative overflow-hidden bg-coal py-28 md:py-40">
      <div
        aria-hidden="true"
        className="halftone absolute inset-x-0 top-0 h-40 text-blood/40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="shell relative grid gap-14 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-20">
        <div className="lg:order-2">
          <Reveal>
            <div
              ref={frameRef}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              className="relative aspect-[4/5] cursor-ew-resize touch-pan-y select-none overflow-hidden bg-steel"
            >
              {/* After (full frame, underneath). */}
              <div className="absolute inset-0">
                {portrait}
                <div className="absolute inset-0 bg-ink/70 backdrop-blur-md" />
                <div className="absolute inset-0 flex flex-col items-end justify-end p-5 text-right">
                  <span className="eyebrow text-blood">After</span>
                  <span className="mt-2 font-display text-4xl text-bone">{style}</span>
                  <span className="mt-2 max-w-[20ch] text-xs leading-snug text-fog">
                    AI preview unlocks at launch.
                  </span>
                </div>
              </div>

              {/* Before (clipped to the left of the divider). */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              >
                {portrait}
                <span className="eyebrow absolute bottom-5 left-5 text-bone">Before</span>
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-y-0 w-px bg-blood"
                style={{ left: `${split}%` }}
              >
                <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-blood text-bone">
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M6 4 2.5 8 6 12M10 4l3.5 4-3.5 4" />
                  </svg>
                </span>
              </div>

              <input
                type="range"
                min={4}
                max={96}
                value={Math.round(split)}
                onChange={(e) => setSplit(Number(e.target.value))}
                aria-label="Before and after divider"
                className="sr-only"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:order-1">
          <Reveal>
            <Eyebrow className="mb-6 whitespace-nowrap text-ash">
              AI virtual try-on
              <span className="border border-blood px-2 py-1 text-blood">Early access</span>
            </Eyebrow>
            <h2 className="font-display text-[clamp(3rem,8.4vw,8rem)] text-bone">
              See it before <br />
              you <span className="font-serif italic normal-case text-blood">sit.</span>
            </h2>
            <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-fog">
              Upload a photo, choose a cut and preview your next look before you
              ever book. Find the one, then lock in the chair.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ol className="mt-12 space-y-10">
              <li>
                <p className="eyebrow mb-4 text-ash">Step 1 — Your photo</p>
                <label className="group flex cursor-pointer items-center gap-4 border border-dashed border-bone/25 p-5 transition-colors hover:border-bone focus-within:border-bone">
                  <input type="file" accept="image/*" onChange={onFile} className="sr-only" />
                  <span className="grid size-11 shrink-0 place-items-center bg-bone text-ink transition-colors group-hover:bg-blood group-hover:text-bone">
                    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M8 11V3M4.5 6 8 2.5 11.5 6M2.5 13.5h11" />
                    </svg>
                  </span>
                  <span>
                    <span className="block font-medium text-bone">
                      {photo ? "Photo added. Choose another" : "Upload a front-facing photo"}
                    </span>
                    <span className="mt-0.5 block text-sm text-ash">
                      Stays on your device. Nothing is uploaded.
                    </span>
                  </span>
                </label>
              </li>

              <li>
                <p className="eyebrow mb-4 text-ash">Step 2 — Pick a cut</p>
                <div role="radiogroup" aria-label="Haircut style" className="flex flex-wrap gap-2">
                  {site.tryOnStyles.map((name) => {
                    const active = name === style;
                    return (
                      <button
                        key={name}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setStyle(name)}
                        className={`h-10 border px-4 text-sm font-medium transition-colors ${
                          active
                            ? "border-bone bg-bone text-ink"
                            : "border-bone/20 text-fog hover:border-bone hover:text-bone"
                        }`}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              </li>

              <li>
                <p className="eyebrow mb-4 text-ash">Step 3 — Make it real</p>
                {asked ? (
                  <div>
                    <p className="mb-5 max-w-[40ch] text-fog">
                      The AI preview is in the works. Leave your email and you
                      get first access the day it goes live.
                    </p>
                    <SignupForm list="try-on" cta="Notify me" context={style} />
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setAsked(true)}
                      className="inline-flex h-12 items-center border border-bone/25 px-6 font-display text-[1.05rem] tracking-[0.04em] leading-none text-bone transition-colors hover:border-bone hover:bg-bone hover:text-ink"
                    >
                      Get early access
                    </button>
                    <BookLink>Book the {style}</BookLink>
                  </div>
                )}
              </li>
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Neutral stand-in shown until someone uploads a photo. */
function Silhouette() {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(170deg,#2a2a2f,#0e0e10)]">
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
        className="absolute inset-0 size-full"
      >
        <defs>
          <linearGradient id="bust" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8c8c95" />
            <stop offset="1" stopColor="#3a3a40" />
          </linearGradient>
        </defs>
        <path
          fill="url(#bust)"
          d="M200 92c-49 0-82 36-82 92 0 26 6 50 18 70 9 15 14 28 14 44v10c0 12-8 21-24 27l-62 24c-28 11-42 33-42 66v75h360v-75c0-33-14-55-42-66l-62-24c-16-6-24-15-24-27v-10c0-16 5-29 14-44 12-20 18-44 18-70 0-56-33-92-84-92Z"
        />
      </svg>
      <div className="halftone absolute inset-0 text-ink/40 [mask-image:linear-gradient(to_top,black,transparent_70%)]" />
    </div>
  );
}
