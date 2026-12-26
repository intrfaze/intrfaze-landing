import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  signal: "bg-signal text-ink [--split-line-opacity:.2] tablet:[--split-line-opacity:.05]",
  paper: "bg-paper text-ink",
  ink: "bg-ink text-white",
  night: "bg-night text-white [--split-line-opacity:.14]",
  mist: "bg-paper text-ink tablet:bg-mist tablet:[--split-notch-color:var(--color-paper)]",
} as const;

type SectionProps = {
  tone: keyof typeof tones;
  /** Draw the page's vertical centre rule. */
  line?: boolean;
  /** Step the right half up over the previous section. */
  notch?: "always" | "tablet";
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

export function Section({ tone, line = true, notch, id, labelledBy, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative isolate",
        tones[tone],
        line && "split-line",
        notch && "split-notch",
        notch === "tablet" && "max-tablet:before:hidden",
        className,
      )}
    >
      {children}
    </section>
  );
}
