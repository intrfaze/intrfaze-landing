import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  signal: "bg-signal text-ink hover:bg-mint",
  ink: "bg-ink text-white hover:bg-signal hover:text-ink",
  outline: "border border-dark-border text-white hover:border-white",
} as const;

type ButtonLinkProps = {
  href: Route;
  variant: keyof typeof variants;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ href, variant, className, children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-7.5 items-center justify-center px-2.5 text-label whitespace-nowrap uppercase transition-colors duration-200",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
