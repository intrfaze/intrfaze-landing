import { CountUp } from "@/components/motion/count-up";
import { DisplayHeading } from "@/components/ui/display-heading";
import { Emphasis } from "@/components/ui/emphasis";
import { Avatar, Byline } from "@/components/ui/person";
import { Section } from "@/components/ui/section";
import { people } from "@/content/site";
import { cn } from "@/lib/cn";

const stats = [
  { value: "60+", label: "Projects **shipped** with\u00a0measurable **conversion\u00a0lift**", onRight: true },
  { value: "3.2s", label: "Average time to first **meaningful action** on our sites", onRight: false },
  { value: "89%", label: "Of clients come from **direct referrals**", onRight: true },
];

function Stats() {
  return (
    <dl className="max-tablet:mt-[27px]">
      {stats.map(({ value, label, onRight }) => (
        // The dot is a pseudo-element: a <dl> group may only hold <dt> and <dd>.
        <div
          key={value}
          className={cn(
            "relative flex h-[125px] flex-col-reverse justify-end pt-3 tablet:h-[198px] tablet:pt-0",
            "before:absolute before:top-[5px] before:size-2 before:rounded-full before:bg-ink tablet:before:top-0 tablet:before:size-2.5",
            onRight ? "pl-[50%] before:left-0" : "before:right-0 tablet:before:right-[17.5%]",
          )}
        >
          <dt className="mt-3 max-w-[145px] text-label text-on-signal-muted uppercase tablet:mt-5 tablet:max-w-[180px]">
            <Emphasis text={label} strong="text-ink" />
          </dt>
          <dd className="text-stat font-semibold tracking-[-0.04em] uppercase tablet:-mt-[3px]">
            <CountUp>{value}</CountUp>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Results() {
  return (
    <Section
      tone="signal"
      notch="always"
      labelledBy="results-title"
      className="px-gutter py-5 tablet:grid tablet:min-h-[822px] tablet:grid-cols-2 tablet:pt-7.5"
    >
      <p className="text-label text-on-signal-muted uppercase tablet:absolute tablet:top-7.5 tablet:left-gutter">
        How we do it
      </p>
      <div className="tablet:order-last tablet:pt-12">
        <DisplayHeading
          id="results-title"
          className="max-w-[345px] max-tablet:mt-[13px] tablet:max-w-[620px]"
        >
          Every <br className="max-tablet:hidden" />
          result here started with <br className="max-tablet:hidden" />
          a <br className="tablet:hidden" />
          problem worth solving.
        </DisplayHeading>
        <p className="mt-8 max-w-[335px] text-label text-on-signal-muted uppercase tablet:mt-12.5">
          <Emphasis
            text="We **don't chase volume**. We take on projects where our process can make a **measurable difference**. Most clients stay for years."
            strong="text-ink"
          />
        </p>
        <div className="mt-[23px] flex gap-4 tablet:mt-7.5">
          <Avatar src={people.jennifer.image} size={54} className="max-tablet:size-12.5!" />
          <Byline name={people.jennifer.name} muted="text-on-signal-muted" />
        </div>
      </div>
      <div className="tablet:pt-[174px]">
        <Stats />
      </div>
    </Section>
  );
}
