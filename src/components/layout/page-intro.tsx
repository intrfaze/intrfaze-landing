import type { ReactNode } from "react";
import { DisplayHeading } from "@/components/ui/display-heading";
import { Section } from "@/components/ui/section";

/** Dark opening block for every inner page; leaves room for the site header. */
export function PageIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <Section tone="night" className="grain px-gutter pt-32 pb-15 tablet:pt-45">
      <div className="grid gap-6 tablet:grid-cols-2">
        <p className="text-label text-on-dark-muted uppercase">{label}</p>
        <div>
          <DisplayHeading as="h1" className="text-balance">
            {title}
          </DisplayHeading>
          {children && <div className="mt-6 max-w-xl text-title text-on-dark-muted">{children}</div>}
        </div>
      </div>
    </Section>
  );
}
