import { test, expect, Locator } from "@playwright/test";

test("Bootstrap hidden dropdown", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  );

  // Login Steps
  const username: Locator = page.getByPlaceholder("Username");
  await username.fill("Admin");
  console.log("Input username :", await username.inputValue());
  const password: Locator = page.getByPlaceholder("Password");
  await password.fill("admin123");
  console.log("Input username :", await password.inputValue());

  // Click ont the PIM
  await page.getByRole("button", { name: " Login" }).click();
  await page.getByText("PIM").click();

  // Click on job dropdown
  await page.locator("form i").nth(2).click();
  await page.waitForTimeout(4000);
  // capture all the options from dropdown
  const options: Locator = page.locator("div[role='listbox'] span");
  const count: number = await options.count();
  console.log("Number of Options in dropdown :", count);

  // Print all the option
  for (let i = 0; i < count; i++) {
    console.log("All Dropdown text :", await options.nth(i).innerText());
  }

  // Select particular option :

  for (let i = 0; i < count; i++) {
    const text: string = await options.nth(i).innerText();
    if (text === "IT Manager") {
      await options.nth(i).click();
      break;
    }
  }
  await page.waitForTimeout(4000);
});
