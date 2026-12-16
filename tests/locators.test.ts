import { test, expect } from "@playwright/test";

// text locator
test("text locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect(
    page.getByText("Welcome to Playwright Locator Testing."),
  ).toBeVisible();
});

// placeholder locator
test("placeholder locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await page.getByPlaceholder("Enter username").fill("testuser");
  await page.screenshot({ path: "screenshots/placeholder_locator.png" });
});

// label locator
test("label locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await page.getByLabel("Email Address").fill("testuser@example.com");
  await page.screenshot({ path: "screenshots/label_locator.png" });
});

// CSS locator
test("CSS locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await page.locator("//input[@id='password']").fill("testpassword");
  await page.screenshot({ path: "screenshots/css_locator.png" });
});

// role locator
test("role locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await page.getByRole("checkbox", { name: "Remember me" }).check();
  await page.screenshot({ path: "screenshots/role_locator.png" });
});

// test id locator
test("test id locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect(page.getByTestId("login-button")).toBeVisible();
});

// alt locator
test("alt locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect(page.getByAltText("TestSphere Company Logo")).toBeInViewport();
});

// title locator
test("title locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect(page.getByTitle("Close Window")).toBeVisible();
});
