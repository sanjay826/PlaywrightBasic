import { test, expect, Locator, Page } from "@playwright/test";

test("Booking.com date Picker test- Check-in and Checkout", async ({page}) => {

  await page.goto("https://www.booking.com/");
  // click on the date picker field to open calender

  await page.waitForTimeout(2000);
  await page.getByTestId("searchbox-dates-container").click();

  // === Click on the Date Selection ======
  let checkinYear: string = "2026";
  let currentinMonth: string = "June";
  let checkinDay: string = "20";

  // Navigate through the calender to find the desired check-in and year
  while (true) {
    const checkInMonthYear = await page.locator("h3[aria-live='polite']").nth(0).innerText();
    const currentMonth = checkInMonthYear.split(" ")[0];
    const currentYear = checkInMonthYear.split(" ")[1];

    if (currentMonth === currentinMonth && currentYear === checkinYear) {
      break;
    } else {
      await page.locator("button[aria-label='Next month']").click();
    }
  }
  // Select specific check-in date 
  let alldates =await page.locator('table.b8fcb0c66a tbody').nth(0).locator('td').all();
  let checkinDateSelected = false ; 

  for(let date of alldates)
  {
    const dateText = await date.innerText();
    if(dateText ===checkinDay)
    {
        await date.click();
        checkinDateSelected=true;
        break;
    }
  }
  // Assertion to confirm check-in date was selected 
    expect(checkinDateSelected).toBeTruthy();

    // Selected the specific check-out date 

// === Click on the Date Selection ======
  let checkoutYear: string = "2026";
  let checkoutMonth: string = "July";
  let checkoutDay: string = "20";

  // Navigate through the calender to find the desired check-in and year
  while (true) {
    const checkoutMonthYear = await page.locator("h3[aria-live='polite']").nth(1)
      .innerText();
    const checkYear = checkoutMonthYear.split(" ")[0];
    const checkMonth = checkoutMonthYear.split(" ")[1];

    if (checkMonth === checkoutMonth && checkYear === checkoutYear) {
      break;
    } else {
      await page.locator("button[aria-label='Next month']").click();
      //await page.locator("button[aria-label='Next month'] span[class='fc70cba028 e2a1cd6bfe'] svg").click();
    }
  }
  // Select specific check-in date 
  let allDates =await page.locator('table.b8fcb0c66a tbody').nth(1).locator('td').all();
  let checkoutDateSelected = false ; 

  for(let date of allDates)
  {
    const dateText = await date.innerText();
    if(dateText ===checkinDay)
    {
        await date.click();
        checkoutDateSelected=true;
        break;
    }
  }
  // Assertion to confirm check-in date was selected 
    expect(checkoutDateSelected).toBeTruthy();
  
    await page.waitForTimeout(4000);

});
