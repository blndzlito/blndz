"use client";

import { useEffect, useRef, type ReactNode } from "react";

// How far the picture follows the mouse and lags behind the scroll, in pixels
// and as a share of the scroll distance. Small on purpose: it should read as
// depth between the wordmark and the skyline, not as the picture sliding.
const MOUSE_X = 18;
const MOUSE_Y = 8;
const SCROLL = 0.14;

/**
 * Holds the hero picture and gives it depth: it drifts a little against the
 * mouse and falls behind the page as it scrolls. The looping motion in the
 * picture itself (lights, pole, beams) is plain CSS in globals.css; this
 * only pauses it while the hero is off screen.
 */
export default function HeroScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const seen = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    seen.observe(el);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => seen.disconnect();
    }

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;

    const draw = () => {
      x += (targetX - x) * 0.06;
      y += (targetY - y) * 0.06;
      const fall = Math.min(window.scrollY, window.innerHeight) * SCROLL;
      el.style.translate = `${x.toFixed(2)}px ${(y + fall).toFixed(2)}px`;
      const settled = Math.abs(targetX - x) < 0.05 && Math.abs(targetY - y) < 0.05;
      frame = settled ? 0 : requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = (0.5 - event.clientX / window.innerWidth) * MOUSE_X;
      targetY = (0.5 - event.clientY / window.innerHeight) * MOUSE_Y;
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    wake();
    return () => {
      seen.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="hero-scene">
      {children}
    </div>
  );
}
