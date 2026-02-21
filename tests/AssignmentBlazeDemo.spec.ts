import { test, expect, Locator } from "@playwright/test";
import console from "node:console";

test("BlazeDemo – Flight Booking Automation", async ({ page }) => {
  await page.goto("https://blazedemo.com/");

  const departCity: Locator = page.locator("select[name='fromPort']");
  // 1. Select "Mexico City" as the departure city and also validate all departure city

  await departCity.click();
  await departCity.selectOption("Mexico City");
  const cityInputValue = await departCity.inputValue();
  console.log(cityInputValue);
  expect(cityInputValue).toContain("Mexico City");
  // 2. Verify all city is available or not ?
  const allCity: Locator[] = await page
    .locator("select[name='fromPort']>option")
    .all();
  let isthereBoston = false;
  for (const allcities of allCity) {
    const citytext = await allcities.innerText();
    if (citytext.includes("Boston")) {
      console.log("Bostan city is exist");
      isthereBoston = true;
    } else {
      console.log("Bostan city is not exist");
    }
    //console.log("All City :", citytext);
  }
  expect(isthereBoston).toBeTruthy();

  // "New York" as the destination using the dropdown options.
  const destiCity: Locator = page.locator("select[name='toPort']");
  await destiCity.click();
  await destiCity.selectOption({ value: "New York" });
  const destiInput = await destiCity.inputValue();
  console.log(destiInput);
  expect(destiInput).toContain("New York");

  await page.getByRole("button").click();

/* Step 4: Capture Flight Prices
   • Locate the results table and extract flight prices.
   • Store all prices in an array and print the total number of available flights.
*/

                                                                                                    const table: Locator = page.locator(".table");
const rows: Locator[] = await table.locator("tbody tr").all();
const prices: string[] = [];

for (const row of rows) {
    const price = await row.locator("td").nth(5).innerText();
    prices.push(price);
    console.log("Price:", price);
}
console.log("Total flights:", prices.length);
const numericPrices = prices.map(price => parseFloat(price.replace('$', '')));
const lowestPrice = Math.min(...numericPrices);

console.log("Lowest price:", lowestPrice);
expect(lowestPrice).toBeGreaterThan(0);

// Step 6: Choose the Cheapest Flight
const chooseFlight:Locator = page.locator('.btn-small').nth(2);
await chooseFlight.click();
await page.getByPlaceholder('First Last').fill("SKY BRO");
await page.getByPlaceholder('123 Main St.').fill("SKY BRO 098 KD Chowk");
await page.getByLabel('City').fill('New Delhi');
await page.getByPlaceholder('State').fill('Delhi');
await page.locator('#zipCode').fill('110055');
await page.locator('#cardType').selectOption('Visa');
await page.locator('#creditCardNumber').fill('1234567890');
await page.locator('#creditCardMonth').fill('11');
await page.locator('#creditCardYear').fill('2026');
await page.locator('#nameOnCard').fill('Kumar');
await page.locator('#rememberMe').check();
await page.getByRole('button').click();
const textMessage:Locator= page.getByRole("heading",{name :'Thank you for your purchase today!'});
const atcualText:string =await textMessage.innerText();
console.log(atcualText);
expect(atcualText).toContain('Thank you for your purchase today!');







});
