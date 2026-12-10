import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/gallery",
  "/packages",
  "/booking",
  "/contact",
  "/faq",
  "/photography/newborn",
  "/blog/planning-a-cake-smash",
];
const THEMES = ["luxury-pastel", "cute-colorful", "elegant-beige", "modern-premium"];

test.describe("accessibility (axe, WCAG 2.1 A/AA)", () => {
  test.skip(({ isMobile }) => isMobile, "run on desktop Chromium");

  for (const theme of THEMES) {
    test(`no violations in ${theme}`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("baby-studio-theme", t), theme);
      await page.emulateMedia({ reducedMotion: "reduce" });
      for (const path of PAGES) {
        await page.goto(path);
        await page.waitForLoadState("networkidle");
        // Reveal hover-only content (e.g. gallery captions) so it is always scanned, not just by chance.
        const tile = page.getByTestId("gallery-item").first();
        if (await tile.count()) await tile.hover();
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        const summary = results.violations.map(
          (v) =>
            `${v.id}: ${v.nodes
              .map((n) => n.target.join(" "))
              .slice(0, 3)
              .join(", ")}`,
        );
        expect(summary, `${theme} ${path}`).toEqual([]);
      }
    });
  }
});
