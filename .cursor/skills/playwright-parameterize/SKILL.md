---
name: playwright-parameterize
description: >-
  Guides students through Playwright test parameterization patterns (for-of,
  unique titles, data from constants). Use when asking how to parameterize
  Playwright tests, remove duplicated tests, or structure data-driven cases
  without pasting the homework solution.
---

# Playwright Parameterize (навчальний)

## Ідея

Один шаблон тесту + набір даних замість копіпасти `test` для кожного кейсу.

## Патерн (загальний)

```ts
const cases = [/* об’єкти з полями кейсу */];

for (const item of cases) {
  test(`опис з ${item.someField}`, async ({ /* fixtures */ }) => {
    // arrange / act / assert через поля item
  });
}
```

## Правила якості

1. **Унікальна назва** — інтерполюй параметр у рядок `test(...)`.
2. **Дані окремо** — масив/константа, не літерали всередині циклу.
3. **Один сценарій на шаблон** — різні перевірки (меню vs кошик) = різні `test` у циклі або різні `describe`.
4. **Спочатку example** — у цьому репо: `tests/examples/parameterized.example.spec.ts`.

## Чого не робити в цій домашці

- Не копіювати example 1:1 у `tests/menu|cart|checkout|promo`.
- Не просити агента «зроби всі 9 кав» — зроби цикл сам, агент лише пояснює.

## Документація

https://playwright.dev/docs/test-parameterize
