import { expect, test } from '../fixtures/fixtures';

/**
 * TASK 2 — Menu display
 *
 * Problem: only two cards are asserted.
 * Goal: for every drink in the catalog, check name and formatted price.
 *
 * See README → Task 2.
 */

test.describe('Menu display', () => {
  test('should display Espresso card with correct price', async ({ menuPage }) => {
    // TODO: parameterize
    await menuPage.cup.expectVisible('Espresso');
    await expect(menuPage.page.getByRole('heading', { name: 'Espresso $10.00' })).toBeVisible();
  });

  test('should display Cappuccino card with correct price', async ({ menuPage }) => {
    // TODO: remove after parameterization
    await menuPage.cup.expectVisible('Cappuccino');
    await expect(menuPage.page.getByRole('heading', { name: 'Cappuccino $19.00' })).toBeVisible();
  });
});
