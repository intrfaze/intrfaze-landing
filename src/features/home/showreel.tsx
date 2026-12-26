import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/motion/parallax";
import { DisplayHeading } from "@/components/ui/display-heading";
import { Emphasis } from "@/components/ui/emphasis";
import { ArrowDown, PlayDisc } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { routes, sectionIds } from "@/lib/routes";

export function Showreel() {
  return (
    <Section tone="paper" labelledBy="showreel-title" className="px-gutter py-5 tablet:h-[775px] tablet:py-7.5">
      <p className="text-right text-label text-on-light-muted uppercase">2019-26©</p>
      <DisplayHeading
        id="showreel-title"
        className="mt-2.5 tablet:absolute tablet:top-[42px] tablet:right-1/2 tablet:mt-0 tablet:text-right"
      >
        We
        <br />
        build
        <br />
        websites.
      </DisplayHeading>
      <div className="mt-5 tablet:absolute tablet:top-[295px] tablet:left-1/2 tablet:mt-0 tablet:w-[calc(35%-21px)]">
        <p className="max-w-[230px] text-label text-on-light-muted uppercase">
          <Emphasis
            text="Where moving forward feels **obvious, natural**, and **impossible** to **overthink**."
            strong="text-ink"
          />
        </p>
        <div className="relative mt-5 aspect-[390/247] max-tablet:overflow-hidden tablet:mt-[30px] tablet:aspect-[504/320]">
          <Parallax>
            <Image
              src="/images/showreel-athlete.webp"
              alt="Silhouette of an athlete against a pale background"
              fill
              sizes="(width < 810px) 100vw, 35vw"
              className="object-cover max-tablet:origin-[50%_68%] max-tablet:scale-[1.095]"
            />
          </Parallax>
        </div>
      </div>
      <Link
        href={routes.works}
        className="mt-5 flex w-fit items-center gap-2.5 text-label uppercase tablet:text-body tablet:absolute tablet:right-1/2 tablet:bottom-7.5 tablet:mt-0"
      >
        Showreel <PlayDisc />
      </Link>
      <a
        href={`#${sectionIds.portfolio}`}
        className="mt-1.5 ml-auto flex w-fit tablet:mt-0 items-center gap-1 text-label text-on-light-muted uppercase hover:text-ink tablet:absolute tablet:bottom-7.5 tablet:left-gutter"
      >
        <ArrowDown /> See the work
      </a>
    </Section>
  );
}
