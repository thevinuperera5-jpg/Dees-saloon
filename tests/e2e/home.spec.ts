import { expect, test } from "@playwright/test";

test("homepage renders Dees's Saloon branding and navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Dees's Saloon/i);
  await expect(page.getByRole("heading", { name: /Dees's Saloon/i })).toBeVisible();
  await expect(page.getByRole("navigation", { name: /Primary scene navigation/i })).toBeVisible();
});
