import { expect, type Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class Header extends BaseComponent {
  readonly menuLink = this.page.getByRole('link', { name: 'Menu page' });
  readonly cartLink = this.page.getByRole('link', { name: 'Cart page' });
  readonly githubLink = this.page.getByRole('link', { name: 'GitHub page' });

  constructor(page: Page) {
    super(page);
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async expectCartCount(count: number): Promise<void> {
    await expect(this.cartLink).toHaveText(`cart (${count})`);
  }
}
