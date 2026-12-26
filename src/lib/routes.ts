import type { Route } from "next";

/** Single source for internal URLs. Nothing else should hardcode a path. */
export const routes = {
  home: "/",
  works: "/works",
  work: (slug: string) => `/works/${slug}` as Route,
  blog: "/blog",
  post: (slug: string) => `/blog/${slug}` as Route,
  about: "/about",
  contact: "/contact",
  contactWithPlan: (plan: string) => `/contact?plan=${plan}` as Route,
  privacy: "/privacy-policy",
  terms: "/terms-of-service",
  /** Deliberately unmatched: the footer links to the 404 screen. */
  notFound: "/404" as Route,
} as const;

export const sectionIds = {
  portfolio: "portfolio",
  stories: "client-stories",
} as const;
