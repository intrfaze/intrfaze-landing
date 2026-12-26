import type { MetadataRoute } from "next";
import { posts } from "@/content/posts";
import { works } from "@/content/works";
import { routes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

const pages = [
  routes.home,
  routes.works,
  routes.blog,
  routes.about,
  routes.contact,
  routes.privacy,
  routes.terms,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: absoluteUrl(path) })),
    ...works.map(({ slug }) => ({ url: absoluteUrl(routes.work(slug)) })),
    ...posts.map(({ slug, date }) => ({ url: absoluteUrl(routes.post(slug)), lastModified: date })),
  ];
}
