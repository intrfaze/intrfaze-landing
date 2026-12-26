import Image from "next/image";
import { Logo } from "@/components/layout/logo";
import { DisplayHeading } from "@/components/ui/display-heading";
import { Emphasis } from "@/components/ui/emphasis";
import { LogoMark } from "@/components/ui/icons";
import { Avatar } from "@/components/ui/person";
import { Section } from "@/components/ui/section";
import type { PlanId } from "@/content/pricing";
import { people, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ContactForm } from "./contact-form";

function DirectorCard() {
  return (
    <figure className="relative tablet:w-[calc(50%+16px)] tablet:min-w-[300px]">
      <div className="relative aspect-[390/260] overflow-hidden tablet:aspect-[376/250]">
        <Image
          src="/images/studio-interior.webp"
          alt="Lounge chair and side table in the studio"
          fill
          sizes="(width < 810px) 100vw, 26vw"
          className="object-cover"
        />
        <p className="absolute right-[18px] bottom-[18px] hidden items-center gap-3 text-body tablet:flex">
          {people.anna.name} <Avatar src={people.anna.image} size={40} />
        </p>
      </div>
      <LogoMark className="absolute -top-[46px] left-[56%] hidden h-[92px] w-auto tablet:block" />
      <figcaption className="bg-white p-3.5 text-right text-body text-ink tablet:bg-mist tablet:px-[19px] tablet:pt-[18px] tablet:pb-[23px] tablet:text-[0.9375rem]">
        <span className="ml-auto block max-w-[252px] tablet:max-w-[284px]">
          I&apos;ll personally review your brief and get back to you within two hours.
        </span>
        <span className="mt-2.5 block text-micro text-on-light-muted uppercase">Creative Director</span>
      </figcaption>
    </figure>
  );
}

function ContactDetails() {
  return (
    <div className="mt-5.5 tablet:mt-18">
      <p className="text-micro text-on-dark-muted uppercase">Contact</p>
      <a href={site.phone.href} className="mt-[7px] block w-fit text-phone hover:underline tablet:mt-5">
        {site.phone.label}
      </a>
      <a href={`mailto:${site.email}`} className="mt-1.5 block w-fit text-card hover:underline">
        {site.email}
      </a>
      <p className="mt-4 max-w-[230px] text-label text-on-dark-muted uppercase tablet:mt-5">
        We usually respond to all digital enquiries within 2 business hours.
      </p>
      <div className="mt-5 tablet:mt-18">
        <Logo />
      </div>
    </div>
  );
}

type ContactSectionProps = {
  planId?: PlanId;
  /** On /contact this section opens the page, so it owns the h1. */
  opensPage?: boolean;
};

export function ContactSection({ planId, opensPage }: ContactSectionProps) {
  return (
    <Section
      tone="night"
      labelledBy="contact-title"
      className={cn(
        "grain grid max-tablet:after:hidden gap-y-8 px-gutter pb-6 tablet:grid-cols-2 tablet:pb-[50px]",
        opensPage ? "pt-28 tablet:pt-45" : "pt-[41px] tablet:pt-[110px]",
      )}
    >
      <div className="tablet:order-last">
        <DisplayHeading id="contact-title" as={opensPage ? "h1" : "h2"}>
          Start a
          <br />
          project.
        </DisplayHeading>
        <p className="mt-[15px] max-w-[305px] text-label text-on-dark-muted uppercase tablet:mt-7.5">
          <Emphasis
            text="Whether you have a full brief or just an idea, we're here to help shape it. No pitch decks, no sales calls — **just a clear next step.**"
            strong="text-white"
          />
        </p>
        <div className="mt-2.5 tablet:mt-12.5">
          <ContactForm planId={planId} />
        </div>
      </div>
      <div>
        <DirectorCard />
        <ContactDetails />
      </div>
    </Section>
  );
}
