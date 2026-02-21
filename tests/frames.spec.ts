/*
An iframe(short for "Inline frame") is HTML element that allows you to embad another HTML document within 
the current document.

Iframes are commonly used to emabd external content such as video, map or other web pages(as seen here)
web page without affecting the parent document. 
*/

import { test, expect } from "@playwright/test";

test("Frames demo", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");
  // total number of frames present on the page
  const frames = page.frames();
  console.log("Number of Frames :", frames.length);
  // -- approach -- 1 : using page.frame()---
 /*  const frame = page.frame({ url: "https://ui.vision/demo/webtest/frames/frame_1.html",});

  if (frame) {
    //await frame.locator('[name="mytext1"]').fill("Hello Sanjay Kumar");
    await frame.fill("[name='mytext1']", "Hello Kumar");
  } else {
    console.log("Frame is not available");
  }

  await page.waitForTimeout(4000); */
  // Approach 2 : Using frameLocator()--
   const inBox =page.frameLocator('[src="frame_1.html"]').locator("[name='mytext1']");
   await inBox.fill('Kumar Joy');
    await page.waitForTimeout(4000);

});

test.only('Inner/Child Frames demo' ,async ({page})=>{

     await page.goto("https://ui.vision/demo/webtest/frames/");
     const frame3 =page.frame({url : 'https://ui.vision/demo/webtest/frames/frame_3.html'});
    
     if(frame3)
     {
        await  frame3.locator("[name='mytext3']").fill('Sanjay Kumar Yadav');
        const childFrames = frame3.childFrames();
        console.log("Child Frames inside the frame :",childFrames.length);
        const radio = childFrames[0].getByLabel('I am a human');
        await radio.check();
        await expect(radio).toBeChecked();

     }else 
     {
        console.log('Frame is not available');
     }
     
     await page.waitForTimeout(4000);


})


