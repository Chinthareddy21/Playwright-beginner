import { test, expect } from "@playwright/test";

// Hard & tobe assertion
test("Hard & tobe assertion", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect(
    page.getByText("Welcome to Playwright Locator Testing."),
  ).toBeVisible();
});

// soft assertion
test("soft assertion", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect.soft(page.getByPlaceholder("Enter username")).not.toBeEditable();
  await page.getByPlaceholder("Enter username").fill("testuser");
});

// tohave assertion
test("tohave assertion", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect(page.getByPlaceholder("Enter username")).toHaveValue("");
  await page.getByLabel("Email Address").fill("testuser@example.com");
  await expect(page.getByLabel("Email Address")).toHaveValue(
    "testuser@example.com",
  );
});

// tobe checked assertion
test("to be checked assertion", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect
    .soft(page.getByRole("checkbox", { name: "Remember me" }))
    .not.toBeChecked();
  await page.getByRole("checkbox", { name: "Remember me" }).check();
  await expect(
    page.getByRole("checkbox", { name: "Remember me" }),
  ).toBeChecked();
});

// toContainText assertion
test("toContainText assertion", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect(page.getByTitle("Close Window")).toContainText("Close");
});
