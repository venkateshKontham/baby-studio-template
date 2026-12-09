import { expect, test } from "@playwright/test";

test("health endpoint responds", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toMatchObject({ status: "ok" });
});

test("home page renders brand and tagline", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Baby Studio/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Little Moments, Forever Memories.");
});

test("default theme is Luxury Pastel", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "luxury-pastel");
});

test("theme selection is applied and persists across reloads", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const bodyBg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const before = await bodyBg();

  await page.getByTestId("theme-switcher").selectOption("modern-premium");
  await expect(html).toHaveAttribute("data-theme", "modern-premium");
  await expect.poll(bodyBg).not.toBe(before);

  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "modern-premium");
  await expect(page.getByTestId("theme-switcher")).toHaveValue("modern-premium");
});

test("an invalid stored theme falls back to the default", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("baby-studio-theme", "<script>bad</script>"));
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "luxury-pastel");
});
