
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('has title', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.expectTitle();
});

test('get started link', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.clickGetStarted();
  await homePage.expectInstallationHeading();
});
