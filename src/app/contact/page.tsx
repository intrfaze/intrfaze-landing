import type { Metadata } from "next";
import { Suspense } from "react";
import { findPlan } from "@/content/pricing";
import { ContactSection } from "@/features/contact/contact-section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell us about your project. No pitch decks and no sales calls, just a clear next step.",
  path: "/contact",
});

/** ?plan= comes from the pricing table; unknown values are ignored. */
async function ContactWithPlan({ searchParams }: Pick<PageProps<"/contact">, "searchParams">) {
  const plan = findPlan((await searchParams).plan);
  return <ContactSection opensPage planId={plan?.id} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <Suspense fallback={<ContactSection opensPage />}>
      <ContactWithPlan searchParams={searchParams} />
    </Suspense>
  );
}
