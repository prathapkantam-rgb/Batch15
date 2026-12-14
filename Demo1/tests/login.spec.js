import { test, expect } from '@playwright/test';

test('This is Login', async ({ page }) => {
  await page.goto('https://playwrightlabs.com/practice/login.html');

  await page.locator('#username').fill('admin');
});