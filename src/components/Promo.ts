import { expect, type Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class Promo extends BaseComponent {
  readonly dialog = this.page.getByText('Add to the cart?');
  readonly yesButton = this.page.getByRole('button', { name: 'Yes' });
  readonly noButton = this.page.getByRole('button', { name: 'No' });

  constructor(page: Page) {
    super(page);
  }

  async expectVisible(): Promise<void> {
    await expect(this.dialog).toBeVisible();
  }

  async accept(): Promise<void> {
    await this.yesButton.click();
  }

  async decline(): Promise<void> {
    await this.noButton.click();
  }
}
