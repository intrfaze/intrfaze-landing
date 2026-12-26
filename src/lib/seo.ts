import type { Metadata } from "next";
import { site } from "@/content/site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
};

/** Every indexable page goes through here so canonical, OG and Twitter agree. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
}: PageSeo): Metadata {
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: site.name };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_GB",
      images: [image],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();
