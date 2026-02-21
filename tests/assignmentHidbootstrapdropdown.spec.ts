import { test, expect, Locator } from "@playwright/test";

test("Hidden bootstrapdropdown validation", async ({ page }) => {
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

  // 1. Verify "Employee Information" text form name
  const textFormName: Locator = page.getByText("Employee Information");
  await expect(textFormName).toBeVisible();
  await expect(textFormName).toBeEnabled();

  // 2. verify Employee Name lablel is present or not
  const empLabelText: Locator = page.getByText("Employee Name");
  await expect(empLabelText).toBeVisible();
  await expect(empLabelText).toBeEnabled();

  // 3. verify the Hint text for emplayee name text field
  const hintEmpText: Locator = page
    .getByPlaceholder("Type for hints...")
    .nth(0);
  await expect(hintEmpText).toBeVisible();
  await expect(hintEmpText).toBeEnabled();

  // 4. Enter the Employee name in text field
  await hintEmpText.fill("Sanjay Kumar");
  const inputEmpnameValue: string = await hintEmpText.inputValue();
  expect(inputEmpnameValue).toBe("Sanjay Kumar");

  // 5. verify the header name  for emplayee id
  const emppIDText: Locator = page.getByText("Employee Id");
  await expect(emppIDText).toBeEnabled();

  // 6.Verify the employee id text field and input data
  const empIDTextField: Locator = page.locator("input.oxd-input").nth(1);
  await empIDTextField.fill("TS001");
  const inputEmpIDValue: string = await empIDTextField.inputValue();
  expect(inputEmpIDValue).toBe("TS001");

  // 7. Verify header Employee text
  const empStatusText: Locator = page.getByText("Employment Status");
  await expect(empStatusText).toBeVisible();

  // 8. verify the dropdown and dropdown values
  const empStatusDropdown: Locator = page.locator("form i").nth(0);
  await empStatusDropdown.click();

  await page.waitForTimeout(3000);

  const empStatusList: Locator = page.locator("div[role='listbox']>div");
  const statusCount = await empStatusList.count();
  expect(statusCount).toBe(7);
  const allEmplisttext: string[] = await empStatusList.allInnerTexts();
  console.log("All Emp Status Dropdown :", allEmplisttext);

  for (const alltextDropdown of allEmplisttext) {
    console.log("All text in text form :", alltextDropdown);
  }

  // 9.Select the 'Freelance; from dropdown
  await empStatusList.filter({ hasText: 'Full-Time Contract' }).click();

   await page.waitForTimeout(2000);

  //10. verify it is selected or not ?

  await expect(page.locator('.oxd-select-text-input').nth(0)).toHaveText('Full-Time Contract');

  // 11. Verify the text 'Include' and edit field as well 
  const includeTextHeader:Locator =page.getByText('Include');
  expect(includeTextHeader).toBeVisible();

  const hiddenTextincludeField:Locator = page.getByText('Current Employees Only');
  expect(hiddenTextincludeField).toContainText('Current Employees Only');

  // open Include dropdown
await page.locator('form i').nth(1).click();

// locate options
const includeOptions = page.getByRole('option');

// assert count
await expect(includeOptions).toHaveCount(3);

// select option
await includeOptions.filter({ hasText: 'Past Employees Only' }).click();

// verify selected value
await expect(page.locator('.oxd-select-text-input').nth(1)).toHaveText('Past Employees Only');


  
});
