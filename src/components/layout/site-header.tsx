import Link from "next/link";
import { type CSSProperties, Fragment } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Emphasis } from "@/components/ui/emphasis";
import { routes } from "@/lib/routes";
import { HeaderReveal } from "./header-reveal";
import { Logo } from "./logo";
import { headerLinks } from "./navigation";

/** Staggers the header into the home hero's intro (see .header-intro). */
const order = (index: number) => ({ "--i": index }) as CSSProperties;

/**
 * Fixed over every page, hiding on scroll down and returning on scroll up (see
 * HeaderReveal). A floating glass panel in Ink, matching the mobile menu
 * toggle, keeps it legible over whatever section is beneath it.
 */
export function SiteHeader() {
  return (
    <HeaderReveal className="px-2.5 pt-2.5 text-white tablet:px-3 tablet:pt-3">
      <div
        style={order(0)}
        className="header-intro flex items-center justify-between rounded-md border border-white/10 bg-ink/85 py-2.5 pr-2.5 pl-4 shadow-[0_8px_32px_-12px_rgb(1_10_5/0.6)] backdrop-blur-md tablet:py-3 tablet:pr-3 tablet:pl-5"
      >
        <div style={order(0)} className="header-intro flex items-center">
          <Logo />
          <p className="ml-5 hidden border-l border-white/20 py-1.5 pl-5 text-body text-signal desktop:block">
            <Emphasis text="Conversion-first **design** & **dev** studio" strong="text-white" />
          </p>
        </div>
        <div className="flex items-center">
          <nav aria-label="Main" className="mr-9 hidden items-center text-label uppercase tablet:flex">
            {headerLinks.map((link, index) => (
              <Fragment key={link.href}>
                {index > 0 && (
                  <span aria-hidden="true" style={order(index + 0.5)} className="header-intro mx-6.5 text-white/40">
                    /
                  </span>
                )}
                <Link
                  href={link.href}
                  style={order(index + 1)}
                  className="header-intro py-2 transition-colors hover:text-signal"
                >
                  {link.label}
                </Link>
              </Fragment>
            ))}
          </nav>
          <span style={order(headerLinks.length + 1)} className="header-intro flex">
            <ButtonLink href={routes.contact} variant="signal">
              Start a project
            </ButtonLink>
          </span>
        </div>
      </div>
    </HeaderReveal>
  );
}
