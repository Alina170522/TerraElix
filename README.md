# TerraElix

Адаптивный сайт бренда TerraElix на React, TypeScript, Vite и Tailwind CSS.

## Запуск локально

Требуется Node.js 20.19+ или 22.12+.

```bash
npm install
npm run dev
```

## Проверки

```bash
npm run lint
npm run typecheck
npm run build
```

## Структура

- `src/components/Hero.tsx` — главный экран.
- `src/components/Navbar.tsx` — основная навигация.
- `src/components/ProductCatalog.tsx` — каталог и демонстрационная корзина.
- `src/components/FooterPanels.tsx` — нижние информационные панели.
- `public/products/` — локальные изображения товаров для каталога.

Каталог и корзина работают на стороне интерфейса. Оплата, авторизация и серверное хранение заказов не подключены.
