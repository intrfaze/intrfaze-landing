import { clientLogos } from "@/components/ui/client-logos";

function LogoRow({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0">
      {clientLogos.map(({ name, mark }) => (
        <li
          key={name}
          className="relative mr-1 grid h-[117px] w-[201px] place-items-center bg-white tablet:h-[150px] tablet:w-[250px]"
        >
          <span className="sr-only">{name}</span>
          {mark}
        </li>
      ))}
    </ul>
  );
}

/** Two identical halves; the track moves exactly one half before looping. */
export function ClientStrip() {
  return (
    <section aria-label="Clients" className="overflow-hidden bg-paper text-ink">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <LogoRow />
        <LogoRow hidden />
        <LogoRow hidden />
        <LogoRow hidden />
      </div>
    </section>
  );
}
