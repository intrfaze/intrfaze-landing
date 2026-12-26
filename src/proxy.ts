import { NextResponse, type NextRequest } from "next/server";
import { findPost } from "@/content/posts";
import { findWork } from "@/content/works";
import { routes } from "@/lib/routes";

/**
 * With Cache Components, notFound() in a page runs after a 200 has been sent.
 * Checking the slug here is what gives unknown URLs a real 404 status.
 */
export function proxy(request: NextRequest) {
  const [, section, slug = ""] = request.nextUrl.pathname.split("/");
  const known = section === "blog" ? findPost(slug) : findWork(slug);
  return known
    ? NextResponse.next()
    : NextResponse.rewrite(new URL(routes.notFound, request.url));
}

export const config = { matcher: ["/blog/:slug", "/works/:slug"] };
