import { test, expect, Locator } from "@playwright/test";

test("Find the Memory Size of Firefox process", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const table = page.locator("#taskTable");
  const headers = await table.locator("th").allTextContents();
  const memoryColIndex = headers.findIndex((h) => h.includes("Memory"));

  // Find the row containing "Firefox"
  const firefoxRow = table.locator("tr", { hasText: "Firefox" });

  // Get the memory size cell directly
  const memorySize = await firefoxRow
    .locator("td")
    .nth(memoryColIndex)
    .innerText();
  console.log(memorySize);

  expect(memorySize).toContain("MB");
});

test("Verify the System  CPU useage percentage", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  const table = page.locator("#taskTable");

  const headers = await table.locator("th").allInnerTexts();
  const diskColms = headers.findIndex((h) => h.includes("Disk"));

  const systemRow = table.locator("tr", { hasText: "System" });

  const systemDiskValue = await systemRow
    .locator("td")
    .nth(diskColms)
    .innerText();
  console.log("System Disk value :", systemDiskValue);

  expect(systemDiskValue).toContain("MB/s");
});

test("Verify the Internet Explorer Netowrk value", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  const table = page.locator("#taskTable");

  const headers = await table.locator("th").allInnerTexts();
  const networktext = headers.findIndex((h) => h.includes("Network"));

  const ieExp = table.locator("tr", { hasText: "Internet Explorer" });
  const networkStrainghtOfIexp = await ieExp
    .locator("td")
    .nth(networktext)
    .innerText();
  console.log(
    "Internet Exploror network strainght is :",
    networkStrainghtOfIexp,
  );
  expect(networkStrainghtOfIexp).toContain("Mbps");
});

test("Verify the Chrome Disk values", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const table = page.locator("#taskTable");
    const headers =table.locator("th").allInnerTexts();
    const diskColms = (await headers).findIndex(h =>h.includes("Disk "));

    const chromeRow = table.locator("tr",{hasText:"Chrome"});

    const chromeDiskValue =await  chromeRow.locator("td").nth(diskColms).innerText();

    console.log("Chrome Disk value is :",chromeDiskValue);

    expect(chromeDiskValue).toContain("MB/s");




    
})