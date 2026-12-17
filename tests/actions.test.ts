import { test } from "@playwright/test";

test("actions in playwright", async ({ page }) => {
  await page.goto("http://127.0.0.1:5500/html/actions.html");

  await page.screenshot({ path: "screenshots/before.png" });

    await page.locator("#login").click();
      await page.screenshot({ path: "screenshots/click.png" });

    await page.locator("#dbl").dblclick();
    await page.screenshot({
      path: "screenshots/doubleclick.png",
    });

  await page.locator('#user').fill('Tester');
  await page.screenshot({ path: "screenshots/fill.png" });

  await page.locator("#clr").clear();
  await page.screenshot({ path: "screenshots/clear.png" });

  await page.locator("#search").fill('Test');
  await page.locator("#search").press('Enter');
  await page.screenshot({ path: "screenshots/search.png" });

    await page.locator("#seq").pressSequentially("test city", { delay: 100 });
    await page.waitForTimeout(5000);
    await page.screenshot({ path: "screenshots/presssequentially.png" });

  await page.getByText("Products").hover();
  await page.screenshot({ path: "screenshots/hover.png" });

    await page.locator("#foc").focus();
    await page.screenshot({ path: "screenshots/focus.png" });

  await page.locator("#blr").click();
  await page.locator("#blr").blur();
  await page.screenshot({ path: "screenshots/blur.png" });
});
