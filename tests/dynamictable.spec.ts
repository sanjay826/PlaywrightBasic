import { test, expect, Locator } from "@playwright/test";

test("Verify chrome CPU load in dynamic table", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/dynamic-table");

  const table: Locator = page.locator("table.table tbody");
  await expect(table).toBeVisible();
  // select the all rows, then find the number of rows
  const rows: Locator[] = await table.locator("tr").all();
  console.log("Number of rows in a table:", rows.length);
  expect(rows).toHaveLength(4);

  // Verify the CPU load of chrome Browser
  // Read each row and check chrome presene
  let cpuLoad = "";
  for (const row of rows) {
    const processName: string = await row.locator("td").nth(0).innerText();
    if (processName === "Chrome") {
      //cpuLoad= await row.locator('td:has-text ("%")').innerText();
      cpuLoad = await row.locator("td", { hasText: "%" }).innerText();
      console.log("CPU load of Chrome :", cpuLoad);
      break;
    }
  }
  // step: Compare it with value in the yellow label :
  let yellowBoxText: string = await page.locator("#chrome-cpu").innerText();
  console.log("Chrome CPU load from yellow box:", yellowBoxText);

  if (yellowBoxText.includes(cpuLoad)) {
    console.log("Chrome CPU load is equal of yellowBox value");
  } else {
    console.log("Chrome CPU load is not equal of yellowBox value");
  }

  expect(yellowBoxText).toContain(cpuLoad);

  await page.waitForTimeout(4000);
});
