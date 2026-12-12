
import { test, expect } from '@playwright/test';

test('launch playwright web', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
  // await test 
  //await newsd my testfff
});


