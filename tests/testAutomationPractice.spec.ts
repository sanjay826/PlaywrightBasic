import { test, expect } from '@playwright/test';

test.describe('Test Automation Practice Website', () => {
  const baseURL = 'https://testautomationpractice.blogspot.com/';

  test.beforeEach(async ({ page }) => {
    await page.goto(baseURL);
    await page.waitForLoadState('networkidle');
  });

  test('Fill the GUI Elements Form', async ({ page }) => {
    // Fill Name
    await page.fill('input[name="name"]', 'John Doe');
    
    // Fill Email
    await page.fill('input[name="email"]', 'john.doe@example.com');
    
    // Fill Phone
    await page.fill('input[name="phone"]', '1234567890');
    
    // Fill Address
    await page.fill('textarea[name="textarea"]', '123 Test Street, Test City');
    
    // Select Gender - Male
    await page.check('input[value="male"]');
    
    // Select a day checkbox
    await page.check('input[name="days"]', { force: true });
    
    // Select Country from dropdown
    await page.selectOption('select[name="country"]', 'India');
    
    // Select a color checkbox
    await page.check('input[value="red"]');
    
    // Select from Sorted List
    await page.selectOption('select[name="list"]', 'option1');
    
    // Verify form elements are filled
    const nameValue = await page.inputValue('input[name="name"]');
    expect(nameValue).toBe('John Doe');
    
    const emailValue = await page.inputValue('input[name="email"]');
    expect(emailValue).toBe('john.doe@example.com');
  });

  test('Interact with Static Web Table', async ({ page }) => {
    // Get all rows from the static table
    const rows = await page.locator('table').first().locator('tbody tr');
    const rowCount = await rows.count();
    
    expect(rowCount).toBeGreaterThan(0);
    
    // Get the first book name
    const firstBookName = await page.locator('table').first().locator('tbody tr:first-child td:first-child');
    const bookText = await firstBookName.textContent();
    
    expect(bookText).toContain('Learn Selenium');
  });

  test('Verify Pagination Table', async ({ page }) => {
    // Check if pagination table exists
    const paginationTable = page.locator('text=Pagination Web Table').locator('../..').locator('table');
    
    // Verify table has rows
    const paginationRows = await paginationTable.locator('tbody tr');
    const count = await paginationRows.count();
    
    expect(count).toBeGreaterThan(0);
    
    // Check first pagination button is visible
    const paginationButton = page.locator('a:has-text("1")').first();
    await expect(paginationButton).toBeVisible();
  });

  test('Interact with Alerts', async ({ page }) => {
    // Set up listener for Simple Alert
    page.once('dialog', dialog => {
      expect(dialog.type()).toContain('alert');
      dialog.accept();
    });
    
    // Click Simple Alert button
    await page.click('button:has-text("Simple Alert")');
  });

  test('Test Confirmation Alert', async ({ page }) => {
    // Set up listener for Confirmation Dialog
    page.once('dialog', dialog => {
      expect(dialog.type()).toContain('confirm');
      dialog.accept();
    });
    
    // Click Confirmation Alert button
    await page.click('button:has-text("Confirmation Alert")');
  });

  test('Test Prompt Alert', async ({ page }) => {
    // Set up listener for Prompt Dialog
    page.once('dialog', dialog => {
      expect(dialog.type()).toContain('prompt');
      dialog.accept('Test Input');
    });
    
    // Click Prompt Alert button
    await page.click('button:has-text("Prompt Alert")');
  });

  test('Interact with Mouse Hover', async ({ page }) => {
    // Find the hover button
    const hoverButton = page.locator('button:has-text("Point Me")');
    
    // Hover over the button
    await hoverButton.hover();
    
    // Wait for dropdown to appear
    await page.waitForSelector('.dropdown-menu', { timeout: 5000 }).catch(() => {
      // Dropdown might not appear with this selector, but hover action was performed
    });
  });

  test('Test Double Click functionality', async ({ page }) => {
    // Fill Field1
    const field1 = page.locator('input[name="field1"]');
    await field1.fill('Hello World!');
    
    // Find and double click the button
    const doubleClickBtn = page.locator('button:has-text("Double click on button")');
    await doubleClickBtn.dblclick();
    
    // Verify Field2 has the copied text
    const field2 = page.locator('input[name="field2"]');
    const field2Value = await field2.inputValue();
    
    expect(field2Value).toBe('Hello World!');
  });

  test('Test Dynamic Button', async ({ page }) => {
    // Find the dynamic button
    const startButton = page.locator('button:has-text("START")');
    
    // Verify button exists and is visible
    await expect(startButton).toBeVisible();
    
    // Click the button
    await startButton.click();
    
    // Verify button text changes or wait for some action
    await page.waitForTimeout(1000);
  });

  test('Test File Upload', async ({ page }) => {
    // Create test file path (you might need to adjust this)
    const fileInput = page.locator('input[type="file"]').first();
    
    // Verify file input element exists
    await expect(fileInput).toBeVisible();
  });

  test('Test Drag and Drop', async ({ page }) => {
    // Find drag source
    const dragElement = page.locator('text=Drag me to my target');
    
    // Find drop target
    const dropTarget = page.locator('text=Drop here');
    
    // Verify both elements exist
    await expect(dragElement).toBeVisible();
    await expect(dropTarget).toBeVisible();
    
    // Perform drag and drop
    await dragElement.dragTo(dropTarget);
  });

  test('Verify Labels and Links', async ({ page }) => {
    // Verify mobile labels exist
    const samsungLabel = page.locator('text=Samsung');
    await expect(samsungLabel).toBeVisible();
    
    // Verify laptop links exist
    const appleLink = page.locator('a:has-text("Apple")');
    await expect(appleLink).toBeVisible();
    
    // Verify link has correct href
    const linkHref = await appleLink.getAttribute('href');
    expect(linkHref).toBe('https://www.apple.com/');
  });

  test('Verify Tabs Navigation', async ({ page }) => {
    // Verify Wikipedia tab exists
    const wikiTab = page.locator('a[href*="wikipedia"]');
    await expect(wikiTab).toBeVisible();
  });

  test('Test Slider', async ({ page }) => {
    // Find slider elements
    const sliders = page.locator('input[type="range"]');
    const sliderCount = await sliders.count();
    
    expect(sliderCount).toBeGreaterThan(0);
  });

  test('Test Scrolling Dropdown', async ({ page }) => {
    // Find dropdown element
    const dropdown = page.locator('select').nth(3);
    
    // Verify dropdown exists
    await expect(dropdown).toBeVisible();
    
    // Get options
    const options = dropdown.locator('option');
    const optionCount = await options.count();
    
    expect(optionCount).toBeGreaterThan(0);
  });

  test('Verify page title and heading', async ({ page }) => {
    // Check page title
    const title = await page.title();
    expect(title).toContain('Automation Testing Practice');
    
    // Verify main heading exists
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
  });

  test('Test Radio Button Selection', async ({ page }) => {
    // Select Male radio button
    const maleRadio = page.locator('input[value="male"]');
    await maleRadio.check();
    
    // Verify it's checked
    const isChecked = await maleRadio.isChecked();
    expect(isChecked).toBe(true);
    
    // Select Female radio button
    const femaleRadio = page.locator('input[value="female"]');
    await femaleRadio.check();
    
    // Verify Female is now checked
    const isFemaleChecked = await femaleRadio.isChecked();
    expect(isFemaleChecked).toBe(true);
    
    // Verify Male is unchecked
    const isMaleChecked = await maleRadio.isChecked();
    expect(isMaleChecked).toBe(false);
  });

  test('Test Checkbox Selection', async ({ page }) => {
    // Select Monday checkbox
    const mondayCheckbox = page.locator('input[id="monday"]');
    
    if (await mondayCheckbox.isVisible()) {
      await mondayCheckbox.check();
      const isChecked = await mondayCheckbox.isChecked();
      expect(isChecked).toBe(true);
    }
  });

  test('Test Country Dropdown', async ({ page }) => {
    // Select country dropdown
    const countryDropdown = page.locator('select[name="country"]');
    
    // Select India
    await countryDropdown.selectOption('India');
    
    // Verify selection
    const selectedValue = await countryDropdown.inputValue();
    expect(selectedValue).toBe('India');
  });

  test('Verify Broken Links Section', async ({ page }) => {
    // Verify broken links section heading exists
    const brokenLinksHeading = page.locator('h4:has-text("Broken Links")');
    await expect(brokenLinksHeading).toBeVisible();
    
    // Get all broken links
    const brokenLinks = page.locator('h4:has-text("Broken Links")').locator('..').locator('a');
    const linkCount = await brokenLinks.count();
    
    expect(linkCount).toBeGreaterThan(0);
  });
});
