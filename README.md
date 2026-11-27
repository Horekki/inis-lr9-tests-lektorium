# Лекториум — ИНИС, лабораторная работа №9

Unit-тесты (Jest + React Testing Library) и E2E-тесты (Playwright) для магазина онлайн-курсов «Лекториум». База — React-приложение ЛР6 (Vite, Redux Toolkit, MUI); каталог загружается из REST API ЛР8.

Автор: Максимович Р. А., гр. 310101, БГУИР.

## Запуск тестов

Нужен Node.js 20+ и Microsoft Edge (есть в Windows; Playwright запускает его через `channel: 'msedge'`).

```bash
npm install
npm test               # unit-тесты Jest
npm run test:e2e       # E2E Playwright (dev-сервер поднимается сам, API ЛР8 не нужен — мок page.route)
npm run test:e2e:ui    # Playwright UI Test Runner
npx playwright show-report   # HTML-отчёт последнего прогона
```

Без Edge: поменять в `playwright.config.js` проект на `devices['Desktop Chrome']` и выполнить `npx playwright install chromium`.

## Запуск приложения

```bash
docker start inis-lr8-mongo          # MongoDB из ЛР8
# в папке ЛР8: npm start             # API на http://localhost:5208
npm run dev                          # http://localhost:5209 (Vite проксирует /api на 5208)
```

## Что покрыто

| Файл | Что проверяет |
|---|---|
| `src/utils/cartTotal.test.js` | функция итога корзины `calcCartTotal` (вариант 3, п. 1) |
| `src/store/cartSlice.test.js` | редьюсер корзины: добавление, слияние, удаление, очистка, селекторы |
| `src/components/QuantitySelector/QuantitySelector.test.jsx` | счётчик не ниже 1 (вариант 3, п. 2) |
| `src/components/ProductCard/ProductCard.test.jsx` | данные из props, пересчёт цены, «В корзину» пишет в store |
| `src/App.test.jsx` | каталог из API с подменой модуля через `jest.mock()` |
| `e2e/add-to-cart.spec.js` | сценарий «Добавление в корзину»: каталог → «В корзину» → корзина (#cart) → курс в списке и итог |

## Структура

```
src/
  api/courses.js       fetch /api/courses (ЛР8)
  utils/cartTotal.js   итог корзины
  store/               Redux Toolkit: список позиций корзины
  components/          ProductCard, QuantitySelector, CartIcon, CartPanel, Logo
  App.jsx              каталог / корзина (#cart)
e2e/                   Playwright
jest.config.cjs, babel.config.cjs, jest.setup.js
playwright.config.js
```
