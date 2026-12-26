import { ButtonLink } from "@/components/ui/button-link";
import { DisplayHeading } from "@/components/ui/display-heading";
import { Section } from "@/components/ui/section";
import { posts } from "@/content/posts";
import { PostCard } from "@/features/blog/post-card";
import { routes } from "@/lib/routes";

// Image shapes step down and up across the row in the reference.
const shapes = [
  "aspect-[390/502] tablet:aspect-[357/473]",
  "",
  "aspect-[390/590] tablet:aspect-[357/531]",
  "aspect-[390/346] tablet:aspect-[357/308]",
];

export function News() {
  return (
    <Section tone="paper" labelledBy="news-title" className="px-gutter pt-10 pb-5 tablet:pt-30 tablet:pb-[90px]">
      <div className="flex flex-col-reverse items-start gap-5 tablet:grid tablet:h-[200px] tablet:grid-cols-2 tablet:gap-0">
        <ButtonLink href={routes.blog} variant="ink" className="justify-self-start">
          See more
        </ButtonLink>
        <DisplayHeading id="news-title">
          News and
          <br />
          updates.
        </DisplayHeading>
      </div>
      <ul className="mt-5 grid items-start gap-x-1 gap-y-5 tablet:mt-0 tablet:grid-cols-2 tablet:gap-y-10 desktop:grid-cols-4">
        {posts.map((post, index) => (
          <li key={post.slug}>
            <PostCard post={post} shape={shapes[index]} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
