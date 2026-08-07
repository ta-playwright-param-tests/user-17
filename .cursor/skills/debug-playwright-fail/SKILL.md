---
name: debug-playwright-fail
description: >-
  Helps students debug failing Playwright tests in coffee-cart-param-tests
  (timeouts, wrong page, fixture conflicts, missing assertions). Use when a
  test fails, times out, cannot find locator, or cart/menu navigation breaks.
---

# Debug Playwright Fail

## Кроки

1. Прочитай текст помилки (timeout / expect / browser launch).
2. Відкрий `error-context.md` або screenshot у `test-results/`, якщо є.
3. Перевір URL у момент падіння: меню `/` vs кошик `/cart`.
4. Перевір фікстури: `menuPage` і `cartPage` разом часто залишають не ту сторінку.
5. Перевір, що клікаєш через PO (`menuPage.addCoffee`), а не «сирий» селектор без потреби.
6. Локально: `npx playwright test <шлях-до-файлу> --debug` або `--headed`.

## Типові причини в цьому проєкті

| Симптом | Ймовірна причина |
|---|---|
| `waiting for getByTestId(...)` на `/cart` | Після фікстури залишились на кошику; потрібне меню |
| Item not found у кошику | На кошику немає тих самих `data-test`, що в меню — дивись `CartPage` |
| Checkout без success / завжди fail | Немає assertion або кошик порожній — потрібна `singleCoffeeInCart` |
| Browser executable missing | `npx playwright install` |

## Що писати студенту

- Конкретну гіпотезу + що перевірити в UI/коді.
- Не переписувати весь spec «щоб пройшло».
