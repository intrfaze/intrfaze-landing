"use client";

import { gsap } from "gsap";
import type { ReactNode } from "react";
import { useMotion } from "./use-motion";

function animate(frame: HTMLDivElement) {
  // The window opens as it arrives. It is never fully shut, so lazy images still load.
  gsap.fromTo(
    frame,
    { clipPath: "inset(14% 11% 14% 11%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "power2.out",
      scrollTrigger: { trigger: frame, start: "top bottom", end: "top 40%", scrub: true },
    },
  );
  // The picture lags behind its window. Scaled from the top, so heads stay in frame.
  gsap.fromTo(
    frame.firstElementChild,
    { yPercent: -12, scale: 1.18, transformOrigin: "50% 0%" },
    {
      yPercent: 0,
      ease: "none",
      scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
    },
  );
}

/** Wraps a `fill` image inside a positioned box. */
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useMotion<HTMLDivElement>(animate);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}
