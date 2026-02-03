import { Page, Locator, expect } from '@playwright/test';
import { WebActions } from './WebActions';

export class AmazonHomePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly resultLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByRole('searchbox', { name: 'Search Amazon' });
    // Use the unique id for the search submit button to avoid strict mode violation
    this.searchButton = page.locator('#nav-search-submit-button');
    this.resultLinks = page.getByRole('link');
  }

  // Dismiss location or language popups if present
  async dismissPopups() {
    // Dismiss location popup
    const locationPopup = this.page.locator('div[role="alertdialog"] button:has-text("Dismiss")');
    if (await locationPopup.isVisible({ timeout: 2000 }).catch(() => false)) {
      await locationPopup.click();
    }
    // Dismiss change address popup
    const changeAddress = this.page.locator('div[role="alertdialog"] button:has-text("Change Address")');
    if (await changeAddress.isVisible({ timeout: 2000 }).catch(() => false)) {
      await changeAddress.click();
    }
    // Dismiss language/country popup
    const langPopup = this.page.locator('button[aria-label*="Change Language"], button[aria-label*="Change Country"]');
    if (await langPopup.isVisible({ timeout: 2000 }).catch(() => false)) {
      await langPopup.click();
    }
  }

  async goto() {
    await this.page.goto('https://www.amazon.com');
    await this.dismissPopups();
  }

  async expectTitle() {
    await expect(this.page).toHaveTitle(/Amazon/);
  }

  async searchProduct(product: string) {
    await this.searchBox.waitFor({ state: 'visible', timeout: 15000 });
    await WebActions.type(this.searchBox, product);
    await WebActions.click(this.searchButton);
    // Wait for results page to load
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectResultsContain(text: string) {
    // Wait for at least one result link containing the text (case-insensitive)
    const result = this.resultLinks.filter({ hasText: new RegExp(text, 'i') }).first();
    await expect(result).toBeVisible({ timeout: 15000 });
  }
}