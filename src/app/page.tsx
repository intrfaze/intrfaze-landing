import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { site } from "@/content/site";
import { ContactSection } from "@/features/contact/contact-section";
import { ClientStrip } from "@/features/home/client-strip";
import { Faq } from "@/features/home/faq";
import { Hero } from "@/features/home/hero";
import { News } from "@/features/home/news";
import { Philosophy } from "@/features/home/philosophy";
import { Portfolio } from "@/features/home/portfolio";
import { Reputation } from "@/features/home/reputation";
import { Results } from "@/features/home/results";
import { Services } from "@/features/home/services";
import { Showreel } from "@/features/home/showreel";
import { Strategy } from "@/features/home/strategy";
import { Testimonials } from "@/features/home/testimonials";
import { Pricing } from "@/features/pricing/pricing";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({ title: site.name, description: site.description, path: "/" }),
  title: { absolute: `${site.name} — Conversion-first design & dev` },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Strategy />
      <Showreel />
      <Portfolio />
      <Reputation />
      <Services />
      <Results />
      <Faq />
      <Section tone="night" line={false} labelledBy="pricing-title" className="grain">
        <Philosophy />
        <Pricing />
      </Section>
      <Testimonials />
      <ClientStrip />
      <News />
      <ContactSection />
    </>
  );
}
