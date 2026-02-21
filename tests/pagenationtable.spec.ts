import { test, expect, Locator, Page } from "@playwright/test";

test("Read data from all the table", async ({ page }) => {
  await page.goto(
    "https://datatables.net/examples/advanced_init/length_menu.html",
  );
  let hasmorepages = true;

  while (hasmorepages) {
    const rows: Locator[] = await page.locator("#example tbody tr").all();
    for (const row of rows) {
      console.log(await row.innerText());
    }
    await page.waitForTimeout(3000);
    // page.getByRole('link', { name: 'Next' })
    // button[aria-label='Next']
    // [aria-controls='example']:has-text("›")
    // button[aria-controls='example']:nth-child(9)

    const nextbutton: Locator = page.locator("button[aria-label='Next']");
    const isDisabled = await nextbutton.getAttribute("class");
    if (isDisabled?.includes("disabled ")) {
      hasmorepages = false;
    } else {
      await nextbutton.click();
    }
  }
});

test("Filter the rows count", async ({ page }) => {
  await page.goto(
    "https://datatables.net/examples/advanced_init/length_menu.html",
  );

  const dropdown: Locator = page.locator("#dt-length-0");
  await dropdown.selectOption({ label: "25" });

  //Approch-1
  const rows = await page.locator("#example tbody tr").all();
  expect(rows.length).toBe(25);

  //Approch-2
  const rows2 = page.locator("#example tbody tr");
  expect(rows2).toHaveCount(25);
});

test("Search for spacific data in a table", async ({ page }) => {
  await page.goto(
    "https://datatables.net/examples/advanced_init/length_menu.html",
  );

  const searchBox: Locator = page.locator("#dt-search-0");

  await searchBox.fill("Bruno Nash");
  
  await page.waitForTimeout(4000);
  const rows = await page.locator("#example tbody tr").all();
  if (rows.length >= 1) {
    let matchfound = false;
    for (const row of rows) {
      const text = await row.innerText();
      if (text.includes("Bruno Nash")) {
        console.log("Record exist-found");
        matchfound = true;
        break;
      }
    }
    // expect(matchfound).toBe(true);
      expect(matchfound).toBeTruthy();
  } else {
    console.log("No rows found with search text");
  }
  await page.waitForTimeout(4000);
});






test("Read data from all the table option 2", async ({ page }) => {
  await page.goto(
    "https://datatables.net/examples/advanced_init/length_menu.html",
  );

  const tableRows = page.locator("#example tbody tr");
  const nextButton = page.locator('button[aria-label="Next"]');
  let totalRowsRead = 0;
  while (true) {
    const rowsCount = await tableRows.count();
    expect(rowsCount).toBeGreaterThan(0);
    for (let i = 0; i < rowsCount; i++) {
      const rowText = await tableRows.nth(i).innerText();
      console.log(rowText);
      expect(rowText.trim().length).toBeGreaterThan(0);
      totalRowsRead++;
    }

    if (await nextButton.isDisabled()) break;
    await nextButton.click();
  }
});


async function expectRowPresent(page: Page, text: string) {
  const rows = page.locator("#example tbody tr", { hasText: text });
  await expect(rows).toHaveCount(1);
}

test.only("Search for specific data in a table", async ({ page }) => {
  await page.goto(
    "https://datatables.net/examples/advanced_init/length_menu.html"
  );

  await page.locator("#dt-search-0").fill("Cedric Kelly");
  await expectRowPresent(page, "Cedric Kelly");
});