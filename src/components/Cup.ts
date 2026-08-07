import { expect, type Page } from '@playwright/test';
import { type CoffeeId } from '../constants/coffees';
import { BaseComponent } from './BaseComponent';

export class Cup extends BaseComponent {
  constructor(page: Page) {
    super(page);
  }

  cupLocator(id: CoffeeId) {
    return this.page.getByTestId(id);
  }

  async add(id: CoffeeId): Promise<void> {
    await this.cupLocator(id).click();
  }

  async expectVisible(id: CoffeeId): Promise<void> {
    await expect(this.cupLocator(id)).toBeVisible();
  }
}
