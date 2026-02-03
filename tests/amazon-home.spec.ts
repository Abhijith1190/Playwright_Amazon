import { test, expect } from '@playwright/test';
import { AmazonHomePage } from '../pages/AmazonHomePage';

test('Should open Amazon.com homepage and verify the page title', async ({ page }) => {
  const amazonHome = new AmazonHomePage(page);
  await amazonHome.goto();
  await amazonHome.expectTitle();
});

test('Should search for "Samsung Fold" and verify search results contain the product', async ({ page }) => {
  const amazonHome = new AmazonHomePage(page);
  await amazonHome.goto();
  await amazonHome.searchProduct('Samsung Fold');
  await amazonHome.expectResultsContain('Samsung Galaxy Z');
});
