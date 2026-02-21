import { test, expect, Locator } from "@playwright/test";

test("Autosuggest dropdown", async ({ page }) => {
  await page.goto("https://www.flipkart.com/");

  const searchBox: Locator = page.locator("input[name='q']");
  await searchBox.fill("smart"); // search text

  await page.waitForTimeout(5000);

  // get all the suggested options --> CTRL +SHIFT+ P on dom --> emulate focused page
  const options: Locator = page.locator("ul>li");
  const count = await options.count();
  console.log("Total suggestions: " + count);

  console.log("4th options :", await options.nth(4).innerText());

  // first way
  /*  const allText:string[] =await options.allTextContents()
    
    for(const allOptions of allText)
    {
        console.log("All suggested text :", allOptions )
    } */
  for (let i = 0; i < count; i++) {
    console.log("All options :", await options.nth(i).innerText());
  }

  // select / click on the smartphone option

  for (let i = 0; i < count; i++) {
    const text = await options.nth(i).innerText();
    if (text === "smartphone") {
      options.nth(i).click();
      break;
    }
  }

  await page.waitForTimeout(2000);
});
