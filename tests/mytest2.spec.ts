import { test, expect } from "@playwright/test";


test("Verify the page URL", async ({ page }) => {
  await page.goto("http://www.automationpractice.pl/index.php");

  let url: string = await page.url();
  console.log("URL:", url);

  await expect(page).toHaveURL(/automationpractice/);
});
