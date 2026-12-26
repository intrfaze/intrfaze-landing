import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { Section } from "@/components/ui/section";
import { works } from "@/content/works";
import { ContactSection } from "@/features/contact/contact-section";
import { WorkCard } from "@/features/works/work-card";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Works",
  description: "Selected design, development and branding projects by Intrfaze Lab.",
  path: "/works",
});

export default function WorksPage() {
  return (
    <>
      <PageIntro label="Portfolio" title="Selected works." />
      <Section tone="paper" className="px-gutter py-15 tablet:py-20">
        <ul className="grid gap-x-1 gap-y-12 tablet:grid-cols-2">
          {works.map((work) => (
            <li key={work.slug}>
              <WorkCard work={work} />
            </li>
          ))}
        </ul>
      </Section>
      <ContactSection />
    </>
  );
}
