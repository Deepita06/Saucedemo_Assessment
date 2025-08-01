import { expect } from '@playwright/test';

export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.zip = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
    this.finishButton = page.locator('#finish');
    this.successMessage = page.locator('.complete-header'); // e.g. "Thank you for your order!"
  }

  async fillDetails(first, last, zip) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.zip.fill(zip);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  async assertOrderSuccess() {
    await expect(this.successMessage).toHaveText('Thank you for your order!');
  }
}
