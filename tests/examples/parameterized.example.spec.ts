import { expect, test } from '../fixtures/fixtures';

/**
 * Parameterization example on coffee-cart.app
 *
 * Covers header navigation (menu / cart / github), not add-to-cart or checkout —
 * those belong in tests/menu/, tests/cart/, etc.
 *
 * What to notice:
 * 1. Data array (NAV_PAGES) — cases described once.
 * 2. for (... of ...) — one test() template instead of copy-paste.
 * 3. Test title includes a parameter (page.label) for clear reports.
 * 4. menuPage fixture — page is already open; no manual PO construction.
 *
 * Run only this file: npm run test:example
 */

const NAV_PAGES = [
  { linkName: 'Menu page', path: '/', label: 'menu' },
  { linkName: 'Cart page', path: '/cart', label: 'cart' },
  { linkName: 'GitHub page', path: '/github', label: 'github' },
] as const;

test.describe('Example: parameterized navigation @example', () => {
  // Without parameterization you would write three nearly identical test(...) blocks.
  // With parameterization — one template over NAV_PAGES.

  for (const page of NAV_PAGES) {
    test(`opens ${page.label} via header link`, async ({ menuPage }) => {
      await menuPage.page.getByRole('link', { name: page.linkName }).click();

      await expect(menuPage.page).toHaveURL(new RegExp(`${page.path}$`));
      await expect(menuPage.page.getByRole('link', { name: page.linkName })).toHaveAttribute(
        'aria-current',
        'page',
      );
    });
  }
});
