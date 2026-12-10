import { expect, test } from "@playwright/test";

test("category filters narrow the grid and sync to the URL", async ({ page }) => {
  await page.goto("/gallery");
  const items = page.getByTestId("gallery-item");
  await expect(items).toHaveCount(20);

  await page.getByTestId("filter-maternity").click();
  await expect(page.getByTestId("filter-maternity")).toHaveAttribute("aria-pressed", "true");
  await expect(items).toHaveCount(4);
  for (const cat of await items.evaluateAll((els) => els.map((e) => e.getAttribute("data-category")))) {
    expect(cat).toBe("maternity");
  }
  await expect(page).toHaveURL(/category=maternity/);

  await page.getByTestId("filter-all").click();
  await expect(items).toHaveCount(20);
});

test("a ?category= link preselects the filter", async ({ page }) => {
  await page.goto("/gallery?category=cake-smash");
  await expect(page.getByTestId("filter-cake-smash")).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("gallery-item")).toHaveCount(4);
});

test("lightbox opens, navigates with buttons and keys, and closes", async ({ page }) => {
  await page.goto("/gallery");
  await page.getByTestId("gallery-item").first().click();
  const lightbox = page.getByTestId("lightbox");
  await expect(lightbox).toBeVisible();
  const counter = page.getByTestId("lightbox-counter");
  await expect(counter).toHaveText("1 / 20");

  await page.getByRole("button", { name: "Next image" }).click();
  await expect(counter).toHaveText("2 / 20");
  await page.keyboard.press("ArrowRight");
  await expect(counter).toHaveText("3 / 20");
  await page.keyboard.press("ArrowLeft");
  await expect(counter).toHaveText("2 / 20");
  await page.getByRole("button", { name: "Previous image" }).click();
  await page.getByRole("button", { name: "Previous image" }).click();
  await expect(counter).toHaveText("20 / 20");
  await expect(lightbox.locator("img")).toHaveAttribute("alt", /.{10,}/);

  await page.keyboard.press("Escape");
  await expect(lightbox).toBeHidden();
  // Focus returns to the tile of the photo that was showing (the 20th).
  await expect(page.getByTestId("gallery-item").last()).toBeFocused();
});

test("gallery images below the fold are lazy-loaded", async ({ page }) => {
  await page.goto("/gallery");
  await expect(page.getByTestId("gallery-item").last().locator("img")).toHaveAttribute("loading", "lazy");
});
