"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, useRef } from "react";

/** Extra marquee speed per pixel of scroll in a frame, and its ceiling. */
const BOOST = 0.12;
const MAX_RATE = 7;

/**
 * The page's scroll engine. Lenis eases the wheel and runs on GSAP's ticker, so
 * scroll-linked motion lands in the same frame as the scroll. Scroll speed also
 * drives the marquees, and a hairline at the top shows how far down you are.
 * Touch keeps its native scroll, and Lenis stands down for reduced motion.
 */
export function SmoothScroll() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ anchors: true, stopInertiaOnNavigate: true });
    let rate = 1;

    const marquees = () =>
      document
        .getAnimations()
        .filter((animation) => animation instanceof CSSAnimation && animation.animationName === "marquee");

    const tick = (time: number) => {
      lenis.raf(time * 1000);

      const speed = lenis.prefersReducedMotion ? 0 : Math.abs(lenis.velocity);
      const target = Math.min(1 + speed * BOOST, MAX_RATE);
      const next = Math.abs(target - rate) < 0.01 ? target : rate + (target - rate) * 0.08;
      if (next !== rate) {
        rate = next;
        for (const animation of marquees()) animation.playbackRate = rate;
      }
      if (bar.current) bar.current.style.scale = `${lenis.progress} 1`;
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Opening a service or an answer moves everything below it.
    let pending = 0;
    const resized = new ResizeObserver(() => {
      clearTimeout(pending);
      pending = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    resized.observe(document.body);

    // Back and forward scroll the page themselves; drop any glide first.
    const halt = () => lenis.reset();
    window.addEventListener("popstate", halt);

    return () => {
      window.removeEventListener("popstate", halt);
      resized.disconnect();
      clearTimeout(pending);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[2px] origin-left scale-x-0 bg-signal shadow-[0_1px_0_var(--color-forest)]"
    />
  );
}
