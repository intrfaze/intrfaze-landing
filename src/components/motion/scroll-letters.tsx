"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { type ReactNode, useEffect, useRef } from "react";

/**
 * Letter-by-letter blur-in, played once as the text scrolls into view. Each
 * letter starts soft, transparent and a little low, then sharpens into place
 * in a quick ripple: the calm focus-pull of premium product sites, not a show.
 *
 * The server renders plain text, so the heading reads and indexes normally.
 * SplitText labels the parent for screen readers and hides the letter spans.
 * With reduced motion nothing is split and the text stays still.
 */
export function ScrollLetters({ from = "start", children }: { from?: "start" | "end"; children: ReactNode }) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const split = SplitText.create(el, {
        type: "words, chars",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.chars, {
            opacity: 0,
            filter: "blur(14px)",
            yPercent: 28,
            ease: "power3.out",
            duration: 1.1,
            stagger: { each: 0.035, from },
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          });
        },
      });

      return () => split.revert();
    });

    return () => media.revert();
  }, [from]);

  return (
    <span ref={root} className="block">
      {children}
    </span>
  );
}
