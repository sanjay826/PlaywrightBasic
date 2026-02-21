/*
    css : (Cascading Style Sheets)

    html+js + css 
    2 types of css 
    1. absulate CSS locator
    2. relative CSS locator 

    tag with id  = tag#id or   #id
    tag with class = tag.class or .class 
    tag with any other attribute=  tag[attribute=value] or [attribute=value]
    tag with class and attribute =  tag[attribute=value] or [attribute=value]

    page.lcator(css/xpath)

*/

import {test,expect, Locator} from "@playwright/test";

test("Verify CSS selctor", async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

    // tag#id
    await expect(page.locator("input#small-searchterms")).toBeVisible();
    const searchbox:Locator = page.locator("input#small-searchterms");
    await searchbox.fill("T-shirt");

    // tag.class or .class 
    // 1. click on Register link
    await page.locator("a.ico-register").click();
    
    // Verify Register page is displayed
    await expect(page.getByRole("heading",{name:"Register"})).toBeVisible();

    // Please select gender radio button
    //await page.getByRole('radio', { name: 'Male' }).click();
    // tag[attribute=value] or [attribute=value]

    await page.locator("[value=M]").click();
    await page.getByLabel("First name:").fill("Sanjay"); 
    await page.getByLabel("Last name:").fill("Kumar");
    await page.getByLabel("Email:").fill("sonardih1@gmail.com");

    await page.locator("[for='Password']").fill("Test@1234");
    await page.locator("[for='ConfirmPassword']").fill("Test@1234");
    await page.locator("#register-button").click();

    await expect(page.locator("div.result")).toHaveText("Your registration completed");
    

    await page.waitForTimeout(5000);






    // 

    






});