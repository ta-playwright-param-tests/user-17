import { CartPage } from '../../src/pages/CartPage';
import { test } from '../fixtures/fixtures';

/**
 * TASK 3 — Cart total
 *
 * Problem: separate tests for separate combinations.
 * Goal: parameterize via CART_COMBINATIONS for two scenarios —
 *   (A) total on the menu, (B) line items + total on the cart page.
 *
 * Note: menuPage + cartPage fixtures conflict on navigation when used together.
 *
 * See README → Task 3.
 */

test.describe('Cart total', () => {
  test('should calculate total for Espresso', async ({ menuPage }) => {
    // TODO: parameterize
    await menuPage.addCoffee('Espresso');
    await menuPage.expectTotal(10);
  });

  test('should calculate total for Espresso + Mocha', async ({ menuPage }) => {
    // TODO: remove after parameterization
    await menuPage.addCoffees(['Espresso', 'Mocha']);
    await menuPage.expectTotal(18);
  });

  test('should show items on cart page', async ({ menuPage }) => {
    // TODO: parameterize
    await menuPage.addCoffee('Flat_White');
    await menuPage.header.openCart();

    const cartPage = new CartPage(menuPage.page);
    await cartPage.expectItemVisible('Flat_White');
    await cartPage.expectTotal(18);
  });
});
