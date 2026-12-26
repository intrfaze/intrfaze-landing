import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import type { Post } from "@/content/posts";
import { formatDate } from "@/lib/dates";
import { routes } from "@/lib/routes";

function Caption({ post, className }: { post: Post; className: string }) {
  return (
    <>
      <h3 className={`text-card ${className}`}>
        <Link
          href={routes.post(post.slug)}
          className="after:absolute after:inset-0 group-hover:underline"
        >
          {post.title}
        </Link>
      </h3>
      <time dateTime={post.date} className="mt-1.5 block text-label text-on-light-muted uppercase">
        {formatDate(post.date)}
      </time>
    </>
  );
}

type PostCardProps = { post: Post; shape?: string };

export function PostCard({ post, shape = "aspect-[357/473]" }: PostCardProps) {
  if (!post.image) {
    return (
      <article className="group relative flex h-[340px] flex-col justify-between bg-white p-5.5 tablet:h-[392px] tablet:p-5">
        <div className="flex items-start justify-between tablet:justify-start tablet:gap-10 tablet:pt-2 tablet:pl-1">
          <Image
            src="/images/news-author.webp"
            alt=""
            width={59}
            height={55}
            className="size-12.5 rounded-full object-cover tablet:size-15"
          />
          <ArrowUpRight className="h-[22px] w-auto tablet:mt-0.5" />
        </div>
        <div>
          <Caption post={post} className="mb-2.5 max-w-[285px]" />
        </div>
      </article>
    );
  }
  return (
    <article className="group relative">
      <div className={`relative overflow-hidden ${shape}`}>
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(width < 810px) 100vw, (width < 1200px) 50vw, 24vw"
          className="object-cover transition-transform duration-500 ease-ui group-hover:scale-[1.02]"
        />
      </div>
      <div className="pt-4 tablet:px-5 tablet:pt-5">
        <Caption post={post} className="max-w-[290px] tablet:max-w-[250px]" />
      </div>
    </article>
  );
}
