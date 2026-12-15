import { test, expect } from "@playwright/test";

// Test to check navigation to google and verify the title of the page
test("navigation to google", async ({ page }) => {
  await page.goto("https://google.com");

  await expect(page).toHaveTitle(/Google/);
});

// Test to check navigation to google and verify the title of the page with an intentional failure
test("navigation to google - fail test", async ({ page }) => {
  await page.goto("https://google.com");

  await expect(page).toHaveTitle(/Googe/);
});
