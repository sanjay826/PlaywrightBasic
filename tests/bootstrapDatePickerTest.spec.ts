import { test,expect } from '@playwright/test';

test("Booking.com date Picker test- Check-in and Checkout", async ({ page }) => {
  await page.goto("https://www.booking.com/");
  await page.getByTestId("searchbox-dates-container").click();

  const targetMonth = "June";
  const targetYear = "2026";
  const nextBtn = page.getByRole("button", { name: "Next month" });

  // Navigate calendar only once
  while (true) {
    const monthYear = await page
      .locator("h3[aria-live='polite']")
      .first()
      .innerText();

    const [month, year] = monthYear.split(" ");
    if (month === targetMonth && year === targetYear) break;

    await expect(nextBtn).toBeVisible();
    await nextBtn.click();
  }

  // Select check-in date (June 20)
  await page
    .locator("table.b8fcb0c66a")
    .first()
    .getByRole("cell", { name: "20" })
    .click();

  // Select checkout date (July 20)
  await page
    .locator("table.b8fcb0c66a")
    .nth(1)
    .getByRole("cell", { name: "20" })
    .click();
});