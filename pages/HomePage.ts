import { Page, Locator, expect } from '@playwright/test';
import { WebActions } from './WebActions';

export class HomePage {
  readonly page: Page;
  readonly getStartedLink: Locator;
  readonly headingInstallation: Locator;

  constructor(page: Page) {
    this.page = page;
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
    this.headingInstallation = page.getByRole('heading', { name: 'Installation' });
  }

  async goto() {
    await this.page.goto('https://playwright.dev/');
  }

  async clickGetStarted() {
    await WebActions.click(this.getStartedLink);
  }

  async expectTitle() {
    await expect(this.page).toHaveTitle(/Playwright/);
  }

  async expectInstallationHeading() {
    await WebActions.waitForVisible(this.headingInstallation);
    await expect(this.headingInstallation).toBeVisible();
  }
}
