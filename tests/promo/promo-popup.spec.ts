import { test } from '../fixtures/fixtures';

/**
 * TASK 5 (optional) — Promo popup
 *
 * Promo appears on every 3rd item (3, 6, 9, ...).
 * Goal: parameterize appearance thresholds and accept / decline actions.
 *
 * See README → Task 5.
 */

test.describe('Promo popup', () => {
  test.fixme('should show promo on 3rd item', async ({ menuPage }) => {
    // TODO: parameterize thresholds
    await menuPage.addCoffees(['Espresso', 'Mocha', 'Americano']);
    await menuPage.promo.expectVisible();
  });

  test.fixme('should accept promo offer', async ({ menuPage }) => {
    // TODO: parameterize accept / decline
    await menuPage.addCoffees(['Espresso', 'Mocha', 'Americano']);
    await menuPage.promo.expectVisible();
    await menuPage.promo.accept();

    // TODO: assert outcome
  });
});
