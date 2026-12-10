import { NextResponse, type NextRequest } from "next/server";

import { blogPosts } from "@/content/blog";
import { CATEGORY_SLUGS } from "@/content/types";

/*
 * Dynamic segments stream their shell before notFound() can run, which keeps a
 * 200 status (with a noindex tag). Rejecting unknown slugs here gives crawlers
 * and visitors a real 404 for /photography/<unknown> and /blog/<unknown>.
 */
const known = {
  photography: new Set<string>(CATEGORY_SLUGS),
  blog: new Set(blogPosts.map((p) => p.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const slugs = known[section as keyof typeof known];
  if (slugs && slug && !slugs.has(decodeURIComponent(slug))) {
    // Rewriting to a path with no route renders app/not-found.tsx with status 404.
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/photography/:slug", "/blog/:slug"],
};
