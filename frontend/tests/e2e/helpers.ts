import { expect, type Page } from "@playwright/test";

/** Opens the theme selector from the header, or from the mobile menu on small screens. */
export async function openThemeSelector(page: Page) {
  const headerTrigger = page.locator('header [data-testid="theme-selector"]:visible').first();
  if (await headerTrigger.count()) {
    await headerTrigger.click();
    return;
  }
  if (!(await page.getByTestId("mobile-menu").isVisible()))
    await page.getByTestId("mobile-menu-button").click();
  await page.getByTestId("mobile-menu").getByTestId("theme-selector").click();
}

export async function chooseTheme(page: Page, id: string) {
  await openThemeSelector(page);
  await page.getByTestId(`theme-option-${id}`).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", id);
  // Wait for the menu's close animation so the next click doesn't race it.
  await expect(page.getByRole("menu")).toHaveCount(0);
}

/** Collects console errors and uncaught exceptions for a test. */
export function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  return errors;
}
