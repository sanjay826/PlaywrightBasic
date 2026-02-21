import {test ,expect, Locator} from "@playwright/test";


test("xpath Axes Demo ", async ({ page }) => {

     await page.goto("https://www.w3schools.com/html/html_tables.asp");

     // self axis : Select td element that contains 'Germany'
     // //td[self::td[contains(text(), 'Germany')]]
     // Note:self axis refers to the current node.
     // 
     let tdElement: Locator = page.locator("//td[self::td[contains(text(), 'Germany')]]");
     await expect(tdElement).toBeVisible();

     let tdtextGermany: Locator = page.locator("//td[text()='Germany']/self::td");
        console.log("Text using self axis: " + await tdtextGermany.textContent());

        // parent axis : Get parent <tr> of the Germany cell
        // //td[text()='Germany']/parent::tr
        let parentTr: Locator = page.locator("//td[text()='Germany']/parent::tr");
        await expect(parentTr).toContainText("Alfreds Futterkiste Maria Anders Germany");
        console.log("Parent row text: " + await parentTr.textContent());

        // 3. child axis : Get all <td> children of second tr of the table
        const fourthRowCells: Locator = page.locator("//table[@id='customers']/tbody/tr[4]/child::td");
        const cellCount: number = await fourthRowCells.count();
        console.log("No of cells in fourth row: " + cellCount);
        expect(cellCount).toBe(3);

        // 4. ancestor axis : Get the ancestor table of the td element containing 'Austria'
        const ancestorTable: Locator = page.locator("//td[text()='Austria']/ancestor::table");
        await expect(ancestorTable).toHaveAttribute("id", "customers"); 
        console.log("Ancestor table id: " + await ancestorTable.getAttribute("id"));

        // 5. descendant axis : Get all descendant td elements of the table
        const descendantTds: Locator = page.locator("//table[@id='customers']/descendant::td");
        const tdCount: number = await descendantTds.count();
        console.log("No of td elements in the table: " + tdCount);
        await expect(descendantTds).toHaveCount(tdCount);
        // print all td texts
        let allTdTexts: string[] = await descendantTds.allTextContents();
        for (let tdText of allTdTexts) {
            console.log("td text: " + tdText);
        }

        // 6;following axis : Get the <td> that comes after Germany in document order. 
        const followingTd: Locator = page.locator("//td[text()='Germany']/following::td[1]");
        console.log("Following td text after Germany: " + await followingTd.textContent());
        await expect(followingTd).toContainText("Centro comercial Moctezuma");

        // 7. Following-sibling axis : get <td> to the right of 'Germany'
        const rightSiblingTd: Locator = page.locator("//td[text()='Maria Anders']/following-sibling::td");
        await expect(rightSiblingTd).toHaveCount(1);
        console.log("Right sibling td text: " + await rightSiblingTd.textContent());

        // 8. preceding axis : Get the <td> that comes before Germany in document order
        const precedingCell: Locator = page.locator("//td[text()='Germany']/preceding::td[1]");
        console.log("Preceding td text before Germany: " + await precedingCell.textContent());
        await expect(precedingCell).toContainText("Maria Anders");

        // 9. preceding-sibling axis : get <td> to the left of 'Germany'
        const leftSiblingTd: Locator = page.locator("//td[text()='Germany']/preceding-sibling::td");
        await expect(leftSiblingTd).toHaveCount(2);
        console.log("Left sibling td text: " + await leftSiblingTd.allTextContents());
        await expect(leftSiblingTd.nth(0)).toHaveText("Alfreds Futterkiste");
        await expect(leftSiblingTd.nth(1)).toHaveText("Maria Anders");


        



})