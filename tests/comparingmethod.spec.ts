import { test, expect, Locator } from "@playwright/test";

test("Comparing Method", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  const products: Locator = page.locator(".product-title");

  //1. innerTex() vs textcontent()

  // innerTex() :extract the plan text. Eliminate whitespace and line break

  //  textcontent() : extract hidden element , include extra whitespaces, line break etc


  /* console.log(await products.nth(1).innerText());
    console.log(await products.nth(1).textContent()); */

  // const count = await products.count();
  /*
  for (let i = 0; i < count; i++) {
     const produtName:string =await products.nth(i).innerText(); 
        console.log(produtName);
    const produtName: string | null = await products.nth(i).textContent(); 
    console.log(await produtName?.trim());
  }
 */

  // 2. allinnerText() Vs allTextContent()
  //console.log("****Comparing allInnertext() Vs allTextContent()*******");
  /* const productName:string[] = await products.allInnerTexts();
  console.log("Product Names captured by allInnertext():",productName); */

  /* const productName:string[] = await products.allTextContents();
  console.log("Product Names captured by allInnertext():",productName);

  const productNamestrimmed: string[] =productName.map(text=>text.trim());
  console.log('Product name after trimmed',productNamestrimmed ); */

  //3. all(); - convert Locator ---> Locator[]
 // return array of locator
 // Return array of locator (Store locators of product)/ convert locator to array of locators(for iteration)

  const productLocators:Locator[] =await products.all();
  console.log(productLocators);
  console.log(await productLocators[1].innerText());

  // for of loop
  /* for(let productloc of productLocators)
  {
       console.log(await productloc.allInnerTexts());
  } */

    // for in loop
      for(let i in productLocators)
  {
       console.log(await productLocators[i].innerText());
  }


});
