import { test, expect, Locator } from "@playwright/test";

test("Verify XPath selctor", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  /*  for(let i=0;i<5;i++){

    let button:Locator = page.locator("//button[@class='start' or @class='stop']");
    // let button:Locator = page.locator("//button[contains(@class,'start')]");
    // let button:Locator = page.locator("//button[starts-with(@class,'sta')]");
    // let button:Locator = page.locator("//button[text()='Start']");

    // CSS locator for the same button
    // let button:Locator = page.locator("button.start, button.stop");
    // let button:Locator = page.locator("button[class^='sta']"); // starts-with
    // let button:Locator = page.locator("button[class*='art']"); // contains
    // let button:Locator = page.locator("button:has-text('Start')");   
    // let button:Locator = page.locator("button:has-text('Stop')");
    
    // Usoing playwright text selector getByRole
    // let button:Locator = page.getByRole('button', { name: 'Start' });
    // let button:Locator = page.getByRole('button', { name: 'Stop' });

    
    console.log("Button Text before click: " + await button.textContent());

    await button.click();
    console.log("Button Text after click: " + await button.textContent());

    await page.waitForTimeout(2000);

    } */
  let button: Locator = page.getByRole("button", {name: /START|STOP/});
  for (let i = 0; i < 5; i++) {
    console.log("Button Text before click: " + (await button.textContent()));
    await button.click();
    console.log("Button Text after click: " + (await button.textContent()));
    await page.waitForTimeout(2000);
  }
});
