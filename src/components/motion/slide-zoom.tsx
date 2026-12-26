"use client";

import { gsap } from "gsap";
import type { ReactNode } from "react";
import { useMotion } from "./use-motion";

function animate(element: HTMLDivElement) {
  // The card itself is pinned, so the slide it sits in drives the zoom.
  const slide = element.closest("article");
  gsap.fromTo(
    element,
    { scale: 1.35, rotation: 2.5 },
    {
      scale: 1,
      rotation: 0,
      ease: "power1.out",
      scrollTrigger: { trigger: slide, start: "top bottom", end: "top top", scrub: true },
    },
  );
}

/** The project photo settles into its card as its slide wipes in. */
export function SlideZoom({ children }: { children: ReactNode }) {
  const ref = useMotion<HTMLDivElement>(animate);

  return (
    <div ref={ref} className="absolute inset-0">
      {children}
    </div>
  );
}
