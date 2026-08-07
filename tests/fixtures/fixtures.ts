import { test as base } from '@playwright/test';
import { type CoffeeId, COFFEES } from '../../src/constants/coffees';
import { CartPage } from '../../src/pages/CartPage';
import { MenuPage } from '../../src/pages/MenuPage';

export type CoffeeCartFixtures = {
  /** Menu page already opened at baseURL */
  menuPage: MenuPage;
  /** Cart page already opened */
  cartPage: CartPage;
  /** Custom fixture: ensures an empty cart before the test */
  emptyCart: void;
  /** Custom fixture: adds one drink and returns its id */
  singleCoffeeInCart: CoffeeId;
  /** Custom fixture: drink catalog for parameterization */
  coffeeCatalog: typeof COFFEES;
};

export const test = base.extend<CoffeeCartFixtures>({
  menuPage: async ({ page }, use) => {
    const menuPage = new MenuPage(page);
    await menuPage.open();
    await use(menuPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await cartPage.open();
    await use(cartPage);
  },

  emptyCart: [
    async ({ page, menuPage }, use) => {
      await page.goto('/cart');
      const cartPage = new CartPage(page);
      const cartText = await cartPage.header.cartLink.textContent();

      if (cartText !== 'cart (0)') {
        await page.evaluate(() => localStorage.clear());
      }

      await menuPage.open();
      await use();
    },
    { auto: true },
  ],

  singleCoffeeInCart: async ({ menuPage }, use) => {
    const coffeeId: CoffeeId = 'Espresso';
    await menuPage.addCoffee(coffeeId);
    await menuPage.header.expectCartCount(1);
    await use(coffeeId);
  },

  coffeeCatalog: async ({}, use) => {
    await use(COFFEES);
  },
});

export { expect } from '@playwright/test';
