export type CoffeeId =
  | 'Espresso'
  | 'Espresso_Macchiato'
  | 'Cappuccino'
  | 'Mocha'
  | 'Flat_White'
  | 'Americano'
  | 'Cafe_Latte'
  | 'Espresso_Con Panna'
  | 'Cafe_Breve';

export interface CoffeeItem {
  id: CoffeeId;
  name: string;
  price: number;
  ingredients: string[];
}

/**
 * Drink catalog — single source of truth for parameterized tests.
 * Prefer this array over hard-coded values in test bodies.
 */
export const COFFEES: CoffeeItem[] = [
  { id: 'Espresso', name: 'Espresso', price: 10, ingredients: ['espresso'] },
  {
    id: 'Espresso_Macchiato',
    name: 'Espresso Macchiato',
    price: 12,
    ingredients: ['espresso', 'milk foam'],
  },
  {
    id: 'Cappuccino',
    name: 'Cappuccino',
    price: 19,
    ingredients: ['espresso', 'steamed milk', 'milk foam'],
  },
  {
    id: 'Mocha',
    name: 'Mocha',
    price: 8,
    ingredients: ['espresso', 'chocolate syrup', 'steamed milk', 'whipped cream'],
  },
  {
    id: 'Flat_White',
    name: 'Flat White',
    price: 18,
    ingredients: ['espresso', 'steamed milk'],
  },
  {
    id: 'Americano',
    name: 'Americano',
    price: 7,
    ingredients: ['espresso', 'water'],
  },
  {
    id: 'Cafe_Latte',
    name: 'Cafe Latte',
    price: 16,
    ingredients: ['espresso', 'steamed milk', 'milk foam'],
  },
  {
    id: 'Espresso_Con Panna',
    name: 'Espresso Con Panna',
    price: 14,
    ingredients: ['espresso', 'whipped cream'],
  },
  {
    id: 'Cafe_Breve',
    name: 'Cafe Breve',
    price: 15,
    ingredients: ['espresso', 'steamed milk', 'steamed cream', 'milk foam'],
  },
];

export const COFFEE_BY_ID = Object.fromEntries(
  COFFEES.map((coffee) => [coffee.id, coffee]),
) as Record<CoffeeId, CoffeeItem>;

export const CHECKOUT_VALIDATION_CASES = [
  { name: '', email: 'student@example.com', shouldSubmit: false, description: 'empty name' },
  { name: 'Student', email: '', shouldSubmit: false, description: 'empty email' },
  { name: 'Student', email: 'not-an-email', shouldSubmit: false, description: 'invalid email' },
  { name: 'Student', email: 'student@example.com', shouldSubmit: true, description: 'valid form' },
] as const;

export const CART_COMBINATIONS = [
  { items: ['Espresso'] as CoffeeId[], expectedTotal: 10 },
  { items: ['Espresso', 'Mocha'] as CoffeeId[], expectedTotal: 18 },
  { items: ['Cappuccino', 'Americano', 'Flat_White'] as CoffeeId[], expectedTotal: 44 },
] as const;
