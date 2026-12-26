import type { Metadata } from "next";
import { LegalPage, type LegalClause } from "@/components/layout/legal-page";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What Intrfaze Lab collects through this site, why, and how to have it removed.",
  path: "/privacy-policy",
});

const clauses: LegalClause[] = [
  {
    heading: "What we collect",
    text: "The contact form collects your name, email address, the kind of project you need and, if you chose one, a pricing plan.",
  },
  { heading: "Why we collect it", text: "We use these details only to answer your enquiry." },
  { heading: "Cookies", text: "This site does not set tracking or advertising cookies." },
  { heading: "Your choices", text: `To see, correct or delete your details, email ${site.email}.` },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy." clauses={clauses} />;
}
