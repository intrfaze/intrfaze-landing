"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

/**
 * Runs a GSAP animation on an element, only when motion is welcome, and undoes
 * it when the element goes away or its page is hidden.
 */
export function useMotion<T extends HTMLElement>(animate: (element: T) => void | (() => void)) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => animate(element));
    return () => media.revert();
  }, [animate]);

  return ref;
}
