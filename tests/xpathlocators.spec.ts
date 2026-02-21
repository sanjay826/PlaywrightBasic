import { test, expect, Locator } from "@playwright/test";

test("Verify XPath selctor", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  //. Absolute XPath with verify logo

  const logo: Locator = page.locator(
    "xpath=/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]"
  );
  await expect(logo).toBeVisible();

  // 2. Relative XPath with tag and id attribute
  const searchbox: Locator = page.locator("//input[@id='small-searchterms']");
  await expect(searchbox).toBeVisible();
  await searchbox.fill("T-shirt");

  // Xpath with contains() function
  const products: Locator = page.locator("//h2/a[contains(@href,'computer')]");
  const productCount: number = await products.count();
  console.log("No of Computer products : " + productCount);
  expect(productCount).toBeGreaterThan(1);

  // console.log(await products.textContent()); Error: strict mode violation
  console.log(
    "First Computer related Product :",
    await products.first().textContent()
  );
  console.log(
    "Last Computer related Product :",
    await products.last().textContent()
  );
  console.log(
    "Third Computer related Product :",
    await products.nth(3).textContent()
  );

  let allProductsText: string[] = await products.allTextContents();

  console.log("List of Computer Products:" + allProductsText);

  for (let pt of allProductsText) {
    console.log("Product Name : " + pt);
  }


  // xpath with starts-with() function = //h2/a[starts-with(@href,'/build')]

    const buildingProduct: Locator = page.locator("//h2/a[starts-with(@href,'/build')]");
    const buildingProductCount: number = await buildingProduct.count();
    expect(buildingProductCount).toBeGreaterThan(0);

    //Xpath with text() function = //a[text()='Register'] 
    // //a[normalize-space()='Register']
    const registerLink: Locator = page.locator("//a[text()='Register']");
    await expect(registerLink).toBeVisible();


    // Xpath with last() function = (//input[@type='text'])[last()]
    // This locator will find the last text input field on the page
    // //div[@class='column follow-us']//li[last()] - last element of the list
    // //div[@class='column follow-us']//li(1); - with index
    // //div[@class='column follow-us']//li[position()=1] - with position
    const lastTextInput: Locator = page.locator("//div[@class='column follow-us']//li[last()]");
    await expect(lastTextInput).toBeVisible();
    console.log("text content of last element:", await lastTextInput.textContent());

    // position() function
    const ThirdFollowUsLink: Locator = page.locator("//div[@class='column follow-us']//li[position()=3]");
    await expect(ThirdFollowUsLink).toBeVisible();
    console.log("Third follow us link text:", await ThirdFollowUsLink.textContent());
});
