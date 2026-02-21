import { test, expect, Locator, Page } from "@playwright/test";

async function selectDate(
  page: Page,
  month: string,
  year: string,
  day: string,
) {
  await page.locator(".ui-datepicker-month").selectOption({ label: month });
  await page.locator(".ui-datepicker-year").selectOption(year);
  //await page.locator(".ui-datepicker-calendar").getByRole("link", { name: day, exact: true }).click();
  await page.locator(".ui-datepicker-calendar td").filter({ hasText: day }).first().click();
}

test("jQuery Date Picker (Contains Drop Downs Option-1)", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  await page.locator("#txtDate").click();
  await selectDate(page, "May", "2016", "5");
  await expect(page.locator("#txtDate")).toHaveValue("05/05/2016");
});


// Option 2 
test("jQuery Date Picker (Contains Drop Downs option-2)", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  await page.locator("#txtDate").click();

  await page.locator(".ui-datepicker-month").selectOption("May");
  await page.locator(".ui-datepicker-year").selectOption("2016");
  const table = page.locator("table[class='ui-datepicker-calendar'] tbody");

  const rows: Locator[] = await table.locator("td").all();

  for (const row of rows) {
    const textValues = await row.innerText();
    if (textValues === "5") {
      await row.click();
      break;
    }
  }

  await page.waitForTimeout(4000);
});

test.only('Select Date Range (using fill())', async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const startDate:Locator = page.locator('#start-date');
    await startDate.click();
    await startDate.fill('2022-05-05');
    console.log(await startDate.inputValue());
    await expect(startDate).toHaveValue('2022-05-05');
    //expect(startDate).toHaveText

    


})
