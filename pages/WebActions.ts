 
import { Locator } from '@playwright/test';

export class WebActions {
  static async click(element: Locator) {
    await element.click();
  }

  static async doubleClick(element: Locator) {
    await element.dblclick();
  }

   static async pressEnter(element: Locator) {
    await element.press('Enter');
  }
  
  static async rightClick(element: Locator) {
    await element.click({ button: 'right' });
  }

  static async hover(element: Locator) {
    await element.hover();
  }

  static async scrollToElement(element: Locator) {
    await element.scrollIntoViewIfNeeded();
  }

  static async selectOptionByValue(element: Locator, value: string | string[]) {
    await element.selectOption(value);
  }

  static async selectOptionByLabel(element: Locator, label: string | string[]) {
    if (Array.isArray(label)) {
      await element.selectOption(label.map(l => ({ label: l })));
    } else {
      await element.selectOption({ label });
    }
  }

  static async selectOptionByIndex(element: Locator, index: number | number[]) {
    if (Array.isArray(index)) {
      await element.selectOption(index.map(i => ({ index: i })));
    } else {
      await element.selectOption({ index });
    }
  }

  static async check(element: Locator) {
    await element.check();
  }

  static async uncheck(element: Locator) {
    await element.uncheck();
  }

  static async uploadFile(element: Locator, filePath: string | string[]) {
    await element.setInputFiles(filePath);
  }

  static async dragAndDrop(source: Locator, target: Locator) {
    const sourceBox = await source.boundingBox();
    const targetBox = await target.boundingBox();
    if (sourceBox && targetBox) {
      await source.page().mouse.move(
        sourceBox.x + sourceBox.width / 2,
        sourceBox.y + sourceBox.height / 2
      );
      await source.page().mouse.down();
      await source.page().mouse.move(
        targetBox.x + targetBox.width / 2,
        targetBox.y + targetBox.height / 2
      );
      await source.page().mouse.up();
    }
  }

  static async type(element: Locator, text: string) {
    await element.fill(text);
  }

  static async getText(element: Locator): Promise<string> {
    return await element.textContent() ?? '';
  }

  static async isVisible(element: Locator): Promise<boolean> {
    return await element.isVisible();
  }

  static async waitForVisible(element: Locator, timeout = 5000) {
    await element.waitFor({ state: 'visible', timeout });
  }

  // Add more common actions as needed
}
