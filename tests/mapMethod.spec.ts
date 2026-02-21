import { test, expect, Locator } from "@playwright/test";

test("Map method test", async ({ page }) => {
  const numbers = [1, 2, 3, 4];

  const squares = numbers.map((num) => num * num);

  console.log(squares); // [1, 4, 9, 16]

  const menuItems = await page.locator('.menu-item').all();

  const menuTexts = await Promise.all(
  menuItems.map(item => item.textContent()));

  console.log(menuTexts);
});
