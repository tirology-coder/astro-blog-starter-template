# АВТОПОДБОР HU

Независимая проверка конкретного подержанного автомобиля перед покупкой в Венгрии.

Сайт объясняет состав технического осмотра, порядок согласования и ограничения проверки. Это не услуга поиска автомобиля с нуля и не юридическая экспертиза сделки.

## Технологии

- Astro 7.5.3
- Cloudflare Workers через `@astrojs/cloudflare` 15.0.1
- Cloudflare CLI `cf` и `@cloudflare/vite-plugin`
- TypeScript 7.1.2
- Node.js 22.19+
- Адаптивная вёрстка без внешних изображений и веб-шрифтов
- Русский язык

Точные версии зависимостей закреплены в `package.json` и `package-lock.json`.

## Локальная разработка

```bash
npm ci
npm run dev
```

## Проверка перед изменениями

```bash
npm run check
node scripts/smoke-worker.mjs
npm audit
```

`npm run check` выполняет Astro build, проверку целостности HTML, TypeScript и `cf deploy --dry-run`. Smoke-тест запускает локальный Cloudflare runtime и проверяет HTTP-ответ главной, внешний `app.js` и пользовательскую 404-страницу. Совместимость собранного HTML с CSP и содержимое `_headers` отдельно проверяет `scripts/validate-site.mjs`; dev-сервер может внедрять Vite `<style>` для HMR. Команды не публикуют Worker и не меняют production-трафик.

## Сборка и предпросмотр

```bash
npm run build
npm run preview
```

Cloudflare Worker build output создаётся в `.cloudflare/output/v1/`; `dist/` используется как промежуточный каталог Astro.

## Публикация

Проект использует Cloudflare Worker `astro-blog-starter-template`. Конфигурация Worker находится в `cloudflare.config.ts`; production-публикация выполняется через `cf deploy` только отдельной командой. GitHub Actions запускает проверки и dry-run, но не выполняет production deploy.

Публичный адрес и canonical URL остаются на workers.dev до подключения собственного домена.

## Структура

- `src/pages/index.astro` — главная страница и её стили.
- `src/pages/404.astro` — собственная 404-страница.
- `public/favicon.svg` — фирменный знак HU.
- `public/_headers` — security headers для Cloudflare Assets.
- `public/app.js` — same-origin клиентская логика.
- `scripts/validate-site.mjs` — проверки сгенерированного сайта.
- `scripts/smoke-worker.mjs` — локальная HTTP-проверка Worker.
- `astro.config.mjs` — конфигурация Astro и Cloudflare adapter.
- `cloudflare.config.ts` — конфигурация Cloudflare Worker.
- `AGENTS.md` — обязательные правила разработки и проверки.
- `STYLE_PROMPT.md` — визуальная система и редакционный бриф.

## Продуктовые ограничения

Не добавлять фиктивные контакты, тарифы, отзывы, сроки, кейсы или результаты осмотров. Не представлять макет отчёта как реальный документ. Канал связи и коммерческие условия публикуются только после фактического подтверждения.
