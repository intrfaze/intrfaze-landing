import type { ReactNode } from "react";
import { ScrollLetters } from "@/components/motion/scroll-letters";
import { cn } from "@/lib/cn";

type DisplayHeadingProps = {
  id?: string;
  as?: "h1" | "h2";
  className?: string;
  /** Which end the letters ripple in from. */
  from?: "start" | "end";
  children: ReactNode;
};

export function DisplayHeading({ id, as: Tag = "h2", className, from, children }: DisplayHeadingProps) {
  return (
    <Tag id={id} className={cn("text-display font-semibold uppercase", className)}>
      {Tag === "h2" ? <ScrollLetters from={from}>{children}</ScrollLetters> : children}
    </Tag>
  );
}
