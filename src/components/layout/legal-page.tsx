import { Section } from "@/components/ui/section";
import { PageIntro } from "./page-intro";

export type LegalClause = { heading: string; text: string };

export function LegalPage({ title, clauses }: { title: string; clauses: LegalClause[] }) {
  return (
    <>
      <PageIntro label="Legal" title={title}>
        Draft text. Have it reviewed by a lawyer before launch.
      </PageIntro>
      <Section tone="paper" className="px-gutter py-15 tablet:py-20">
        <div className="space-y-10 tablet:ml-[50%] tablet:max-w-[600px]">
          {clauses.map(({ heading, text }) => (
            <div key={heading}>
              <h2 className="text-title">{heading}</h2>
              <p className="mt-2 text-card leading-normal text-on-light-muted">{text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
