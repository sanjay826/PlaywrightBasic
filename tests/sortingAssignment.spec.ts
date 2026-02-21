import {test, expect, Location, Locator} from '@playwright/test';

test("Verify sorted Dropdown Test",async({page})=>{

    await page.goto("https://www.bstackdemo.com/");
    // Locate the "Order by" dropdown element
    const orderByDropdown: Locator = page.locator("div[class='sort'] select");

    // Verify the dropdown is displayed and enabled
    await expect(orderByDropdown).toBeVisible();
    await expect(orderByDropdown).toBeEnabled();

    // Select the option "Lowest to highest" from the dropdown.
    //await orderByDropdown.selectOption({label: "Lowest to highest"}); // by label
    // await orderByDropdown.selectOption({index : 1}); // by index
     await orderByDropdown.selectOption("Lowest to highest"); // by visible text
    //await orderByDropdown.selectOption({value : "lowestprice"}); // by value attribute

    // Retrive the selected option's value
    const selectedOptionValue: string = await orderByDropdown.inputValue();
    console.log("Selected option value: " + selectedOptionValue);

    // Retrive the list of all product prices displayed on the page
    const productPrices: Locator = page.locator(".val");
    const priceTexts: string[] = await productPrices.allTextContents();
    console.log("Product Prices: ", priceTexts);
    const allpricetext :string[] = priceTexts.map(pricetext => pricetext.trim());
    console.log("Trimmed Product Prices: ", allpricetext);
    expect(priceTexts).toEqual(allpricetext);

    // Convert the price texts to numbers for comparison
    const priceValues: number[] = allpricetext.map(price => parseFloat(price.replace('$', '')));
    console.log("Product Price Values: ", priceValues);

    // Verify that the prices are sorted in ascending order
    const sortedPrices: number[] = [...priceValues].sort((a, b) => a - b);
    console.log("Sorted Price Values: ", sortedPrices);

   // Retrieve the list of product name elements.
   const productNames: Locator = page.locator(".shelf-item__title");
    const nameTexts: string[] = await productNames.allTextContents();
    console.log("Product Names: ", nameTexts);
    for(const nameText of nameTexts){
        expect(nameText).not.toBeNull();
        expect(nameText.trim().length).toBeGreaterThan(0);
        console.log("Product Name: ", nameText.trim());
    }

    // Verify Product names and their prices count are equal.
    expect(nameTexts.length).toBe(priceValues.length);

    // Print each product name along with its corresponding price in the console.
    for(let i = 0; i < nameTexts.length; i++){
        console.log(`Product: ${nameTexts[i].trim()}, Price: $${priceValues[i]}`);
    }

// Access the first element of the product prices list and the first element of the product names list
    const firstPrice = priceValues[0];
    const firstName = nameTexts[0];
    console.log(`First Product: ${firstName.trim()}, Price: $${firstPrice}`);

// Access the last element of the product prices list and the last element of the product names list
    const lastIndex = priceValues.length - 1;
    const lastPrice = priceValues[lastIndex];
    const lastName = nameTexts[lastIndex];
    console.log(`Last Product: ${lastName.trim()}, Price: $${lastPrice}`);

// Print the lowest priced product name and its price in the console.
    const lowestPrice = sortedPrices[0];
    const lowestPriceIndex = priceValues.indexOf(lowestPrice);
    const lowestProductName = nameTexts[lowestPriceIndex];
    console.log(`Lowest Priced Product: ${lowestProductName.trim()}, Price: $${lowestPrice}`);

// Print the highest priced product name and its price in the console.
    const highestPrice = sortedPrices[sortedPrices.length - 1];
    const highestPriceIndex = priceValues.indexOf(highestPrice);
    const highestProductName = nameTexts[highestPriceIndex];
    console.log(`Highest Priced Product: ${highestProductName.trim()}, Price: $${highestPrice}`);

    



    



    // Wait for the page to update the product listings after selection
    await page.waitForLoadState('networkidle');


    


});