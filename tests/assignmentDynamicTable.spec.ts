import { test, expect, Locator } from "@playwright/test";

test("Verify the dynamic table", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  // select the all rows, then find the number of rows
  const table: Locator = page.locator("table#taskTable");
  const rows: Locator = table.locator("tr");
  const totalRows: Locator[] = await rows.all();
  console.log("Total no. of rows :", totalRows.length);
  expect(totalRows).toHaveLength(5);

  // Verify the CPU load of chrome Browser
  // Read each row and check chrome presene

const headers = table.locator("thead th");
const networkColIndex = await headers.allTextContents().then(h => h.findIndex(text =>
text.includes("Network")));

const chromeRow = table.locator("tbody tr").filter({ hasText: "Chrome" });
const networkSpeed = await chromeRow.locator("td").nth(networkColIndex).innerText();

console.log("Network speed of Chrome process:", networkSpeed);
expect(networkSpeed).toContain("Mbps");

  //const allCols: Locator[] = await cols.all();
  
  
 /*  for (const allcolms of allCols) {
    const text: string = await allcolms.innerText();
    if (text === "Chrome") {
      cpuLoad = await table.locator('td:has-text("Mbps")').innerText();
      console.log("Network speed of Chrome process:", cpuLoad);
      break;
    }
  } */

    // find Memory Size of Firefox process

    

});
