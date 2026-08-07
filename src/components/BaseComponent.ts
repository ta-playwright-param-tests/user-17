import { type Locator, type Page } from '@playwright/test';

export abstract class BaseComponent {
  constructor(protected readonly page: Page) {}

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }
}
