"use client";

import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import type { ReactNode } from "react";
import { useMotion } from "./use-motion";

function animate(element: HTMLSpanElement) {
  gsap.registerPlugin(SplitText);
  const split = SplitText.create(element, {
    type: "words",
    // The words stay readable text, so no replacement label is needed.
    aria: "none",
    autoSplit: true,
    onSplit: (self) =>
      gsap.fromTo(
        self.words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: element, start: "top 88%", end: "bottom 55%", scrub: 0.4 },
        },
      ),
  });
  return () => split.revert();
}

/** Copy that inks in word by word, at the pace the reader scrolls. */
export function InkText({ children }: { children: ReactNode }) {
  const ref = useMotion<HTMLSpanElement>(animate);

  return (
    <span ref={ref} className="block">
      {children}
    </span>
  );
}
