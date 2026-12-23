"use client";

import { useRef, type PointerEvent } from "react";
import Reveal from "@/components/Reveal";
import SignupForm from "@/components/SignupForm";
import { site } from "@/lib/site";

const STAMPS = 10;
const FILLED = 6;

export default function Rewards() {
  const cardRef = useRef<HTMLDivElement>(null);

  // Tilt the card toward the pointer. Values go straight to CSS variables so
  // React does not re-render on every move.
  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 22}deg`);
    el.style.setProperty("--rx", `${-y * 18}deg`);
    el.style.setProperty("--sx", `${50 + x * 90}%`);
  }
  function onLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "-10deg");
    el.style.setProperty("--rx", "6deg");
    el.style.setProperty("--sx", "30%");
  }

  return (
    <section id="rewards" className="relative overflow-hidden bg-blood py-20 text-ink md:py-40">
      <div
        aria-hidden="true"
        className="halftone absolute inset-y-0 right-0 w-2/3 text-ink/25 [mask-image:linear-gradient(to_left,black,transparent)]"
      />

      <div className="shell relative grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-3 text-ink/80">
              <span aria-hidden="true" className="h-px w-8 bg-ink" />
              BLNDZ Rewards
            </p>
            <h2 className="font-display text-[clamp(3rem,8vw,7.5rem)]">
              Loyalty looks <br />
              <span className="font-serif italic normal-case text-bone">good on you.</span>
            </h2>
            <p className="mt-8 max-w-[42ch] text-lg leading-relaxed text-ink/85">
              A member account that keeps score for you. Every completed
              appointment moves you closer to something.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 grid gap-x-10 gap-y-8 border-t border-ink/25 pt-10 sm:grid-cols-2">
              {site.rewards.map((perk) => (
                <div key={perk.title}>
                  <dt className="font-display text-3xl">{perk.title}</dt>
                  <dd className="mt-2 text-[0.95rem] leading-snug text-ink/80">{perk.note}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12">
              <p className="eyebrow mb-4 text-ink/80">Launching soon — get in first</p>
              <SignupForm list="rewards" cta="Join" tone="red" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className="mx-auto w-full max-w-[30rem] py-6 [perspective:1200px]"
          >
            <div
              ref={cardRef}
              className="relative aspect-[1.586] overflow-hidden bg-ink p-6 text-bone shadow-[0_50px_80px_-30px_rgb(0_0_0/0.75)] transition-transform duration-300 ease-out [transform:rotateX(var(--rx))_rotateY(var(--ry))] md:p-8"
              style={
                {
                  "--rx": "6deg",
                  "--ry": "-10deg",
                  "--sx": "30%",
                } as React.CSSProperties
              }
            >
              {/* Moving sheen. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,transparent_20%,rgb(243_241_236/0.14)_var(--sx),transparent_calc(var(--sx)+22%))]"
              />
              <div
                aria-hidden="true"
                className="halftone absolute inset-0 text-blood/50 [mask-image:linear-gradient(to_top_left,black,transparent_55%)]"
              />

              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-start justify-between">
                  <span className="font-display text-4xl md:text-5xl">
                    {site.name}
                    <sup className="ml-0.5 font-sans text-[0.35em] font-medium" style={{ fontStretch: "100%" }}>
                      ®
                    </sup>
                  </span>
                  <span className="eyebrow text-blood">Member</span>
                </div>

                <div>
                  <ul aria-label={`${FILLED} of ${STAMPS} visits`} className="mb-5 flex gap-1.5 md:gap-2">
                    {Array.from({ length: STAMPS }, (_, i) => (
                      <li
                        key={i}
                        className={`aspect-square flex-1 rounded-full border ${
                          i < FILLED ? "border-blood bg-blood" : "border-bone/30"
                        }`}
                      />
                    ))}
                  </ul>
                  <div className="eyebrow flex justify-between text-fog">
                    <span>Your name here</span>
                    <span>{site.city}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
