"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { BookLink, ButtonLink } from "@/components/ui";
import { locationLine, site } from "@/lib/site";

// three.js only runs in the browser, and it is the heaviest thing on the
// page, so it loads as its own chunk once the page is idle: the type, the
// copy and the booking button are on screen and usable first.
const HeroField = dynamic(() => import("./HeroField"), { ssr: false });

const LETTERS = site.name.split("");

export default function Hero() {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  const [showField, setShowField] = useState(false);
  useEffect(() => {
    const show = () => setShowField(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(show, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    // Safari has no requestIdleCallback.
    const id = setTimeout(show, 400);
    return () => clearTimeout(id);
  }, []);

  return (
    <section
      id="top"
      className="relative isolate flex h-svh min-h-[40rem] flex-col overflow-hidden bg-ink"
    >
      {/* Red horizon glow behind the wordmark. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[38%] -z-10 h-[46%] bg-[radial-gradient(60%_60%_at_50%_55%,rgb(227_17_31/0.32),transparent_70%)]"
      />

      {/* Wordmark sits behind the canvas so the tall back rows rise in front of it. */}
      <h1 className="pointer-events-none absolute inset-x-0 bottom-[63svh] md:bottom-[59.5svh] flex select-none justify-center font-display text-[min(31vw,42svh)] leading-[0.8] text-bone md:text-[min(27.5vw,42svh)]">
        <span className="sr-only">
          {site.name} — barber and grooming in {locationLine}
        </span>
        <span aria-hidden="true" className="relative flex">
          {LETTERS.map((letter, i) => (
            <span key={i} className="overflow-hidden pt-[0.06em]">
              <span
                className="block animate-rise"
                style={{ animationDelay: `${0.12 + i * 0.07}s` }}
              >
                {letter}
              </span>
            </span>
          ))}
          <span
            className="absolute -right-[0.34em] top-[0.12em] animate-fade-in font-sans text-[0.13em] font-medium text-bone/80"
            style={{ animationDelay: "0.9s", fontStretch: "100%" }}
          >
            ®
          </span>
        </span>
      </h1>

      <div
        className={`absolute inset-0 transition-opacity duration-[1400ms] ${ready ? "opacity-100" : "opacity-0"}`}
      >
        {showField && <HeroField onReady={onReady} />}
      </div>

      {/* Darken the foreground so the copy reads over the stubble. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-ink via-ink/75 to-transparent"
      />

      <div className="shell relative mt-auto pb-8 md:pb-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div
            className="animate-fade-in"
            style={{ animationDelay: "0.7s" }}
          >
            <p className="eyebrow mb-5 flex items-center gap-3 text-fog">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-blood" />
              {locationLine}
              <span className="hidden sm:inline"> · Barber · Grooming · Lifestyle</span>
            </p>
            <p className="max-w-[18ch] font-serif text-[clamp(2rem,4.6vw,4.25rem)] leading-[0.98] text-bone">
              More than a haircut.{" "}
              <em className="text-blood">It&rsquo;s an experience.</em>
            </p>
          </div>

          <div
            className="flex animate-fade-in flex-col gap-4 md:items-end"
            style={{ animationDelay: "0.95s" }}
          >
            <p className="eyebrow hidden text-ash md:block">
              Move your cursor — run the clippers
            </p>
            <div className="flex flex-wrap gap-3">
              <BookLink />
              <ButtonLink href="#try-on">Try a look</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
