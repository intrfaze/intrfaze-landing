import { ButtonLink } from "@/components/ui/button-link";
import { DisplayHeading } from "@/components/ui/display-heading";
import { ToggleIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { faqs } from "@/content/faq";
import { routes } from "@/lib/routes";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export function Faq() {
  return (
    <Section
      tone="paper"
      notch="always"
      labelledBy="faq-title"
      className="px-gutter py-5 max-tablet:after:hidden tablet:pt-7.5 tablet:pb-20"
    >
      <JsonLd data={faqSchema} />
      <div className="tablet:w-1/2 tablet:text-right">
        <p className="text-label text-on-light-muted uppercase">FAQ</p>
        <DisplayHeading id="faq-title" className="mt-[13.5px] text-right tablet:mt-10">
          Before we
          <br />
          get started.
        </DisplayHeading>
      </div>
      <div className="mt-2.5 tablet:mt-7 tablet:ml-[50%]">
        {faqs.map(({ question, answer }, index) => (
          <details
            key={question}
            name="faq"
            open={index === 0}
            className="group border-b border-light-line"
          >
            <summary className="flex min-h-[55px] list-none items-center justify-between text-micro tracking-[-0.02em] uppercase tablet:min-h-[60px] [&::-webkit-details-marker]:hidden">
              <h3 className="flex gap-2.5 tablet:gap-3.5">
                <span className="max-tablet:group-open:hidden">0{index + 1}</span>
                <span className="text-on-light-muted">{question}</span>
              </h3>
              <ToggleIcon size={13} />
            </summary>
            <p className="max-w-[600px] -mt-1.5 pb-[28px] text-answer tablet:-mt-2.5 tablet:pb-[29px]">{answer}</p>
          </details>
        ))}
        <ButtonLink
          href={routes.contact}
          variant="ink"
          className="mt-5 max-tablet:h-12.5 max-tablet:w-full tablet:mt-10"
        >
          Ask a question
        </ButtonLink>
      </div>
    </Section>
  );
}
