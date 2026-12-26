import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/layout/page-intro";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { findPost, posts, type Post } from "@/content/posts";
import { site } from "@/content/site";
import { ContactSection } from "@/features/contact/contact-section";
import { formatDate } from "@/lib/dates";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) notFound();
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
  });
}

const articleSchema = (post: Post) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.excerpt,
  datePublished: post.date,
  mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  publisher: { "@type": "Organization", name: site.name, url: site.url },
});

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = findPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <PageIntro label={formatDate(post.date)} title={post.title}>
        {post.excerpt}
      </PageIntro>
      <Section tone="paper" className="px-gutter py-15 tablet:grid tablet:grid-cols-2 tablet:py-20">
        <div>
          {post.image && (
            <Image
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              sizes="(width < 810px) 100vw, 357px"
              preload
              className="w-full tablet:max-w-[357px]"
            />
          )}
        </div>
        <div className="max-w-[600px] space-y-5 text-title leading-normal max-tablet:mt-10">
          {post.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <ContactSection />
      <JsonLd data={articleSchema(post)} />
    </>
  );
}
