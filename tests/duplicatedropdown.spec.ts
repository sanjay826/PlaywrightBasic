import { test, expect, Location, Locator } from "@playwright/test";

test("Verify dropdown contains duplicates ", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  //const dropdownOptions: Locator = page.locator("#colors>option"); // having duplicates
  const dropdownOptions: Locator = page.locator("#animals>option"); // not having duplicates
  const optiontext: string[] = (await dropdownOptions.allTextContents()).map(
    (text) => text.trim()
  );
 

  const myset = new Set<string>();
  const duplicates: string[] = [];

  for (const text of optiontext) {
    if (myset.has(text)) {
      duplicates.push(text);
    } else {
      myset.add(text);
    }
  }
  console.log("Duplicate Options in Dropdown: " + duplicates);
  expect(duplicates.length).toBe(0);

  if (duplicates.length > 0) {
    console.log("Dropdown has Duplicates");
  } else {
    console.log("Dropdown has no Duplicates");
  }
});
