import { expect, test } from "@playwright/test";

import { chooseTheme, openThemeSelector } from "./helpers";

const THEMES = [
  ["luxury-pastel", "Luxury Pastel"],
  ["cute-colorful", "Cute & Colorful"],
  ["elegant-beige", "Elegant Beige"],
  ["modern-premium", "Modern Premium"],
] as const;

test("default theme is Luxury Pastel", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "luxury-pastel");
});

test("each theme applies distinct tokens and the active one is indicated", async ({ page }) => {
  await page.goto("/");
  const backgrounds = new Set<string>();
  for (const [id, label] of THEMES) {
    await chooseTheme(page, id);
    backgrounds.add(await page.evaluate(() => getComputedStyle(document.body).backgroundColor));
    await openThemeSelector(page);
    await expect(page.getByTestId(`theme-option-${id}`)).toHaveAttribute("aria-checked", "true");
    await expect(page.getByRole("menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(page.locator('[data-testid="theme-selector"]').first()).toHaveAttribute(
      "aria-label",
      new RegExp(label),
    );
    if (await page.getByTestId("mobile-menu").isVisible()) {
      await page.keyboard.press("Escape");
      await expect(page.getByTestId("mobile-menu")).toBeHidden();
    }
  }
  expect(backgrounds.size).toBe(4);
});

test("theme persists across reloads and navigation, without hydration warnings", async ({ page }) => {
  const warnings: string[] = [];
  page.on("console", (m) => /hydrat/i.test(m.text()) && warnings.push(m.text()));
  await page.goto("/");
  await chooseTheme(page, "modern-premium");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "modern-premium");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await page.goto("/packages");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "modern-premium");
  expect(warnings).toEqual([]);
});

test("an invalid stored theme falls back to the default", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("baby-studio-theme", "<script>bad</script>"));
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "luxury-pastel");
});
