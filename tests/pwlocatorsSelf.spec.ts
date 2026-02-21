import {test ,expect, Locator} from "@playwright/test"

test("Verify all the Locators", async ({page})=>{

    await page.goto("file:///D:/Playwright/Playwright%20Note/Playwright/app.html");

// 1. page.getByAltText() to locate an element, usually image, by its text alternative.
    await expect(page.getByAltText("logo image")).toBeVisible();
// 2. page.getByText() :
    await expect(page.getByText("Locate elements by their text content.")).toBeVisible();
    await expect(page.getByText("Locate elements by their text content.")).toBeVisible();
    await expect(page.getByText("getByRole()")).toBeVisible();
    await expect(page.getByText("Special: Unique text identifier")).toBeVisible();

// 3. page.getByRole() - locating by role 
    await page.getByRole("link",{name : 'link'}).click();
    await expect(page.getByRole("heading", {name :'Playwright Locators Demonstration'})).toBeVisible();

// 4. page.getByLabel() :
    await page.getByLabel("Username:").fill("Sanjay");
    await page.getByLabel("Password").fill("Kumar@12345");
    await page.getByLabel("Your Age:").fill("34");
    await page.getByLabel(" Standard").click();
    await page.getByLabel(" Express").click();
// 5. getByPlaceholder() Locators
    await page.getByPlaceholder("Enter your full name").fill("Sanjay Kumar");
    await page.getByPlaceholder("Phone number (xxx-xxx-xxxx)").fill("7004187984");
    await page.getByPlaceholder("Type your message here...").fill("This is notepad");
    await page.getByPlaceholder("Search products...").fill("Mobile");
    await page.getByPlaceholder("Search products...").click();

// 6. getByTitle() Locators

   await page.getByTitle("Home page link").click();
   await page.getByTitle("HyperText Markup Language").click();
   await expect(page.getByTitle("Tooltip text")).toBeVisible();
   await expect(page.getByTitle("Click to save your changes")).toBeVisible();

// 7. getByTestId() Locators

   await expect(page.getByTestId("profile-name").nth(0)).toBeVisible();
   await expect(page.getByTestId("profile-email")).toBeVisible();
   await expect(page.getByTestId("edit-profile-btn")).toBeVisible();
   await expect(page.getByTestId("product-name").nth(1)).toBeVisible();
   await expect(page.getByTestId("product-price").nth(0)).toBeVisible();

   await expect(page.getByTestId("product-name").nth(2)).toBeVisible();
   await expect(page.getByTestId("product-price").nth(1)).toBeVisible();

   await expect(page.getByTestId("product-name").nth(2)).toBeVisible();
   await expect(page.getByTestId("product-price").nth(2)).toBeVisible();

   await expect(page.getByTestId("nav-home")).toBeVisible();
   await expect(page.getByTestId("nav-products")).toBeVisible();
   await expect(page.getByTestId("nav-contact")).toBeVisible();


   





   








//5. page.getByPlaceholder()




})