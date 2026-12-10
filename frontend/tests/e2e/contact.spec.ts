import { expect, test } from "@playwright/test";

// The suite runs without NEXT_PUBLIC_WHATSAPP_NUMBER / studio contact env vars,
// which is the state a fresh clone is in. URL generation for a configured number
// is covered by tests/unit/whatsapp.test.ts.

test("contact form validates and shows a demo success state", async ({ page }) => {
  await page.goto("/contact");
  await page.getByTestId("contact-submit").click();
  await expect(page.getByLabel(/Full name/)).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByLabel(/Full name/)).toBeFocused();

  await page.getByLabel(/Full name/).fill("Test Parent");
  await page.getByLabel(/^Email/).fill("parent@example.com");
  await page.getByLabel(/Mobile number/).fill("123");
  await page.getByLabel(/Message/).fill("Hello, do you have weekend dates in March?");
  await page.getByTestId("contact-submit").click();
  await expect(page.getByLabel(/Mobile number/)).toHaveAttribute("aria-invalid", "true");

  await page.getByLabel(/Mobile number/).fill("9876500000");
  await page.getByTestId("contact-submit").click();
  await expect(page.getByTestId("contact-success")).toContainText("not sent or stored");
});

test("unconfigured WhatsApp and contact details show setup notices, never invented values", async ({
  page,
}) => {
  await page.goto("/contact");
  await expect(page.getByTestId("whatsapp-floating")).toHaveCount(0);
  await expect(page.getByTestId("setup-NEXT_PUBLIC_WHATSAPP_NUMBER")).toBeVisible();
  await expect(page.getByTestId("setup-NEXT_PUBLIC_STUDIO_PHONE")).toBeVisible();
  await expect(page.getByTestId("map-placeholder")).toBeVisible();
  expect(await page.locator('a[href^="https://wa.me/"]').count()).toBe(0);
  expect(await page.locator('a[href^="tel:"]').count()).toBe(0);
});

test("FAQ search and topic filters work and the accordion is keyboard operable", async ({ page }) => {
  await page.goto("/faq");
  const items = page.getByTestId("faq-item");
  const total = await items.count();
  expect(total).toBeGreaterThan(8);

  await page.getByTestId("faq-search").fill("safe");
  await expect.poll(() => items.count()).toBeLessThan(total);

  await page.getByTestId("faq-search").fill("zzzz-no-match");
  await expect(items).toHaveCount(0);
  await expect(page.getByText(/No matching questions/)).toBeVisible();

  await page.getByTestId("faq-search").fill("");
  const trigger = items.first().getByRole("button");
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
});
