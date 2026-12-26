import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/content/works";
import { routes } from "@/lib/routes";

export function WorkCard({ work }: { work: Work }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[958/580] overflow-hidden">
        <Image
          src={work.image.src}
          alt={work.image.alt}
          fill
          sizes="(width < 810px) 100vw, 48vw"
          className="object-cover transition-transform duration-500 ease-ui group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex justify-between gap-4 pt-4 tablet:pr-4">
        <h2 className="text-title">
          <Link
            href={routes.work(work.slug)}
            className="after:absolute after:inset-0 group-hover:underline"
          >
            {work.title}
          </Link>
        </h2>
        <p className="text-label text-on-light-muted uppercase">{work.year}</p>
      </div>
      <p className="mt-2 text-label text-on-light-muted uppercase">{work.disciplines.join(", ")}</p>
    </article>
  );
}
