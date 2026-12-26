import type { ReactNode } from "react";
import { DisplayHeading } from "./display-heading";
import { Section } from "./section";

type StatusScreenProps = {
  code: string;
  title: string;
  message: string;
  children: ReactNode;
};

/** Shared layout for 401, 403, 404 and 500 screens. */
export function StatusScreen({ code, title, message, children }: StatusScreenProps) {
  return (
    <Section tone="ink" className="flex min-h-[80svh] flex-col justify-end px-gutter pt-32 pb-gutter">
      <p className="text-hero font-semibold text-signal tracking-[-0.05em]">{code}</p>
      <div className="mt-10 grid gap-8 tablet:grid-cols-2">
        <DisplayHeading as="h1">{title}</DisplayHeading>
        <div className="max-w-md self-end">
          <p className="text-title">{message}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">{children}</div>
        </div>
      </div>
    </Section>
  );
}
