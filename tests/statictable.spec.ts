import{test ,expect,Locator} from "@playwright/test";

test("static web table", async ({page})=>{

  await page.goto("https://testautomationpractice.blogspot.com/");

  const table:Locator =page.locator("table[name='BookTable'] tbody");
  await expect(table).toBeVisible();
  // Count number of row in a table
 const rows:Locator= table.locator("tr"); // return all the rows including header
 await expect(rows).toHaveCount(7); // approach 1

 const rowCount: number = await rows.count();
 console.log("Number of rows in a table :",rowCount);
 expect(rowCount).toBe(7); // approach 2

 // 2. Count number of header/columns
 const column :Locator = rows.locator("th");
 await expect(column).toHaveCount(4); // approach -1

 const columnCount = await column.count();
 console.log("Number of columns/headers:",columnCount);
 expect(columnCount).toBe(4); // approach 2 

 // 3. Read all data from 2nd row (index 2 means 3rd row including header)
 const secondRowsCells:Locator = rows.nth(2).locator('td');
 const secondRowsText:string[]= await secondRowsCells.allInnerTexts();
 console.log("2@nd  row all Data :",secondRowsText); // Learn Java', 'Mukesh', 'Java', '500'

 await expect(secondRowsCells).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']);

 console.log("printing 2nd row data....");
 for(const text of secondRowsText)
 {
  console.log("Second row of data:",text);
 }

 // 4. Read all the data from the table (excluding header)
console.log("ll the data from the table .......");
// get all row locators  // all() return array of Locator
const allRowData =await rows.all();

for(let cells of allRowData.slice(1))
{
  const allCells = await cells.locator("td").allInnerTexts();
  console.log("All Row of Table : ",allCells.join('\t'));
}
// 5. Print book names where author is Mukesh
console.log("Books written by Mukesh.....");
const mukeshBooks:string[]=[];
for(let row of allRowData.slice(1))
{
  const cell = await row.locator("td").allInnerTexts();
  const author =cell[1];
  const book=cell[0];
  if(author ==='Mukesh')
  {
     console.log(`${author} \t ${book}`)
     mukeshBooks.push(book);
  }
 
}

expect(mukeshBooks).toHaveLength(2);

// Calculate Total prize of Books :
let totalprice:number=0;
for(let row of allRowData.slice(1))
{
  const cell = await row.locator("td").allInnerTexts();
  const price =cell[3];
  totalprice =totalprice+parseInt(price);
 
}
console.log("Total price:" +totalprice);
expect(totalprice).toBe(7100);





});