"use client";

import Image from "next/image";
import { useState } from "react";
import { DisplayHeading } from "@/components/ui/display-heading";
import { Emphasis } from "@/components/ui/emphasis";
import { Chevron, QuoteMark } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { testimonials } from "@/content/testimonials";
import { cn } from "@/lib/cn";
import { sectionIds } from "@/lib/routes";

const arrow = "grid size-7.5 place-items-center rounded-full transition-colors tablet:size-7";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const story = testimonials[index];
  const step = (by: number) =>
    setIndex((current) => (current + by + testimonials.length) % testimonials.length);

  return (
    <Section
      id={sectionIds.stories}
      tone="mist"
      notch="tablet"
      labelledBy="stories-title"
      className="px-gutter pt-5 pb-10 tablet:grid tablet:grid-cols-2 tablet:pt-7.5 tablet:pb-[130px]"
    >
      <p className="text-label text-on-light-muted uppercase tablet:absolute tablet:top-0 tablet:right-gutter">
        Client stories
      </p>
      <DisplayHeading id="stories-title" className="max-tablet:mt-[13px] tablet:text-right">
        What our
        <br />
        clients say.
      </DisplayHeading>
      <div className="mt-[29px] flex items-center justify-between tablet:col-start-2 tablet:row-start-2 tablet:mt-7.5 tablet:mb-7.5">
        <p className="max-w-[230px] text-label text-on-light-muted uppercase">
          <Emphasis
            text="We let the **results speak**. But sometimes the people behind them have **something to add**."
            strong="text-ink"
          />
        </p>
        <div className="flex gap-1.5 pt-3">
          <button
            type="button"
            aria-label="Previous story"
            onClick={() => step(-1)}
            className={cn(arrow, "border border-light-line hover:border-ink")}
          >
            <Chevron className="rotate-90" />
          </button>
          <button
            type="button"
            aria-label="Next story"
            onClick={() => step(1)}
            className={cn(arrow, "bg-ink text-white hover:bg-signal hover:text-ink")}
          >
            <Chevron className="-rotate-90" />
          </button>
        </div>
      </div>
      <figure
        aria-live="polite"
        className="max-tablet:mt-6 tablet:col-span-2 tablet:row-start-3 tablet:grid tablet:grid-cols-2"
      >
        <div className="self-end tablet:pr-[42px] tablet:text-right">
          <QuoteMark className="h-12 w-auto text-light-line tablet:ml-auto tablet:h-[71px] tablet:text-quote-mark" />
          <blockquote className="mt-4.5 max-w-[345px] text-lead tablet:mt-[61px] tablet:ml-auto tablet:max-w-[556px]">
            <p>&quot;{story.quote}&quot;</p>
          </blockquote>
          <figcaption className="mt-[15px] text-body tablet:mt-5 tablet:text-card">
            {story.name}
            <span className="mt-1 block text-label text-on-light-muted">{story.role}</span>
          </figcaption>
        </div>
        <div className="relative isolate aspect-square overflow-hidden max-tablet:mt-5">
          <Image
            src={story.image.src}
            alt=""
            fill
            sizes="(width < 810px) 100vw, 48vw"
            className="-z-10 scale-110 object-cover object-top blur-[14px] brightness-[.9]"
          />
          <div className="absolute inset-[10.2%] tablet:inset-[5.4%]">
            <Image
              src={story.image.src}
              alt={story.image.alt}
              fill
              sizes="(width < 810px) 80vw, 43vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </figure>
    </Section>
  );
}
