import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/motion/count-up";
import { InkText } from "@/components/motion/ink-text";
import { Parallax } from "@/components/motion/parallax";
import { DisplayHeading } from "@/components/ui/display-heading";
import { Emphasis } from "@/components/ui/emphasis";
import { ArrowUpRightSmall } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { routes } from "@/lib/routes";

export function Strategy() {
  return (
    <Section tone="signal" labelledBy="strategy-title" className="px-gutter py-5 tablet:h-[870px] tablet:py-7.5">
      <div className="grid h-full grid-cols-2 gap-y-5 tablet:grid-rows-[auto_1fr_auto] tablet:gap-y-0">
        <p className="text-label uppercase max-tablet:col-span-2 tablet:col-start-2 tablet:row-start-1">2019-26©</p>
        <DisplayHeading
          id="strategy-title"
          from="end"
          className="text-right max-tablet:col-span-2 max-tablet:-mt-[19px] tablet:absolute tablet:top-7.5 tablet:right-gutter"
        >
          Strategy
          <br />
          before
          <br />
          pixels.
        </DisplayHeading>
        <p className="text-label uppercase max-tablet:mt-px tablet:col-start-1 tablet:row-start-1">Launched</p>
        <p className="text-right text-label uppercase max-tablet:mt-px tablet:col-start-1 tablet:row-start-1 tablet:pr-[84px]">
          24+ projects
        </p>

        <div className="relative aspect-[195/306] tablet:absolute tablet:bottom-7.5 tablet:left-1/2 tablet:ml-px tablet:aspect-[357/555] tablet:h-[555px] tablet:max-w-[30%]">
          <Parallax>
            <Image
              src="/images/strategy-portrait.webp"
              alt="Woman in a white roll-neck walking in sunlight"
              fill
              sizes="(width < 810px) 50vw, 357px"
              className="object-cover object-top"
            />
          </Parallax>
        </div>
        <div className="self-end text-right tablet:absolute tablet:right-gutter tablet:bottom-7.5 max-desktop:tablet:max-w-[16%]">
          <p className="text-stat font-semibold tracking-[-0.04em] desktop:text-[5rem]">
              <CountUp>12+</CountUp>
            </p>
          <p className="mt-1.5 ml-auto max-w-[150px] text-note tablet:mt-4 tablet:max-w-[220px]">
            Industries where our sites consistently outperform benchmarks
          </p>
        </div>
        <p className="col-span-2 mt-1 max-w-[340px] text-label text-on-signal-muted uppercase tablet:col-span-1 tablet:col-start-1 tablet:row-start-2 tablet:mt-[241px] tablet:max-w-[297px]">
          <InkText>
            <Emphasis
              text="People decide **if they trust your site** before they read a word on it. That's not a metaphor. Visual credibility forms almost instantly, and it's shaped by **spacing, typography, image quality**, and structure."
              strong="text-ink"
            />
          </InkText>
        </p>
        <Link
          href={routes.about}
          className="col-span-2 inline-flex w-fit max-tablet:-mt-px items-center gap-2 text-note hover:underline tablet:col-span-1 tablet:col-start-1 tablet:row-start-3"
        >
          About us <ArrowUpRightSmall className="tablet:hidden" />
        </Link>
      </div>
    </Section>
  );
}
