"use client";

import { gsap } from "gsap";
import { useMotion } from "./use-motion";

function animate(element: HTMLSpanElement) {
  const text = element.textContent ?? "";
  const match = text.match(/\d+(\.\d+)?/);
  // A number already on screen stays put rather than jumping back to zero.
  if (!match || element.getBoundingClientRect().top < window.innerHeight) return;

  const [number] = match;
  const decimals = number.split(".")[1]?.length ?? 0;
  const counter = { value: 0 };
  const show = () => {
    element.textContent = text.replace(number, counter.value.toFixed(decimals));
  };
  show();
  gsap.to(counter, {
    value: Number(number),
    duration: 2,
    ease: "expo.out",
    onUpdate: show,
    scrollTrigger: { trigger: element, start: "top 90%", once: true },
  });
  return () => {
    element.textContent = text;
  };
}

/** Counts the number inside a figure such as "60+" or "3.2s" as it arrives. */
export function CountUp({ children }: { children: string }) {
  const ref = useMotion<HTMLSpanElement>(animate);

  return (
    <span ref={ref} className="tabular-nums">
      {children}
    </span>
  );
}
