import { test, expect, Locator } from "@playwright/test";

// Text Input/ text Box / Input Box
// Radio Button

test("Text Input Action", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  const textBox: Locator = page.locator("#name");
  await expect(textBox).toBeVisible();
  await expect(textBox).toBeEnabled();

  const maxLength: string | null = await textBox.getAttribute("maxlength");
  expect(maxLength).toBe("15");

  await textBox.fill("Sanjay Kumar");
  const enteredText: string = await textBox.inputValue();
  console.log("Entered text: " + enteredText);
  expect(enteredText).toBe("Sanjay Kumar");
  await page.waitForTimeout(3000);
});

// Radio Button

test("Radio Button Action", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  const maleRadioBtn: Locator = page.locator("#male");
  await expect(maleRadioBtn).toBeVisible();
  await expect(maleRadioBtn).toBeEnabled();
  //expect(await maleRadioBtn.isChecked()).toBe(false);
  await expect(maleRadioBtn).not.toBeChecked();

  await maleRadioBtn.check();
  await expect(maleRadioBtn).toBeChecked();

  await page.waitForTimeout(3000);
});

// Checkbox
test.only("Checkbox Action", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Select specific checkbox (sunday) using by label text
  const SundayCheckBox: Locator = page.getByLabel("Sunday");
  await expect(SundayCheckBox).toBeVisible();
  await expect(SundayCheckBox).toBeEnabled();
  await expect(SundayCheckBox).not.toBeChecked();
  await SundayCheckBox.check();
  await expect(SundayCheckBox).toBeChecked();
  // Capture all checkboxes (Days of the week) using common attribute

  /* const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  for (const day of days) {
    const checkbox = page.getByLabel(day);
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }
 */
  const days: string[] = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const checkboxes: Locator[] = days.map((day) => page.getByLabel(day));
  expect(checkboxes.length).toBe(7);
  for (const checkbox of checkboxes) {
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }

  // uncheck last 3 checkboxes (Friday, Saturday, Thursday)
  for (const checkbox of checkboxes.slice(-3)) {
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  }

  // toggle checkboxes : if checked, uncheck it; if unchecked, check it
  for (const checkbox of checkboxes) {
    /* const isChecked = await checkbox.isChecked();
    if (isChecked) {
      await checkbox.uncheck();
    } else {
      await checkbox.check();
    } */
    if (await checkbox.isChecked()) {
      await checkbox.uncheck();
      await expect(checkbox).not.toBeChecked();
    } else {
      await checkbox.check();
      await expect(checkbox).toBeChecked();
    }
  }
  // Randomly select checkboxes - select checkboxes by index( 1, 3, 5)
  const indexes: number[] = [1, 3, 5];
  for (const i of indexes) {
    const checkbox = checkboxes[i];
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }

  // Select only sunday checkbox and deselect all other checkboxes
  for (const checkbox of checkboxes) {
    if (checkbox === SundayCheckBox) {
      await checkbox.check();
      await expect(checkbox).toBeChecked();
    } else {
      await checkbox.uncheck();
      await expect(checkbox).not.toBeChecked();
    }
  }

  //  Select only friday checkbox and deselect all other checkboxes
  const FridayCheckBox: Locator = page.getByLabel("Friday");
  for (const checkbox of checkboxes) {
    if (checkbox === FridayCheckBox) {
      await checkbox.check();
      await expect(checkbox).toBeChecked();
    } else {
      await checkbox.uncheck();
      await expect(checkbox).not.toBeChecked();
    }
  }

  // Select the checkboxes based on the label

  const weekname: string = "Friday";

  for (const label of days) {
    if (label.toLowerCase() === weekname.toLowerCase()) {
      const checkbox = page.getByLabel(weekname);
      await checkbox.check();
      await expect(checkbox).toBeChecked();
    }
  }

  await page.waitForTimeout(3000);
});
