import { test, expect } from '@playwright/test';

test.describe('Test Automation Practice Website', () => {
  const baseURL = 'https://testautomationpractice.blogspot.com/';

  // Verify the Logo 
test('should display the logo', async ({ page }) => {
    await page.goto(baseURL);
    const logo = page.locator('img[alt="Automation Testing"]');
    await expect(logo).toBeVisible();
});

});