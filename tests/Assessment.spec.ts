import { test, expect, Locator } from "@playwright/test";

/* 

Tasks:
• Check if the input box is displayed.
• Check if the input box is enabled.
• Validate if it's a mandatory field.
• Verify the placeholder text.
• Validate the maximum length of input allowed.
• Enter a name in the input box.
• Retrieve and print the text from the input box. 

*/

test("Assessment Page Test", async ({ page }) => {
  page.goto(
    "file://D:/Playwright/Playwright%20Note/Playwright/Student%20Registration%20Form-Final.html"
  );

  //Check if the input box is displayed.
  const firstNameInput: Locator = page.locator('[type="text"]').nth(0);
  await expect(firstNameInput).toBeVisible();

  //  Validate if it's a mandatory field.
  await expect(firstNameInput).toHaveAttribute("required");

  // Check if the input box is enabled.
  await expect(firstNameInput).toBeEnabled();

  // Verify the placeholder text.
  //await expect(firstNameInput).toHaveAttribute('placeholder', 'First Name');

  // Validate the maximum length of input allowed.
  // Enter a name in the input box.
  await firstNameInput.fill("John Doe");

  // Retrieve and print the text from the input box.
  const nameInputValue: string = await firstNameInput.inputValue();
  console.log("Entered Name: ", nameInputValue);
});

test("Radio Button Validation", async ({ page }) => {
  page.goto(
    "file://D:/Playwright/Playwright%20Note/Playwright/Student%20Registration%20Form-Final.html"
  );
  /*    
    Tasks:
          • Get the status of the "Male" radio button.
          • Select the "Male" radio button.
          • Retrieve and print the selected status of the "Male" radio button again. 
          
    */
  const maleRadioButton = page.getByLabel("Male").first();
  // Get the status of the "Male" radio button
  const isMaleSelectedBefore = await maleRadioButton.isChecked();
  console.log(
    "Is 'Male' radio button selected before?: ",
    isMaleSelectedBefore
  );

  // Select the "Male" radio button.
  await maleRadioButton.check();

  // Retrieve and print the selected status of the "Male" radio button again.
  const isMaleSelectedAfter = await maleRadioButton.isChecked();
  console.log("Is 'Male' radio button selected after?: ", isMaleSelectedAfter);
});

test.only("Checkbox Validation", async ({ page }) => {
  page.goto(
    "file://D:/Playwright/Playwright%20Note/Playwright/Student%20Registration%20Form-Final.html"
  );

  /*
    Tasks:
       • Select the checkbox for "Singing".
       • Capture all available hobbies and print the count.
       • Check all hobbies using a loop.
       • Uncheck all hobbies using a loop.
       • Check the last 2 hobbies using loop.
       • Check the first 3 hobbies using loop.
       • Check hobbies randomly using a loop.
       • Check hobbies based on values using a switch-case statement.
    */

  //• Select the checkbox for "Singing".

  const hobbiescheckboxes: string[] = [
    "Cricket Play",
    "Horse Riding",
    "Swimming",
    "Cycling",
    "Singing",
    "Reading Book",
    "Gossip",
    "Fight",
  ];

  const singingCheckbox = page.getByLabel("Singing");
  await singingCheckbox.check();
  await page.waitForTimeout(3000);

  //  Capture all available hobbies and print the count.
  const hobbyCount = hobbiescheckboxes.length;
  console.log("Total Hobbies Count: ", hobbyCount);
  // other way to capture all hobbies checkboxes
  const allhobbiesCheckboxes: Locator[] = hobbiescheckboxes.map((hobby) =>
    page.getByLabel(hobby));
  console.log("Total Hobbies Count using locator array: ",allhobbiesCheckboxes.length);
  expect(allhobbiesCheckboxes.length).toBe(hobbyCount);

  // Check all hobbies using a loop.
  for (const hobbyCheckbox of allhobbiesCheckboxes) {
    await hobbyCheckbox.check();
    await expect(hobbyCheckbox).toBeChecked();
  }
  await page.waitForTimeout(3000);
});

