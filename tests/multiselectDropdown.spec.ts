import{test, expect, Location, Locator}from'@playwright/test';

test("Multi Select Dropdown Test",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    //1. Select option from dropdown (4 ways)
    //await page.locator('#colors').selectOption(['Red','Green','Blue']); // by visible text
    //await page.locator('#colors').selectOption(['red','blue','green']); // by value attribute
    //await page.locator('#colors').selectOption([{index:0},{index:2},{index:3}]); // by index
    await page.locator('#colors').selectOption([{label:'Red'},{label:'Green'},{label:'Blue'}]); // by label

    // check number of options in dropdown(count)
    const dropdownOptions :Locator = page.locator("#colors>option");
    await expect(dropdownOptions).toHaveCount(7);   

    // check an option is present in dropdown
    const optiontext :string[] = (await dropdownOptions.allTextContents()).map(text => text.trim());
    console.log(optiontext);
    expect(optiontext).toContain("Green");

    // 2. Get selected option from dropdown
    const selectedOptions :string[] = await page.locator('#colors').evaluate((element) => {
        return Array.from((element as HTMLSelectElement).selectedOptions).map(option => option.value);

    // 3. print all options from dropdown
    for(const option of optiontext){
        console.log(option);   
    } 
    });




    
    await page.waitForTimeout(4000);

        
        
    });
