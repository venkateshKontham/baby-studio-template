import { expect, test, type Page } from "@playwright/test";

async function next(page: Page) {
  await page.getByTestId("next-step").click();
}

async function pickFirstDate(page: Page) {
  const enabled = page.locator('[data-testid="calendar"] button[data-date]:not([disabled])');
  if ((await enabled.count()) === 0) await page.getByTestId("calendar-next").click();
  await enabled.first().click();
}

async function pickFirstAvailableTime(page: Page) {
  await expect(page.getByTestId("demo-slots-note")).toBeVisible();
  const free = page.locator('input[name="time"]:not([disabled])');
  await free.first().check({ force: true });
}

test("each step validates before continuing", async ({ page }) => {
  await page.goto("/booking");
  await expect(page.getByTestId("step-title")).toHaveText("What would you like to photograph?");
  await next(page);
  await expect(page.getByTestId("step-error")).toHaveText(/choose a photography category/);

  await page.getByTestId("choice-category-newborn").click();
  await next(page);
  await expect(page.getByTestId("step-title")).toHaveText("Choose your package");
  await next(page);
  await expect(page.getByTestId("step-error")).toHaveText(/choose a package/);
});

test("details step enforces required fields, email and Indian mobile format", async ({ page }) => {
  await page.goto("/booking?category=newborn&package=newborn-signature");
  await expect(page.getByTestId("step-title")).toHaveText("Pick a preferred date");
  await pickFirstDate(page);
  await next(page);
  await pickFirstAvailableTime(page);
  await next(page);
  await expect(page.getByTestId("step-title")).toHaveText("Your contact details");

  await next(page);
  await expect(page.getByTestId("step-error")).toBeVisible();
  await expect(page.getByLabel(/Full name/)).toHaveAttribute("aria-invalid", "true");

  await page.getByLabel(/Full name/).fill("Test Parent");
  await page.getByLabel(/^Email/).fill("not-an-email");
  await page.getByLabel(/Mobile number/).fill("12345");
  await next(page);
  await expect(page.getByLabel(/^Email/)).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByLabel(/Mobile number/)).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText(/valid 10-digit Indian mobile/)).toBeVisible();
});

test("full demo booking flow shows a clear demo success state", async ({ page }) => {
  await page.goto("/booking");
  await page.getByTestId("choice-category-cake-smash").click();
  await next(page);
  await page.getByTestId("choice-package-cake-smash-classic").click();
  await next(page);
  await pickFirstDate(page);
  await next(page);
  await pickFirstAvailableTime(page);
  await next(page);

  await page.getByLabel(/Full name/).fill("Test Parent");
  await page.getByLabel(/^Email/).fill("parent@example.com");
  await page.getByLabel(/Mobile number/).fill("+91 98765 00000");
  await page.getByTestId("consent-checkbox").check();
  await next(page);

  await expect(page.getByTestId("review-step")).toContainText("Cake Smash Classic");
  await expect(page.getByTestId("review-step")).toContainText("parent@example.com");
  await expect(page.getByTestId("demo-booking-note")).toBeVisible();
  await expect(page.getByTestId("booking-summary")).toContainText("Cake Smash Classic");

  await page.getByTestId("submit-booking").click();
  await expect(page.getByTestId("submit-booking")).toHaveText(/Sending request/);
  const success = page.getByTestId("booking-success");
  await expect(success).toBeVisible();
  await expect(success).toContainText(/DEMO-/);
  await expect(page.getByTestId("demo-success-note")).toContainText("not sent to the studio and not stored");
});

test("package card CTA preselects category and package", async ({ page }) => {
  await page.goto("/packages");
  await page.getByRole("link", { name: "Book Signature Newborn" }).click();
  await expect(page).toHaveURL(/category=newborn&package=newborn-signature/);
  await expect(page.getByTestId("booking-summary")).toContainText("Signature Newborn");
});
