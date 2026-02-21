/**
 * Demonstrates the Browser Context API in Playwright.
 * 
 * This test showcases the hierarchy of Playwright's automation objects:
 * - Browser: Represents a browser instance (chromium, firefox, or webkit)
 * - Context: Provides isolated browser sessions, enabling parallel testing of multiple
 *   independent user sessions or application states within the same browser instance
 * - Page: Represents a single tab or popup window within a context
 * 
 * @test Browser context demo
 * @returns {Promise<void>}
 */
 import{test,expect,chromium}from "@playwright/test";

   /*  
    Browser --> context ---> pages
    Browser ---> chromium , firfox, webkit 
    context ---> we can have multiple context for multiple user / app for the same browser provide
                 a way to operate multiple independent browser session
    page - New Tab , pop-up  
    */

 test('Browser context demo', async ()=>{

   const browser = await chromium.launch();
   const context = await browser.newContext();
   

   // Creating 2 page 
   const page1 =await context.newPage();
   const page2 = await context.newPage();
   console.log('No of pages created :',context.pages().length);

   await page1.goto('https://playwright.dev/');
   await expect(page1).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');


   await page2.goto('https://www.selenium.dev/');
   await expect(page2).toHaveTitle('Selenium');

   await page1.waitForTimeout(5000);
   await page2.waitForTimeout(5000);




 });

