import { expect, test } from "@playwright/test";

import { trackErrors } from "./helpers";

const ROUTES: [string, RegExp][] = [
  ["/", /Little Moments, Forever Memories/],
  ["/about", /A studio made for little ones/],
  ["/gallery", /Little moments, beautifully kept/],
  ["/photography/newborn", /Newborn Photography/],
  ["/photography/milestone", /Baby Milestone Photography/],
  ["/photography/cake-smash", /Cake Smash/],
  ["/photography/maternity", /Maternity/],
  ["/photography/family", /Family/],
  ["/packages", /Simple, all-inclusive packages/],
  ["/booking", /Book a Photoshoot/],
  ["/testimonials", /Kind words from families/],
  ["/blog", /Tips, guides and stories/],
  ["/blog/preparing-for-your-newborn-session", /Preparing for your newborn/],
  ["/contact", /We'd love to hear from you/],
  ["/faq", /Frequently asked questions/],
  ["/privacy-policy", /Privacy Policy/],
  ["/terms", /Terms & Conditions/],
];

for (const [path, heading] of ROUTES) {
  test(`${path} renders one h1, metadata and no console errors`, async ({ page }) => {
    const errors = trackErrors(page);
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(heading);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{20,}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /.+/);
    await expect(page.locator('meta[property="og:title"]')).toBeAttached();
    // Every image has alt text (decorative images use alt="").
    expect(await page.locator("img:not([alt])").count()).toBe(0);
    expect(errors).toEqual([]);
  });
}

test("unknown pages return 404 with the not-found page", async ({ page }) => {
  for (const path of ["/does-not-exist", "/photography/unknown", "/blog/unknown"]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(page.getByText("We couldn't find that page")).toBeVisible();
  }
});

test("sitemap and robots are served", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/photography/cake-smash");
  expect(sitemap).toContain("/blog/planning-a-cake-smash");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap:");
});
