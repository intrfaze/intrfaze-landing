import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { Section } from "@/components/ui/section";
import { ContactSection } from "@/features/contact/contact-section";
import { Philosophy } from "@/features/home/philosophy";
import { Results } from "@/features/home/results";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "A London studio that aligns strategy, design and engineering around how people decide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro label="About us" title="Strategy before pixels.">
        We align strategy, design, and engineering into a single high-performance loop, so the site
        you launch does the job it was built for.
      </PageIntro>
      <Results />
      <Section tone="night" className="grain pb-15 tablet:pb-25">
        <Philosophy />
      </Section>
      <ContactSection />
    </>
  );
}
