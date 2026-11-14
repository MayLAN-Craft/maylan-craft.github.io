# Maylan Craft — лендинг

Одностраничный сайт приватного ванильного сервера Minecraft **Maylan Craft**.
Next.js (App Router) + TypeScript, оформление в духе Ore UI, без UI-библиотек.

## Запуск

```bash
npm install
npm run dev
```

Сайт откроется на http://localhost:3000.

## Онлайн сервера

`GET /api/status` сам опрашивает сервер по протоколу Server List Ping
(`lib/mcping.ts`, без сторонних API) и отдаёт:

```json
{ "online": true, "players": { "online": 3, "max": 69 }, "version": "Paper 26.3", "checkedAt": 0 }
```

Ответ кэшируется на CDN на 30 секунд, виджет на странице обновляется раз в 30 секунд.
Адрес сервера задаётся переменными `MC_HOST` и `MC_PORT` (см. `.env.example`)
и на страницу не выводится.

## Деплой на Vercel

1. Загрузите репозиторий на GitHub.
2. На https://vercel.com/new импортируйте его — настройки по умолчанию подходят.
3. По желанию задайте `MC_HOST` и `MC_PORT` в Environment Variables.

## Где что лежит

- `app/page.tsx`, `app/page.module.css` — разметка и стили страницы
- `app/globals.css` — цвета и базовые токены Ore UI
- `lib/site.ts` — ссылки и тексты (карточки, FAQ)
- `components/` — кнопка, виджет онлайна, фон-пейзаж

Шрифты Minecraft и игровые текстуры не используются: заголовки набраны Tiny5,
текст — Noto Sans, фон нарисован в SVG. Проект не связан с Mojang и Microsoft.
