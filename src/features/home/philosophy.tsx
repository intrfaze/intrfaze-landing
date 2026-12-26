import Image from "next/image";
import { InkText } from "@/components/motion/ink-text";
import { Byline } from "@/components/ui/person";
import { Signature } from "@/components/ui/signature";
import { people } from "@/content/site";

export function Philosophy() {
  return (
    <div className="split-line relative isolate flex flex-col-reverse px-gutter pt-[30px] max-tablet:after:hidden tablet:block tablet:pt-7.5">
      <p className="text-label text-on-dark-muted uppercase max-tablet:hidden">How we think</p>
      <div className="relative mt-7 flex items-end gap-5 tablet:mt-9 tablet:ml-[50%] tablet:gap-7.5">
        <Image
          src={people.anna.image}
          alt={`Portrait of ${people.anna.name}`}
          width={206}
          height={255}
          className="h-[143px] w-[116px] object-cover tablet:h-[167px] tablet:w-[136px]"
        />
        <Signature className="absolute top-3 left-[79px] w-[312px] text-signal max-tablet:hidden" />
        <Byline name={people.anna.name} muted="text-on-dark-muted" />
      </div>
      <figure className="tablet:mt-[50px] tablet:w-1/2 tablet:text-right">
        <blockquote className="text-lead tablet:ml-auto tablet:max-w-[628px]">
          <p>
            <InkText>
              “The hardest part of building a website isn&apos;t the code — it&apos;s knowing what to
              leave out. Every element that doesn&apos;t serve the visitor is working against you.”
            </InkText>
          </p>
        </blockquote>
        <figcaption className="mt-4 max-w-[195px] text-label text-on-dark-muted uppercase tablet:mt-[29px] tablet:ml-auto tablet:max-w-[205px]">
          Our team treats simplicity as a discipline, not a shortcut.
        </figcaption>
      </figure>
    </div>
  );
}
