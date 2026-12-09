import { expect, test } from "@playwright/test";

test("opens the XinKit entry route", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "XinKit" })).toBeVisible();
});
