import { expect, type Page } from '@playwright/test';
import { type CoffeeId, COFFEE_BY_ID } from '../constants/coffees';
import { totalPriceFormatStr } from '../common/helpers/priceFormat';
import { Header } from '../components/Header';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly header: Header;
  readonly emptyMessage = this.page.getByText('No coffee, go add some.');
  readonly totalLabel = this.page.getByTestId('checkout');

  constructor(page: Page) {
    super(page, '/cart');
    this.header = new Header(page);
  }

  lineItem(id: CoffeeId) {
    return this.page.getByRole('listitem').filter({
      hasText: COFFEE_BY_ID[id].name,
    });
  }

  async expectEmpty(): Promise<void> {
    await expect(this.emptyMessage).toBeVisible();
  }

  async expectItemVisible(id: CoffeeId): Promise<void> {
    await expect(this.lineItem(id)).toBeVisible();
  }

  async expectTotal(total: number): Promise<void> {
    await expect(this.totalLabel).toHaveText(totalPriceFormatStr(total));
  }
}
