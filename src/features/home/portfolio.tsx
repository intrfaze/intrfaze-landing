import Image from "next/image";
import Link from "next/link";
import { SlideZoom } from "@/components/motion/slide-zoom";
import { works, type Work } from "@/content/works";
import { cn } from "@/lib/cn";
import { routes, sectionIds } from "@/lib/routes";

function Backdrop({ image, backdrop }: Pick<Work, "image" | "backdrop">) {
  const { blurred, mobileSrc } = backdrop;
  const imageClass = cn("object-cover brightness-[.6]", blurred && "blur-[10px]");
  return (
    // A blurred photo overhangs the slide, so its soft rim never reaches the wipe edge.
    <div aria-hidden="true" className={cn("absolute", blurred ? "-inset-5" : "inset-0")}>
      <Image
        src={image.src}
        alt=""
        fill
        sizes={blurred ? "50vw" : "100vw"}
        className={cn(imageClass, mobileSrc && "max-tablet:hidden")}
      />
      {mobileSrc && (
        <Image src={mobileSrc} alt="" fill sizes="100vw" className={cn(imageClass, "tablet:hidden")} />
      )}
    </div>
  );
}

function ScrollingTitle({ title }: { title: string }) {
  const line = `${title} `.repeat(8);
  return (
    <p
      aria-hidden="true"
      className="absolute top-1/2 left-0 w-max -translate-y-1/2 text-marquee font-semibold tracking-[-0.03em] whitespace-pre uppercase"
    >
      <span className="flex animate-marquee [animation-duration:80s]">
        <span>{line}</span>
        <span>{line}</span>
      </span>
    </p>
  );
}

function Card({ work, titleId }: { work: Work; titleId: string }) {
  return (
    <div className="relative mx-gutter tablet:mx-auto tablet:w-[min(63.9%,960px)] tablet:-translate-y-[25px]">
      {/* Keeps the reference's shape, but never grows past the pinned viewport. */}
      <div className="relative h-[min(60.5vw-24px,100svh-143px)] overflow-hidden tablet:h-[min(38.7vw,580px,100svh-143px)]">
        {/* Lazy loading never starts while the slide clips its card, so the
            photo would appear mid-wipe. Load it early, behind everything else. */}
        <SlideZoom>
          <Image
            src={work.image.src}
            alt={work.image.alt}
            fill
            loading="eager"
            fetchPriority="low"
            sizes="(width < 810px) 120vw, 1020px"
            className="object-cover transition-transform duration-700 ease-ui group-hover:scale-[1.03]"
          />
        </SlideZoom>
      </div>
      <div className="absolute top-full grid w-full grid-cols-2 pt-3 text-label uppercase tablet:pt-[18px]">
        <h3 id={titleId}>{work.title}</h3>
        <p className="flex justify-between">
          <span>
            {work.disciplines.map((discipline) => (
              <span key={discipline} className="block leading-[17px]">
                {discipline}
              </span>
            ))}
          </span>
          <span className="text-white/75">{work.year}</span>
        </p>
      </div>
    </div>
  );
}

/**
 * The slide is a window that scrolls past content standing still behind it.
 * Its pinned layer reaches one viewport beyond both edges, so the sticky child
 * is already in place when the slide's edge enters and stays until it leaves.
 * Only the backdrop and the clipping edge move, which makes each project wipe
 * over the previous one. CSS does the wipe itself; script only settles the photo
 * into its card.
 */
function Slide({ work, index }: { work: Work; index: number }) {
  const titleId = `work-${work.slug}`;
  return (
    <article className="group relative isolate h-[800px] overflow-clip text-white tablet:h-svh">
      <div className="absolute inset-0 -z-10">
        <Backdrop image={work.image} backdrop={work.backdrop} />
        <div className="absolute inset-x-0 -inset-y-[100lvh]">
          <div className="split-line sticky top-0 flex h-svh flex-col justify-center [--split-line-opacity:.2] max-tablet:after:hidden">
            <p
              aria-hidden="true"
              className="absolute inset-x-gutter top-5 flex justify-between text-label uppercase tablet:top-7.5"
            >
              <span>({String(index + 1).padStart(2, "0")})</span>
              <span>Portfolio</span>
            </p>
            <ScrollingTitle title={work.title} />
            <Card work={work} titleId={titleId} />
          </div>
        </div>
        <div aria-hidden="true" className="film-grain" />
      </div>
      {/* Scrolls with the slide, so keyboard focus brings the project into view. */}
      <Link
        href={routes.work(work.slug)}
        aria-labelledby={titleId}
        className="absolute inset-0 focus-visible:-outline-offset-8"
      />
    </article>
  );
}

/** Every project in content/works.ts becomes a slide, numbered by position. */
export function Portfolio() {
  return (
    <section id={sectionIds.portfolio} aria-labelledby="portfolio-title" className="bg-ink">
      <h2 id="portfolio-title" className="sr-only">
        Portfolio
      </h2>
      {works.map((work, index) => (
        <Slide key={work.slug} work={work} index={index} />
      ))}
    </section>
  );
}
