import { test, expect } from "@playwright/test";

// syntax :

/* test("titile" ,()=>{

    
}) */

// fixture : fixture is nothing but global variabble : page , browser
test("Verify the page title", async ({ page }) => {
  await page.goto("http://www.automationpractice.pl/index.php");

  let tittle: string = await page.title();
  console.log("Title:", tittle);

  await expect(page).toHaveTitle("My Shop");
});
