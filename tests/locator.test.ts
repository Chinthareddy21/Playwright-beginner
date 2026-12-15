import { test, expect } from "@playwright/test";

// Text locators
test("text locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect(
    page.getByText("Welcome to Playwright Locator Testing."),
  ).toBeVisible();
  await page.screenshot({ path: "screenshot01.png" });
});

// Placeholder locators
test("placeholder locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await page.getByPlaceholder("Enter username").fill("tester");
  await page.screenshot({ path: "screenshot02.png" });
});

// label locators
test("label locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await page.getByLabel("Email Address").fill("tester@test.com");
  await page.screenshot({ path: "screenshot03.png" });
});

// locator
test("locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await page.locator("//input[@id='password']").fill("password");
  await page.screenshot({ path: "screenshot04.png" });
});

// role locators
test("role locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await page.getByRole("checkbox", { name: "Remember me" }).check();
  await page.screenshot({ path: "screenshot05.png" });
});

test("role locator - button", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await page.getByRole("button", { name: "Register" }).click();
  await page.screenshot({ path: "screenshot06.png" });
});

// alt locators
test("alt locator", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/locators.html");
  await expect(page.getByAltText("TestSphere Company Logo")).toBeVisible();
});

// title locators
test("title locator", async ({ page }) => {
    await page.goto("http://127.0.0.1:5500/html/locators.html");
    await expect(page.getByTitle("Close Window")).toBeVisible();
});

// test id locators
test("test id locator", async ({ page }) => {
    await page.goto("http://127.0.0.1:5500/html/locators.html");
    await expect(page.getByTestId('login-button')).toBeEnabled();
});