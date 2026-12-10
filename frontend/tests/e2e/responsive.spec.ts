import { expect, test } from "@playwright/test";

const WIDTHS = [360, 390, 768, 1024, 1440];
const PAGES = [
  "/",
  "/gallery",
  "/packages",
  "/booking",
  "/contact",
  "/photography/family",
  "/blog/planning-a-cake-smash",
  "/faq",
];

test.describe("layout", () => {
  test.skip(({ isMobile }) => isMobile, "viewport is set explicitly; run once on desktop Chromium");

  for (const width of WIDTHS) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const path of PAGES) {
        await page.goto(path);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }
});

test("mobile navigation opens, links work and focus is managed", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
  await page.getByTestId("mobile-menu-button").click();
  const menu = page.getByTestId("mobile-menu");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.getByTestId("mobile-menu-button")).toBeFocused();

  await page.getByTestId("mobile-menu-button").click();
  await menu.getByRole("link", { name: "Packages" }).click();
  await expect(page).toHaveURL(/\/packages$/);
  await expect(menu).toBeHidden();
});

test("skip link moves focus to main content", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard-only check");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: /Skip to main content/i });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main")).toBeFocused();
});
