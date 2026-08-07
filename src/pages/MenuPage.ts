import { expect, type Page } from '@playwright/test';
import { type CoffeeId } from '../constants/coffees';
import { totalPriceFormatStr } from '../common/helpers/priceFormat';
import { CheckoutForm } from '../components/CheckoutForm';
import { Cup } from '../components/Cup';
import { Header } from '../components/Header';
import { Promo } from '../components/Promo';
import { BasePage } from './BasePage';

export class MenuPage extends BasePage {
  readonly header: Header;
  readonly cup: Cup;
  readonly promo: Promo;
  readonly checkout: CheckoutForm;
  readonly checkoutButton = this.page.getByTestId('checkout');
  readonly paymentDetailsHeading = this.page.getByRole('heading', { name: 'Payment details' });

  constructor(page: Page) {
    super(page, '/');
    this.header = new Header(page);
    this.cup = new Cup(page);
    this.promo = new Promo(page);
    this.checkout = new CheckoutForm(page);
  }

  async addCoffee(id: CoffeeId): Promise<void> {
    await this.cup.add(id);
  }

  async addCoffees(ids: CoffeeId[]): Promise<void> {
    for (const id of ids) {
      await this.addCoffee(id);
    }
  }

  async openCheckout(): Promise<void> {
    await this.checkoutButton.click();
    await expect(this.paymentDetailsHeading).toBeVisible();
  }

  async expectTotal(total: number): Promise<void> {
    await expect(this.checkoutButton).toHaveText(totalPriceFormatStr(total));
  }
}
