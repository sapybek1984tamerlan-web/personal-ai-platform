# Personal AI Platform

Современная веб-платформа персональных IT-услуг Тамерлана Сапыбека: услуги, Google OAuth, анкета пользователя, личный кабинет, AI-агент, цифровой двойник, заявки, админ-панель, геймификация, мини-игры и SEO.

## Запуск фронтенда

```bash
npm install
npm run dev
```

Сайт откроется на `http://localhost:3000`.

## Запуск backend API

1. Скопируйте `.env.example` в `.env`.
2. Заполните `DATABASE_URL`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
3. Создайте таблицы из `database/schema.sql`.
4. Запустите API:

```bash
npm run server:dev
```

API откроется на `http://localhost:4000`.

## Безопасность

- Google OAuth обрабатывается на сервере.
- API-ключи OpenAI/Gemini хранятся только в `.env`.
- JWT кладется в `httpOnly` cookie.
- Анкета пользователя сохраняется только после авторизации.
- SQL-запросы используют параметризованные выражения PostgreSQL.

## Публикация

Фронтенд можно публиковать на Vercel/Netlify. Backend и PostgreSQL лучше размещать отдельно: Render, Railway, Fly.io, VPS или другой Node.js hosting.

Подробный пошаговый план деплоя находится в `DEPLOYMENT.md`.

Быстрый вариант для MVP:

1. PostgreSQL: Neon или Supabase, затем выполнить `database/schema.sql`.
2. Backend API: Render/Railway, команда запуска `npm run server:start`.
3. Frontend: Vercel, команда сборки `npm run build`.
4. Google OAuth: добавить production-домены frontend и backend callback в Firebase/Google Console.
