import { expect, test } from "@playwright/test";

test("health endpoint responds", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toMatchObject({ status: "ok" });
});

test("home page renders the hero, CTAs and key sections", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Baby Studio/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Little Moments, Forever Memories.");
  const main = page.locator("main");
  await expect(main.getByRole("link", { name: "Book a Photoshoot" }).first()).toHaveAttribute(
    "href",
    "/booking",
  );
  await expect(main.getByRole("link", { name: "Explore Gallery" })).toHaveAttribute("href", "/gallery");

  for (const heading of [
    "Sessions for every little chapter",
    "A glimpse of the gallery",
    "Thoughtfully planned sessions",
    "Calm, careful and completely baby-led",
    "What families say",
    "Good to know before you book",
    "Say hello",
  ]) {
    await expect(page.getByRole("heading", { level: 2, name: heading })).toBeAttached();
  }
  await expect(page.getByTestId("demo-notice")).toBeVisible();
  await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached();
});

test("hero exposes the 3D scene slot for Phase 3", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-scene-slot]")).toBeAttached();
});
