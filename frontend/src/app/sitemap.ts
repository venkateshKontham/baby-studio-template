import type { MetadataRoute } from "next";

import { blogPosts } from "@/content/blog";
import { categories } from "@/content/categories";
import { absoluteUrl } from "@/lib/seo";

const STATIC_ROUTES = [
  "/",
  "/about",
  "/gallery",
  "/packages",
  "/booking",
  "/testimonials",
  "/blog",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_ROUTES.map((path) => ({ url: absoluteUrl(path), priority: path === "/" ? 1 : 0.7 })),
    ...categories.map((c) => ({ url: absoluteUrl(`/photography/${c.slug}`), priority: 0.9 })),
    ...blogPosts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.publishedOn,
      priority: 0.5,
    })),
  ];
}
