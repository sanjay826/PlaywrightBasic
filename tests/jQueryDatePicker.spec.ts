import { test, expect, Locator, Page } from "@playwright/test";

async function selectDate(
  targetYear: string,
  targetMonth: string,
  targetDate: string,
  page: Page,
  isFuture: boolean,
) {
  while (true) {
    const currentMonth = await page
      .locator(".ui-datepicker-month")
      .textContent();
    const currentYear = await page.locator(".ui-datepicker-year").textContent();

    if (currentMonth === targetMonth && currentYear === targetYear) {
      break;
    }
    if (isFuture) {
      await page.getByText("Next").click(); // futur date
    } else {
      await page.getByText("Prev").click(); // Past date
    }
  }

  const alldate = await page.locator(".ui-datepicker-calendar td").all();

  for (let dt of alldate) {
    const dateText = await dt.innerText();
    if (dateText === targetDate) {
      await dt.click();
      break;
    }
  }
}

test("JQuey date picker", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const dataInput: Locator = page.locator("#datepicker");
  await expect(dataInput).toBeVisible();
  // Approach -1
  /*  const inputValue =await dataInput.fill('06/06/1991');
    console.log(await dataInput.inputValue()); */

  // Aproach
  await dataInput.click();

  // Future Date 

 /*  const year = "2026";
  const month = "May";
  const date = "5"; */

// Past Date 
  const year = "2023";
  const month = "May";
  const date = "5";

  selectDate(year,month,date,page,false);
  const expectedDate = '05/05/2023';
  await expect(dataInput).toHaveValue(expectedDate);

  await page.waitForTimeout(4000);
});
