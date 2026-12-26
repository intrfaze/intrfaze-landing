import Link from "next/link";
import { type CSSProperties, Fragment } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Emphasis } from "@/components/ui/emphasis";
import { routes } from "@/lib/routes";
import { Logo } from "./logo";
import { headerLinks } from "./navigation";

/** Staggers the header into the home hero's intro (see .header-intro). */
const order = (index: number) => ({ "--i": index }) as CSSProperties;

/** Sits over the first section of every page, which is always dark. */
export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-gutter pt-5 text-white tablet:pt-7.5">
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
    </header>
  );
}
