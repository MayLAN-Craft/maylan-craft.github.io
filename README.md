# Maylan Craft — лендинг

Одностраничный сайт приватного ванильного сервера Minecraft **Maylan Craft**.
Next.js (App Router) + TypeScript, оформление в духе Ore UI, без UI-библиотек.
Собирается в полностью статический сайт (`output: "export"`).

## Запуск

```bash
npm install
npm run dev
```

Сайт откроется на http://localhost:3000.

## Сборка

```bash
npm run build
```

Готовый статический сайт появится в папке `out/` — её можно положить на любой хостинг.

## Онлайн сервера

У статического сайта нет своего бэкенда, поэтому виджет онлайна запрашивает
статус прямо из браузера у публичных API (`lib/status.ts`):
сначала [mcstatus.io](https://mcstatus.io), при ошибке — [mcsrvstat.us](https://mcsrvstat.us).
Данные обновляются примерно раз в минуту.

Адрес сервера задаётся переменной `NEXT_PUBLIC_MC_ADDRESS` (см. `.env.example`).
Он попадает в клиентский код и виден в сетевых запросах браузера.

## Деплой на GitHub Pages

1. В репозитории откройте **Settings → Pages** и в поле **Source** выберите **GitHub Actions**.
2. Отправьте изменения в ветку `main` — workflow `.github/workflows/deploy.yml`
   соберёт сайт и опубликует его.

Префикс пути (`/website` для адреса вида `maylan-craft.github.io/website`)
workflow подставляет сам. Если подключить свой домен, префикс станет пустым
автоматически.

## Где что лежит

- `app/page.tsx`, `app/page.module.css` — разметка и стили страницы
- `app/globals.css` — цвета и базовые токены Ore UI
- `lib/site.ts` — ссылки и тексты (карточки, FAQ)
- `lib/status.ts` — получение онлайна
- `components/` — кнопка, виджет онлайна, фон-пейзаж

Проект не связан с Mojang и Microsoft.
