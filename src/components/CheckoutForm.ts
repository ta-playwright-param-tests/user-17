import { expect, type Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class CheckoutForm extends BaseComponent {
  readonly nameInput = this.page.locator('#name');
  readonly emailInput = this.page.locator('#email');
  readonly submitButton = this.page.locator('#submit-payment');
  readonly successMessage = this.page.getByText('Thanks for your purchase');

  constructor(page: Page) {
    super(page);
  }

  async fill(name: string, email: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async expectSuccess(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
  }
}
