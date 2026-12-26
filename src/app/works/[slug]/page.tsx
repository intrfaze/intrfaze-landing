import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/layout/page-intro";
import { Section } from "@/components/ui/section";
import { findWork, works } from "@/content/works";
import { ContactSection } from "@/features/contact/contact-section";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = () => works.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const work = findWork((await params).slug);
  if (!work) notFound();
  return pageMetadata({
    title: work.title,
    description: work.summary,
    path: `/works/${work.slug}`,
  });
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const work = findWork((await params).slug);
  if (!work) notFound();

  return (
    <>
      <PageIntro label={`${work.disciplines.join(", ")} / ${work.year}`} title={work.title}>
        {work.summary}
      </PageIntro>
      <Section tone="paper" className="px-gutter py-15 tablet:py-20">
        <Image
          src={work.image.src}
          alt={work.image.alt}
          width={work.image.width}
          height={work.image.height}
          sizes="(width < 810px) 100vw, 64vw"
          preload
          className="mx-auto max-h-[90vh] w-auto max-w-full"
        />
        <div className="mt-12 space-y-5 text-lead tablet:ml-[50%] tablet:max-w-[600px]">
          {work.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <ContactSection />
    </>
  );
}
