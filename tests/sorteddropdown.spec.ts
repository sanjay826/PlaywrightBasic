import{test, expect, Location, Locator}from'@playwright/test';

test("Verify sorted Dropdown Test",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    
 
    const dropdownOptions :Locator = page.locator("#animals>option");
    //const dropdownOptions :Locator = page.locator("#colors>option"); 

    // check an option is present in dropdown
    const optiontext :string[] = (await dropdownOptions.allTextContents()).map(text => text.trim());
    const originalList :string[] = [...optiontext];
    const sortedList :string[] = [...optiontext].sort();
    console.log("Original List: "+originalList);
    console.log("Sorted List: "+sortedList);

    expect(originalList).toEqual(sortedList);
    
    });





        
        