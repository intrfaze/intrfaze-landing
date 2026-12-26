import { routes } from "@/lib/routes";

export const headerLinks = [
  { label: "Works", href: routes.works },
  { label: "Blog", href: routes.blog },
  { label: "About", href: routes.about },
  { label: "Contact", href: routes.contact },
] as const;

export const footerLinks = [
  { label: "Home", href: routes.home },
  { label: "Works", href: routes.works },
  { label: "Contact", href: routes.contact },
  { label: "Blog", href: routes.blog },
  { label: "404", href: routes.notFound },
] as const;

export const legalLinks = [
  { label: "Privacy Policy", href: routes.privacy },
  { label: "Terms of Service", href: routes.terms },
] as const;
