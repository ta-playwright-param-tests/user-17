import { type Page } from '@playwright/test';

export abstract class BasePage {
  protected readonly url: string;

  constructor(
    readonly page: Page,
    url: string,
  ) {
    this.url = url;
  }

  async open(): Promise<void> {
    await this.page.goto(this.url);
  }
}
