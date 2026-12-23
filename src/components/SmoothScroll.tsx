"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/** Inertial page scroll. Anchor links (#work etc.) glide instead of jumping. */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.11, anchors: { offset: -72 } }}>
      {children}
    </ReactLenis>
  );
}
