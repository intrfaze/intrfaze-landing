import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type DisplayHeadingProps = {
  id?: string;
  as?: "h1" | "h2";
  className?: string;
  children: ReactNode;
};

export function DisplayHeading({ id, as: Tag = "h2", className, children }: DisplayHeadingProps) {
  return (
    <Tag id={id} className={cn("text-display font-semibold uppercase", className)}>
      {children}
    </Tag>
  );
}
