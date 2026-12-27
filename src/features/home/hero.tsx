import Image from "next/image";
import { Emphasis } from "@/components/ui/emphasis";
import { Signature } from "@/components/ui/signature";
import { site } from "@/content/site";
import { HeroMotion } from "./hero-motion";
import { HeroScene } from "./hero-scene";
import { LocalTime } from "./local-time";

const disciplines = ["Design", "Development", "Marketing"];
const corners = [
  "-top-[5px] -left-[5px]",
  "-top-[5px] -right-[5px]",
  "-bottom-[5px] -left-[5px]",
  "-bottom-[5px] -right-[5px]",
];

/**
 * Intro timeline, in seconds from first paint. The stage (frame + crosshair)
 * settles from a tilted close-up over ~2.7s while the wordmark rises and the
 * signature is written; the backdrop develops behind it; the supporting copy,
 * header and footer bar arrive as it lands. Stage and backdrop timings live
 * with their keyframes in globals.css.
 */
const at = {
  corners: 0.35,
  wordmark: 0.25,
  registered: 0.95,
  lab: 0.6,
  label: 1.3,
  copy: 1.5,
  disciplines: 1.75,
  footer: 1.95,
  bars: 2.1,
};
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

function Availability() {
  const { month, total, taken } = site.availability;
  return (
    <p className="flex items-center text-on-dark-muted">
      Slots for <span className="ml-[0.3em] text-white">{month}</span>:
      <span aria-hidden="true" className="mx-3 flex gap-[3.5px]">
        {Array.from({ length: total }, (_, index) => (
          <span
            key={index}
            style={delay(at.bars + index * 0.05)}
            className={
              index < taken
                ? "hero-bar h-3.5 w-[2.5px] bg-signal"
                : "hero-bar h-3 w-[1.5px] self-center bg-white/35"
            }
          />
        ))}
      </span>
      {total - taken} left
    </p>
  );
}

export function Hero() {
  return (
    <section
      data-hero
      aria-labelledby="hero-title"
      className="relative isolate h-dvh min-h-[560px] overflow-hidden bg-black text-white tablet:min-h-[640px]"
    >
      {/* The still is the scene's own first frame, already sized and compressed.
          It paints with the page; the live scene then takes over unnoticed. */}
      <div
        data-hero-backdrop
        aria-hidden="true"
        className="hero-backdrop pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-black"
      >
        <Image
          src="/images/hero-scene.webp"
          alt=""
          fill
          preload
          unoptimized
          className="object-cover"
        />
        <HeroScene />
      </div>

      <div className="hero-stage absolute inset-0">
        <div
          data-hero-layer
          className="absolute inset-0 flex flex-col justify-center px-gutter"
        >
          {/* Crosshair: both rules stop at the frame's edges. Each of the four
              arms is solid where it meets the frame and fades to nothing at
              the viewport edge, whatever the frame's size. */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-[calc(50%-1px)] -z-10 w-px bg-white/20 mask-[linear-gradient(transparent,black_calc(50%-209px),transparent_0_calc(50%+209px),black_0,transparent)] max-tablet:mask-[linear-gradient(transparent,black_calc(50%-201px),transparent_0_calc(50%+201px),black_0,transparent)]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 -z-10 h-px bg-white/20 [--half:calc(50%-20px)] [mask-image:linear-gradient(to_right,transparent,black_calc(50%-var(--half)),transparent_0_calc(50%+var(--half)),black_0,transparent)] tablet:[--half:max(25%-16.5px,284px)]"
          />

          <div data-hero-tilt>
            <div className="relative mx-auto h-[403px] w-full border border-white/25 bg-linear-to-b from-black/25 to-black/60 tablet:h-[418px] tablet:w-[calc(50%-3px)] tablet:min-w-[568px]">
              {corners.map((position, index) => (
                <span
                  key={position}
                  aria-hidden="true"
                  style={delay(at.corners + index * 0.08)}
                  className={`hero-pop absolute size-2.5 rounded-full bg-white max-tablet:size-2 ${position}`}
                />
              ))}

              <div className="flex h-full flex-col p-5 pt-[18px] pb-[15px] tablet:px-[29px] tablet:pt-7 tablet:pb-5">
                <p
                  style={delay(at.label)}
                  className="hero-fade-up text-label text-white/85 uppercase"
                >
                  (Est. 2026 — version 1.0.0)
                </p>
                <h1
                  id="hero-title"
                  className="relative tablet:flex tablet:items-baseline tablet:pl-[0.03em]"
                >
                  <span
                    style={delay(at.wordmark)}
                    className="hero-rise relative block w-fit text-wordmark font-semibold max-tablet:-mt-[3px] tracking-[-0.045em]"
                  >
                    INTRFAZE
                    <span
                      style={delay(at.registered)}
                      className="hero-pop absolute top-[0.35em] left-[calc(100%+0.15em)] text-[0.25em] tablet:top-[0.58em] tablet:left-[calc(100%+0.24em)] tablet:text-[0.2em] leading-none tracking-normal"
                    >
                      ®
                    </span>
                  </span>{" "}
                  <span
                    style={delay(at.lab)}
                    className="hero-rise block text-hero-sub font-semibold tracking-[-0.06em] max-tablet:-mt-2.5 tablet:ml-[0.25em]"
                  >
                    LAB
                  </span>
                </h1>

                <div className="relative mt-[17px] tablet:mt-0 tablet:grid tablet:grid-cols-2">
                  <p
                    style={delay(at.copy)}
                    className="hero-fade-up max-w-[338px] text-label uppercase tablet:max-w-[310px]"
                  >
                    <Emphasis
                      text="We align strategy, design, and engineering into a single **high-performance loop**. Your vision, executed with surgical precision and **conversion-first** logic."
                      strong="text-signal"
                    />
                  </p>
                  <Signature className="hero-sign absolute top-[76px] left-[78px] w-[328px] max-w-none text-signal tablet:-top-[10px] tablet:left-[calc(50%-8px)] tablet:w-[528px]" />
                </div>

                <ul className="mt-auto text-discipline uppercase max-tablet:leading-[23px] tablet:mb-1 tablet:flex">
                  {disciplines.map((name, index) => (
                    <li
                      key={name}
                      style={delay(at.disciplines + index * 0.09)}
                      className="hero-rise"
                    >
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className="mx-[17px] text-white/35 max-tablet:hidden"
                        >
                          /
                        </span>
                      )}
                      <span className={name === "Development" ? "text-signal" : undefined}>
                        {name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={delay(at.footer)}
        className="hero-fade-up absolute inset-x-gutter bottom-7.5 hidden justify-between text-label uppercase tablet:flex"
      >
        <Availability />
        <LocalTime />
      </div>

      <HeroMotion />
    </section>
  );
}
