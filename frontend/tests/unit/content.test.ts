import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { blogPosts } from "@/content/blog";
import { categories } from "@/content/categories";
import { faqs } from "@/content/faqs";
import { featuredGallery, galleryImages } from "@/content/gallery";
import { addOns, packages } from "@/content/packages";
import { testimonials } from "@/content/testimonials";
import { CATEGORY_SLUGS, type ImageAsset } from "@/content/types";
import { THEME_IDS } from "@/themes/themes";

const root = process.cwd();
const allImages: ImageAsset[] = [
  ...categories.flatMap((c) => [c.heroImage, c.coverImage]),
  ...galleryImages.map((g) => g.image),
  ...blogPosts.map((p) => p.image),
];

describe("content integrity", () => {
  it("has a category entry for every slug", () => {
    expect(categories.map((c) => c.slug).sort()).toEqual([...CATEGORY_SLUGS].sort());
  });

  it("every image exists in /public and has alt text", () => {
    for (const img of allImages) {
      expect(existsSync(join(root, "public", img.src)), img.src).toBe(true);
      expect(img.alt.trim().length, img.src).toBeGreaterThan(5);
    }
  });

  it("packages reference valid categories and add-ons, and have unique ids", () => {
    const addOnIds = new Set(addOns.map((a) => a.id));
    expect(new Set(packages.map((p) => p.id)).size).toBe(packages.length);
    for (const p of packages) {
      expect(CATEGORY_SLUGS).toContain(p.category);
      expect(p.price).toBeGreaterThan(0);
      for (const id of p.addOnIds) expect(addOnIds.has(id), `${p.id} -> ${id}`).toBe(true);
    }
    for (const slug of CATEGORY_SLUGS) expect(packages.some((p) => p.category === slug)).toBe(true);
  });

  it("all testimonials are labelled as samples", () => {
    expect(testimonials.every((t) => t.isSample)).toBe(true);
  });

  it("featured gallery resolves every id", () => {
    expect(featuredGallery).toHaveLength(6);
  });

  it("unique ids/slugs for faqs and posts", () => {
    expect(new Set(faqs.map((f) => f.id)).size).toBe(faqs.length);
    expect(new Set(blogPosts.map((p) => p.slug)).size).toBe(blogPosts.length);
  });
});

describe("theme definitions", () => {
  it("every theme id has a token block in themes.css", () => {
    const css = readFileSync(join(root, "src/themes/themes.css"), "utf8");
    for (const id of THEME_IDS) expect(css).toContain(`[data-theme="${id}"]`);
  });
});
