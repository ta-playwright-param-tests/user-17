import { test } from '../fixtures/fixtures';

/**
 * TASK 1 — Add to cart
 *
 * Problem: three nearly identical tests.
 * Goal: one parameterized template over the full COFFEES catalog.
 * Check: after add → cart count and total match the selected drink.
 *
 * See README → Task 1.
 */

test.describe('Add to cart', () => {
  test('should add Espresso to cart', async ({ menuPage }) => {
    // TODO: parameterize
    await menuPage.addCoffee('Espresso');
    await menuPage.header.expectCartCount(1);
    await menuPage.expectTotal(10);
  });

  test('should add Mocha to cart', async ({ menuPage }) => {
    // TODO: remove after parameterization
    await menuPage.addCoffee('Mocha');
    await menuPage.header.expectCartCount(1);
    await menuPage.expectTotal(8);
  });

  test('should add Americano to cart', async ({ menuPage }) => {
    // TODO: remove after parameterization
    await menuPage.addCoffee('Americano');
    await menuPage.header.expectCartCount(1);
    await menuPage.expectTotal(7);
  });
});
