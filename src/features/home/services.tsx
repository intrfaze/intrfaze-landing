import Image from "next/image";
import { InkText } from "@/components/motion/ink-text";
import { ToggleIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { services, type Service } from "@/content/services";

function ServiceImage({ image }: { image: Service["image"] }) {
  const sizes = "(width < 810px) 50vw, 48vw";
  return (
    <div className="relative mt-[19px] aspect-[195/114] w-full tablet:mt-9 tablet:aspect-[720/420]">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className={image.mobileSrc ? "object-cover max-tablet:hidden" : "object-cover"}
      />
      {image.mobileSrc && (
        <Image src={image.mobileSrc} alt="" fill sizes={sizes} className="object-cover tablet:hidden" />
      )}
    </div>
  );
}

function ServiceItem({ service, index }: { service: Service; index: number }) {
  return (
    // A shared name makes the browser close the open item when another opens.
    <details name="services" open={index === 0} className="group relative border-t border-dark-line/70">
      <summary className="flex min-h-[58px] list-none items-center justify-between tablet:min-h-[62px] [&::-webkit-details-marker]:hidden">
        <h3 className="flex gap-2.5 text-service leading-tight tablet:gap-3.5">
          <span className="text-micro leading-[1.6] text-on-dark-faint">0{index + 1}</span>
          {service.title}
        </h3>
        <span className="text-on-dark-muted max-tablet:scale-75">
          <ToggleIcon size={18} />
        </span>
      </summary>
      <div className="ml-[50%] pb-5 tablet:pb-[70px]">
        <p className="absolute top-[19px] text-body max-[420px]:static max-[420px]:mb-3 text-on-dark-muted tablet:top-[27px] tablet:pl-0.5">
          Price: from{" "}
          <span className="text-white max-tablet:text-card">{service.priceFrom}</span>
        </p>
        <div className="grid gap-x-11 gap-y-3.5 text-body text-on-dark-muted max-tablet:-mt-0.5 tablet:pt-1.5 tablet:pl-0.5 desktop:grid-cols-[316px_1fr]">
          {service.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[316px] tablet:whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>
        <ServiceImage image={service.image} />
      </div>
    </details>
  );
}

export function Services() {
  return (
    <Section
      tone="ink"
      line={false}
      notch="always"
      labelledBy="services-title"
      className="px-gutter pt-5 pb-7.5 tablet:pt-7.5 tablet:pb-[68px]"
    >
      <p className="text-label text-on-dark-muted uppercase">Services</p>
      <h2
        id="services-title"
        className="mt-[13px] text-lead tablet:mt-9 tablet:ml-[50%] tablet:max-w-[575px] tablet:pl-0.5"
      >
        <InkText>
          Every project starts with understanding how your customers make decisions — and what&apos;s
          stopping them from making one right now.
        </InkText>
      </h2>
      <div className="mt-5 tablet:mt-12">
        {services.map((service, index) => (
          <ServiceItem key={service.title} service={service} index={index} />
        ))}
      </div>
    </Section>
  );
}
