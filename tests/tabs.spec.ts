import{test,expect,chromium}from "@playwright/test";


test('handle tabs' ,async ()=>{

   const browser = await chromium.launch();
   const context = await browser.newContext();
   

   // Creating 2 page 
   const parentpage =await context.newPage();
   await parentpage.goto('https://testautomationpractice.blogspot.com/');

   //context.waitForEvent('page'); // pending , fullfilled ,reject
   // parentpage.locator("button:has-text('New Tab')").click() // open new tab 

   const [childpage] =await Promise.all([context.waitForEvent('page'),parentpage.locator("button:has-text('New Tab')").click()]);
   
   // Approach -1 : Switch between pages and get titles 
   const pages =context.pages();
   console.log('No of pages:',pages.length);


   
   

})