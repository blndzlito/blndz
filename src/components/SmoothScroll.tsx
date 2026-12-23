"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore, type ReactNode } from "react";

const Lenis = dynamic(() => import("lenis/react").then((mod) => mod.ReactLenis), {
  ssr: false,
});

const QUERY = "(pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Inertial page scroll for mouse and trackpad. Phones keep their own native
 * scrolling, which is already smooth, so they never download this code.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );

  return (
    <>
      {enabled && <Lenis root options={{ lerp: 0.11, anchors: { offset: -72 } }} />}
      {children}
    </>
  );
}
