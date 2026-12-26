"use client";

import Link from "next/link";
import { useRef } from "react";
import { site } from "@/content/site";
import { routes } from "@/lib/routes";
import { headerLinks } from "./navigation";

const toggleClass =
  "fixed bottom-5 left-1/2 z-40 grid size-12 -translate-x-1/2 place-items-center border border-white/10 bg-ink/85 text-white backdrop-blur-md";

/** Native modal dialog: focus trapping, Escape and inert background come free. */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <div className="tablet:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="Open menu"
        onClick={() => dialog.current?.showModal()}
        className={toggleClass}
      >
        <svg viewBox="0 0 16 13" width="16" height="13" fill="currentColor" aria-hidden="true">
          <path d="M0 0h9v2H0zM0 5.5h16v2H0zM0 11h16v2H0z" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        data-lenis-prevent
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink p-gutter text-white"
      >
        <nav aria-label="Mobile" className="flex h-full flex-col justify-between pb-20">
          <ul className="pt-4 text-display font-semibold uppercase">
            {[{ label: "Home", href: routes.home }, ...headerLinks].map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} className="block py-2">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-card">
            <a href={site.phone.href} className="block py-1.5">
              {site.phone.label}
            </a>
            <a href={`mailto:${site.email}`} className="block py-1.5">
              {site.email}
            </a>
          </p>
        </nav>
        <button type="button" aria-label="Close menu" onClick={close} className={toggleClass}>
          <svg viewBox="0 0 16 16" width="16" height="16" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m2 2 12 12M14 2 2 14" />
          </svg>
        </button>
      </dialog>
    </div>
  );
}
