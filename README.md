# Coffee Cart — параметризовані тести (навчальний скелет)

Скелет Playwright-проєкту для практики **Page Object**, **fixtures** та **параметризованих тестів** на [coffee-cart.app](https://coffee-cart.app/).

## Підготовка

```bash
npm ci
npx playwright install
npm test
npm run test:example   # приклад параметризації (не домашка)
```

## Допомога в Cursor (skills і промпти)

У проєкті вже є підказки для агента — він має **тьюторити**, а не здавати ДЗ за вас.

| Що | Де |
|---|---|
| Правило тьютора | `.cursor/rules/student-tutor.mdc` (завжди активне) |
| Skill: тьютор ДЗ | `.cursor/skills/coffee-cart-tutor/` |
| Skill: параметризація | `.cursor/skills/playwright-parameterize/` |
| Skill: дебаг падінь | `.cursor/skills/debug-playwright-fail/` |
| Готові промпти | [`prompts/STUDENT_PROMPTS.md`](prompts/STUDENT_PROMPTS.md) |

Скопіюй промпт з `prompts/STUDENT_PROMPTS.md` у чат, або явно попроси: «використай skill coffee-cart-tutor».

## Лінтер і форматування

```bash
npm run lint          # ESLint
npm run lint:fix     # ESLint з автофіксом
npm run format        # Prettier --write
npm run format:check  # перевірка форматування
npm run check         # format:check + lint
```

## Структура проєкту

```
src/
  constants/coffees.ts      # дані для параметризації (готово)
  common/helpers/           # форматування цін (готово)
  components/               # Header, Cup, Promo, CheckoutForm (готово)
  pages/                    # MenuPage, CartPage (готово)
tests/
  fixtures/fixtures.ts      # кастомні фікстури (готово)
  menu/                     # ЗАВДАННЯ 1–2
  cart/                     # ЗАВДАННЯ 3
  checkout/                 # ЗАВДАННЯ 4
  promo/                    # ЗАВДАННЯ 5 (опційно)
  examples/                 # приклад параметризації — орієнтир для старту
.cursor/skills/             # skills для допомоги в Cursor
.cursor/rules/              # правило тьютора (не здавати ДЗ за студента)
prompts/                    # готові промпти в чат
```

## Фікстури

| Фікстура | Тип | Опис |
|---|---|---|
| `menuPage` | page object | відкриває меню |
| `cartPage` | page object | відкриває кошик |
| `emptyCart` | custom (auto) | гарантує порожній кошик перед тестом |
| `singleCoffeeInCart` | custom | додає Espresso і повертає його id |
| `coffeeCatalog` | custom | повертає масив `COFFEES` |

---

## Завдання

Мета: замінити дубльовані тести на параметризовані. Page Object і фікстури вже готові — їх не переписуйте, лише використовуйте.

### Загальні правила

1. Дані беріть із `src/constants/coffees.ts` (`COFFEES`, `CART_COMBINATIONS`, `CHECKOUT_VALIDATION_CASES`).
2. У тілі тесту не хардкодьте назви напоїв, ціни, email тощо — тільки поля з датасету.
3. Використовуйте фікстури (`menuPage`, `singleCoffeeInCart`, …). Не створюйте page object «з нуля», окрім випадків, описаних у завданні.
4. Назва кожного згенерованого тесту має бути унікальною і містити параметр.
5. Після кожного завдання: `npm test` і `npm run check` мають проходити.
6. Не знаєте, з чого почати? Подивіться `tests/examples/parameterized.example.spec.ts` і запустіть `npm run test:example`. Це інший сценарій (навігація), не копіюйте його як здачу — перенесіть підхід у свої spec-файли.
7. Документація Playwright: [Parameterize tests](https://playwright.dev/docs/test-parameterize).

---

### Завдання 1 — Add to cart

**Файл:** `tests/menu/add-to-cart.spec.ts`

**Проблема:** три майже однакові тести для різних напоїв.

**Очікувана поведінка:** для кожного напою з каталогу додавання в кошик оновлює лічильник і total відповідно до ціни цього напою.

**Done, коли:**

- [ ] Дубльовані тести замінені одним параметризованим шаблоном
- [ ] Покрито всі напої з `COFFEES`
- [ ] У тілі тесту немає захардкоджених id / цін
- [ ] `npm test` — зелений

---

### Завдання 2 — Menu display

**Файл:** `tests/menu/display-menu.spec.ts`

**Проблема:** перевіряються лише дві картки меню.

**Очікувана поведінка:** кожна картка показує коректну назву та відформатовану ціну.

**Обмеження:** для форматування ціни використайте хелпер із `src/common/helpers/priceFormat.ts` (не рядок на кшталт `'$10.00'`).

**Done, коли:**

- [ ] Перевіряються всі картки з каталогу
- [ ] Назва й ціна беруться з даних, не з літералів у тесті
- [ ] `npm test` — зелений

---

### Завдання 3 — Cart total

**Файл:** `tests/cart/cart-total.spec.ts`

**Проблема:** окремі тести на окремі комбінації; перевірка сторінки кошика лише для одного напою.

**Очікувана поведінка (два сценарії на тих самих даних `CART_COMBINATIONS`):**

1. Після додавання набору напоїв total на меню дорівнює `expectedTotal`.
2. Після переходу в кошик видно всі додані позиції, total той самий.

**Обмеження:** фікстури `menuPage` і `cartPage` разом конфліктують по навігації — оберіть підхід, який цього уникає (див. поточну заглушку).

**Done, коли:**

- [ ] Обидва сценарії параметризовані через `CART_COMBINATIONS`
- [ ] Немає окремих тестів під конкретні комбінації / один напій
- [ ] `npm test` — зелений

---

### Завдання 4 — Checkout validation

**Файл:** `tests/checkout/validation.spec.ts`

**Проблема:** кейси розмазані по окремих тестах; assertions відсутні або закоментовані.

**Очікувана поведінка:** checkout із різними `name` / `email` або успішно завершується, або не показує success — залежно від валідності даних.

**Обмеження:** використовуйте `CHECKOUT_VALIDATION_CASES` і фікстуру `singleCoffeeInCart` (форма відкривається з непорожнім кошиком).

**Done, коли:**

- [ ] Усі кейси з константи покриті одним параметризованим шаблоном
- [ ] Є assertion і для успішного, і для неуспішного сабміту
- [ ] `npm test` — зелений

---

### Завдання 5 — Promo popup *(опційно, +бонус)*

**Файл:** `tests/promo/promo-popup.spec.ts`

**Контекст:** promo з’являється при додаванні кожного 3-го товару (3, 6, 9, …). Деталі: [coffee-cart.app/github](https://coffee-cart.app/github).

**Очікувана поведінка:**

1. На порогах 3 / 6 / 9 promo стає видимим.
2. Accept і decline по-різному впливають на кошик / total / видимість promo.

**Done, коли:**

- [ ] Немає `test.fixme`
- [ ] Покриті пороги 3 / 6 / 9 і обидві дії accept / decline
- [ ] `npm test` — зелений (без skipped promo-тестів)

---

## Критерії здачі (завдання 1–4)

- [ ] Немає дубльованих копій однієї логіки в студентських spec
- [ ] Параметри з `src/constants/coffees.ts`, без хардкоду в тестах
- [ ] Використовуються фікстури з `tests/fixtures/fixtures.ts`
- [ ] `npm test` — обов’язкові тести зелені
- [ ] `npm run check` — без помилок lint/format
- [ ] (Опційно) завдання 5 виконане, skipped немає

## Корисні посилання

- [coffee-cart.app](https://coffee-cart.app/)
- [coffee-cart.app/github](https://coffee-cart.app/github) — promo, ads, breakable mode
- [Playwright: Parameterize tests](https://playwright.dev/docs/test-parameterize)
