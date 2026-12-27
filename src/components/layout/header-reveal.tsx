"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/** Pixels of travel in one direction before the header changes state. */
const THRESHOLD = 8;

/**
 * Fixed header that gets out of the way: it slides up while you scroll down and
 * comes back the moment you scroll up. Near the top of the page it always
 * shows. Lenis drives the window's native scroll, so plain scroll events see
 * its eased position. Keyboard focus inside the header brings it back too.
 */
export function HeaderReveal({ className, children }: { className?: string; children: ReactNode }) {
  const header = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  // A new page starts at the top with the header in view.
  const [shownFor, setShownFor] = useState(pathname);
  if (shownFor !== pathname) {
    setShownFor(pathname);
    setHidden(false);
  }

  useEffect(() => {
    let last = window.scrollY;
    let anchor = last;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      const height = header.current?.offsetHeight ?? 0;

      if (y <= height) {
        setHidden(false);
        anchor = y;
      } else {
        // Reset the anchor on each change of direction, then wait for a
        // deliberate run of scroll in the new one.
        if (Math.sign(y - last) !== Math.sign(last - anchor)) anchor = last;
        if (y - anchor > THRESHOLD) setHidden(true);
        else if (anchor - y > THRESHOLD) setHidden(false);
      }
      last = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      ref={header}
      data-hidden={hidden || undefined}
      onFocus={() => setHidden(false)}
      className={cn(
        "fixed inset-x-0 top-0 z-20 transition-transform duration-500 ease-ui will-change-transform",
        // Clears the panel's drop shadow as well as its height.
        "data-hidden:-translate-y-[calc(100%+2rem)]",
        className,
      )}
    >
      {children}
    </header>
  );
}
