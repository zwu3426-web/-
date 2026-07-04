const { test, expect } = require('@playwright/test');

test('opens a page and checks the title', async ({ page }) => {
  await page.setContent(`
    <!doctype html>
    <html>
      <head><title>Browser Automation Demo</title></head>
      <body><h1>Browser Automation Demo</h1></body>
    </html>
  `);

  await expect(page).toHaveTitle(/Browser Automation Demo/);
  await expect(page.getByRole('heading', { name: 'Browser Automation Demo' })).toBeVisible();
});
