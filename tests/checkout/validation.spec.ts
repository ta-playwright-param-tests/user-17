import { test } from '../fixtures/fixtures';

/**
 * TASK 4 — Checkout validation
 *
 * Problem: separate cases without solid assertions.
 * Goal: parameterize via CHECKOUT_VALIDATION_CASES;
 * assert success vs non-success based on shouldSubmit.
 *
 * See README → Task 4.
 */

test.describe('Checkout validation', () => {
  test('should not submit with empty name', async ({ menuPage, singleCoffeeInCart }) => {
    // TODO: parameterize
    void singleCoffeeInCart;

    await menuPage.openCheckout();
    await menuPage.checkout.fill('', 'student@example.com');
    await menuPage.checkout.submit();

    // TODO: assertion
  });

  test('should not submit with invalid email', async ({ menuPage, singleCoffeeInCart }) => {
    // TODO: remove after parameterization
    void singleCoffeeInCart;

    await menuPage.openCheckout();
    await menuPage.checkout.fill('Student', 'not-an-email');
    await menuPage.checkout.submit();

    // TODO: assertion
  });

  test('should submit with valid data', async ({ menuPage, singleCoffeeInCart }) => {
    // TODO: remove after parameterization
    void singleCoffeeInCart;

    await menuPage.openCheckout();
    await menuPage.checkout.fill('Student', 'student@example.com');
    await menuPage.checkout.submit();

    // TODO: assertion
  });
});
