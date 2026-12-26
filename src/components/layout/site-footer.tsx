import Link from "next/link";
import { FramerMark, InstagramMark, XMark } from "@/components/ui/icons";
import { Avatar } from "@/components/ui/person";
import { site } from "@/content/site";
import { footerLinks, legalLinks } from "./navigation";

const socialIcons = [
  { label: "X", url: site.social.x, Icon: XMark },
  { label: "Instagram", url: site.social.instagram, Icon: InstagramMark },
];

export function SiteFooter() {
  return (
    <footer className="split-line relative isolate bg-night grain px-gutter text-white [--split-line-opacity:.14] max-tablet:-mt-px max-tablet:pb-14 max-tablet:after:hidden">
      <div className="grid grid-cols-[37%_1fr] gap-y-[27px] border-t border-dark-line pt-[29px] tablet:grid-cols-2 tablet:gap-y-11 tablet:pt-15">
        <nav
          aria-label="Footer"
          className="tablet:col-start-2 tablet:row-start-1 tablet:w-[45%]"
        >
          <p className="text-micro text-on-dark-muted uppercase">Navigation</p>
          <ul className="mt-[13.5px] text-answer tablet:mt-4 tablet:text-title">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  prefetch={link.label === "404" ? false : undefined}
                  className="block py-[3px] transition-colors hover:text-on-dark-muted"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="tablet:col-start-2 tablet:row-start-1 tablet:ml-[45%]">
          <p className="text-micro text-on-dark-muted uppercase">Visit us</p>
          <address className="mt-[13.5px] py-[3px] text-answer not-italic tablet:mt-4 tablet:text-title">{site.address}</address>
          <p className="mt-[13px] text-micro tablet:mt-4 text-on-dark-muted">
            {site.hours.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <ul className="mt-5 flex gap-3.5 text-on-dark-muted tablet:hidden">
            {socialIcons.map(({ label, url, Icon }) => (
              <li key={label}>
                {url ? (
                  <a href={url} aria-label={label} rel="me noopener" className="block hover:text-white">
                    <Icon />
                  </a>
                ) : (
                  <Icon />
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 flex flex-col gap-4 pb-7 text-label text-on-dark-muted uppercase tablet:grid tablet:grid-cols-2 tablet:gap-0 tablet:pt-3.5 tablet:pb-[70px]">
          <ul className="flex gap-8 text-micro max-tablet:order-last max-tablet:mt-0.5 tablet:text-label">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-1 transition-colors hover:text-white max-tablet:border-b max-tablet:border-dark-line"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-[7px] tablet:flex-row tablet:gap-4 tablet:flex-wrap tablet:items-center tablet:justify-between desktop:grid desktop:gap-0 desktop:grid-cols-[45%_1fr_auto]">
            <p className="text-micro max-tablet:pb-[14px] tablet:text-label">
              © 2026 {site.wordmark}. All rights reserved.
            </p>
            <p className="flex items-center gap-2 text-micro text-white tablet:text-label">
              <FramerMark />
              {site.credits.builtWith}
            </p>
            <p className="flex items-center gap-2 text-micro tablet:text-label">
              Created by
              <Avatar src={site.credits.createdBy.image} size={26} />
              <span className="text-white">{site.credits.createdBy.name}</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
