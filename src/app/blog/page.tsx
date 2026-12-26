import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { Section } from "@/components/ui/section";
import { posts } from "@/content/posts";
import { PostCard } from "@/features/blog/post-card";
import { ContactSection } from "@/features/contact/contact-section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: "Notes on conversion, behavioral design and building websites that work.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageIntro label="Blog" title="News and updates." />
      <Section tone="paper" className="px-gutter py-15 tablet:py-20">
        <h2 className="sr-only">All articles</h2>
        <ul className="grid items-start gap-x-1 gap-y-10 tablet:grid-cols-2 desktop:grid-cols-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      </Section>
      <ContactSection />
    </>
  );
}
