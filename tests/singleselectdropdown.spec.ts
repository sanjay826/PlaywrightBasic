import{test, expect, Location, Locator}from'@playwright/test';

test("Single Select Dropdown Test",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    //1. Select option from dropdown (4 ways)

    // await page.locator("#country").selectOption("India"); //by visible text`
    //await page.locator("#country").selectOption({value:'india'}); // by value attribute
    // await page.locator("#country").selectOption({index:3}); // by index
    await page.locator("#country").selectOption({label:'Canada'}); // by label

    // check number of options in dropdown(count)
    const dropdownOptions :Locator = await page.locator("#country>option");
    await expect(dropdownOptions).toHaveCount(10);

    // check an option is present in dropdown
    /* const options = (await dropdownOptions.allTextContents()).map(t => t.trim());
    console.log(options);
    expect(options).toContain("India"); */

    const optiontext :string[] = (await dropdownOptions.allTextContents()).map(text => text.trim());
    console.log(optiontext);
    expect(optiontext).toContain("India");

    // 2. Get selected option from dropdown
    const selectedOption :string = await page.locator("#country").inputValue();
    console.log("Selected option value: "+selectedOption);
    expect(selectedOption).toBe("canada");

    // 3. print all options from dropdown
    for(const option of optiontext){
        console.log(option);
    }

    await page.waitForTimeout(4000);

        
        
    });
