/*

Locator :   Identify the element on the page 
DOM : Document Object Model.

1. page.getByAltText() to locate an element, usually image, by its text alternative.
2. page.getByText() to locate by text content.
3. page.getByRole() to locate by explicit and implicit accessibility attributes.
4. page.getByLabel() to locate a form control by associated label's text.
5. page.getByPlaceholder() to locate an input by placeholder.
6. page.getByTitle() to locate an element by its title attribute.
7. page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

*/

import { test, expect, Locator } from "@playwright/test";

test("Verify Playwright Locators", async ({ page }) => {
 await page.goto("https://demo.nopcommerce.com/");

  // 1. page.getByAltText() to locate an element, usually image, by its text alternative.
  const logo: Locator = page.getByAltText("nopCommerce demo store"); 
  await expect(logo).toBeVisible();

/* 
2. page.getByText() : 
- Find an element by the text it contains . You can match by a substring , exact string or regular expression 
- Locate by visible text 
- Use this locator to find non interactive elements like div, span, p, etc 
- for interactive  elements like button , a input , etc use role locators 
*/

 /* const text : Locator = page.getByText("Welcome to our store");
 await expect(text).toBeVisible(); */
 //await expect(page.getByText("Welcome to our store")).toBeVisible(); //provided full string / full text
 //await expect(page.getByText("Welcome to")).toBeVisible(); // provided substring / partial text
 await expect(page.getByText(/Welcome\s+To\s+Our\s+Store/i)).toBeVisible(); // regular expression

 //3. page.getByRole() - locating by role 
 /*
 - Role Locators includes buttons , checkboxes, headings , links , list , tables and many more
   and follow W3C specification for ARIA role. 
   Prefer for interactive elements like buttons, checkbox , links, lists , headings , table etc. 
 */
  await page.getByRole("link",{name :'Register'}).click();
  await expect(page.getByRole("heading",{name :'Register'})).toBeVisible();
  
  // 4. page.getByLabel() :
  /*
  - Locate from control by label's text
  - When to use : Ideal from fields with visible labels 
  */
  await page.getByLabel("First name:").fill("Sanjay");
  await page.getByLabel("Last name:").fill("Kumar");
  await page.getByLabel("Email:").fill("test@gmail.com");

  //5.  page.getByPlaceholder() -Finds element with a given placeholder text.
  // Best for inputs without a lebal but having a placeholder 

  await page.getByPlaceholder("search store").fill('Apple mac pro');
  




  
  


});
