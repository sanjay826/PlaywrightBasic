import { test, expect, Locator, Page } from "@playwright/test";

const TABLE_LOCATOR = "table[name='BookTable']";
const EXPECTED_HEADERS = ["BookName", "Author", "Subject", "Price"];

test("static web table - verify table presence and headers", async ({ page }) => {
    // Navigate to the URL
    await page.goto("https://testautomationpractice.blogspot.com/");

    // TC-01: Verify Table Presence & Headers
    const table = page.locator(TABLE_LOCATOR);
    await expect(table).toBeVisible();

    // Validate column headers
    const headers = table.locator("th");
    const headerTexts = await headers.allTextContents();

    expect(headerTexts).toEqual(EXPECTED_HEADERS);
    expect(headers).toHaveCount(EXPECTED_HEADERS.length);

    /* TC-02: Validate Row & Column Count
            Count the total number of rows (excluding header).
            Count the number of columns.
            Expected Result
    */
    const rows:Locator=table.locator("tr");
    const totalRows:Locator[]=await rows.all();
    
    const totalRowsCount: number = await rows.count();
    const dataRowsCount: number = totalRowsCount - 1; // Subtract 1 for header row
    
    console.log("Total Data Rows:", dataRowsCount);
    expect(dataRowsCount).toBe(6);

    for (const row of totalRows.slice(1)) {
        const rowText = await row.innerText();
        console.log(rowText);
    }

    // Print only data of row no. 4 

    console.log("This is 5th row of Data:",await rows.nth(4).innerText());

        



    


});
