import type { Metadata } from "next";
import { LegalPage, type LegalClause } from "@/components/layout/legal-page";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: "The terms that apply when you use the Intrfaze Lab website.",
  path: "/terms-of-service",
});

const clauses: LegalClause[] = [
  {
    heading: "Using this site",
    text: "You may browse this site and contact us through it. Do not attempt to disrupt it or access it in ways it was not built for.",
  },
  {
    heading: "Content",
    text: "Text, images and code on this site belong to their respective owners and may not be reused without permission.",
  },
  {
    heading: "Prices",
    text: "Prices shown are starting points. A project begins only once both sides have agreed a written proposal.",
  },
  { heading: "Questions", text: `Email ${site.email} if anything here is unclear.` },
];

export default function TermsPage() {
  return <LegalPage title="Terms of service." clauses={clauses} />;
}
