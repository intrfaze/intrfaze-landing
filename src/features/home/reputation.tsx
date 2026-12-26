import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/motion/count-up";
import { DisplayHeading } from "@/components/ui/display-heading";
import { ArrowUpRightSmall } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/cn";
import { routes, sectionIds } from "@/lib/routes";

type FigureCardProps = {
  label: string;
  value: string;
  link: { label: string; href: Route };
  className: string;
};

function FigureCard({ label, value, link, className }: FigureCardProps) {
  return (
    <div
      className={cn(
        "relative flex h-[220px] w-full flex-col justify-between p-5 tablet:h-[280px] tablet:w-[72%] desktop:w-[50.3%]",
        className,
      )}
    >
      <p className="max-w-[135px] text-note opacity-70">{label}</p>
      <div className="flex items-end justify-between">
        <p className="text-figure tracking-[-0.026em]">
          <CountUp>{value}</CountUp>
        </p>
        <Link
          href={link.href}
          className="flex items-center gap-1.5 text-note whitespace-nowrap after:absolute after:inset-0 hover:underline"
        >
          {link.label} <ArrowUpRightSmall />
        </Link>
      </div>
    </div>
  );
}

export function Reputation() {
  return (
    <Section
      tone="paper"
      labelledBy="reputation-title"
      className="px-gutter pt-5 pb-5 tablet:px-0 tablet:pt-7.5 tablet:pb-15"
    >
      <div className="tablet:grid tablet:h-[150px] tablet:grid-cols-2">
        <p className="text-label text-on-light-muted uppercase tablet:pl-gutter">Why us?</p>
        <DisplayHeading id="reputation-title" className="max-tablet:mt-[13px]">
          Built on reputation
        </DisplayHeading>
      </div>
      <div className="max-tablet:mt-5 max-tablet:space-y-2.5 tablet:grid tablet:grid-cols-2">
        <FigureCard
          label="Average client rating on Google & Clutch"
          value="/4.9"
          link={{ label: "Our Reviews", href: `/#${sectionIds.stories}` as Route }}
          className="bg-ink text-white tablet:ml-auto"
        />
        <FigureCard
          label="Business comes from direct referrals"
          value="/89%"
          link={{ label: "Start a Project", href: routes.contact }}
          className="bg-white text-ink tablet:col-start-2 tablet:row-start-2"
        />
        <Image
          src="/images/brand-tile.webp"
          alt=""
          width={179}
          height={178}
          className="size-[100px] tablet:row-start-3 tablet:ml-auto tablet:size-[124px]"
        />
      </div>
    </Section>
  );
}
