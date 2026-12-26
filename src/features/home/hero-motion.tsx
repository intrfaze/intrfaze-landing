"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

/**
 * Live motion for the hero, layered on the CSS intro. On scroll the scene and
 * the frame sink together, slower than the page, while the frame fades. With a
 * mouse, the frame leans a few degrees toward the pointer. GSAP only moves
 * wrappers the intro does not animate, so the two never fight over a transform.
 * Renders nothing.
 */
export function HeroMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = anchor.current?.closest<HTMLElement>("[data-hero]");
    const backdrop = hero?.querySelector<HTMLElement>("[data-hero-backdrop]");
    const layer = hero?.querySelector<HTMLElement>("[data-hero-layer]");
    const tilt = hero?.querySelector<HTMLElement>("[data-hero-tilt]");
    if (!hero || !backdrop || !layer || !tilt) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scrollTrigger = {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
        invalidateOnRefresh: true,
      };
      const sink = () => hero.offsetHeight * 0.32;
      gsap.to([backdrop, layer], { y: sink, ease: "none", scrollTrigger });
      gsap.to(layer, { opacity: 0.15, ease: "power1.in", scrollTrigger });
    });

    media.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      gsap.set(tilt, { transformPerspective: 1600 });
      const ease = { duration: 1.4, ease: "power3.out" };
      const leanY = gsap.quickTo(tilt, "rotationY", ease);
      const leanX = gsap.quickTo(tilt, "rotationX", ease);

      const move = (event: PointerEvent) => {
        const box = hero.getBoundingClientRect();
        leanY((((event.clientX - box.left) / box.width) * 2 - 1) * 3);
        leanX((((event.clientY - box.top) / box.height) * 2 - 1) * -2.5);
      };
      const rest = () => {
        leanY(0);
        leanX(0);
      };

      hero.addEventListener("pointermove", move);
      hero.addEventListener("pointerleave", rest);
      return () => {
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", rest);
      };
    });

    return () => media.revert();
  }, []);

  return <span ref={anchor} hidden />;
}
