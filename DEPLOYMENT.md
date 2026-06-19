# Деплой Personal AI Platform

Проект состоит из двух частей:

- Frontend: Next.js сайт.
- Backend API: Express сервер с Google OAuth, JWT cookie, PostgreSQL и AI-эндпоинтами.

Самый простой и надежный вариант для MVP:

- Frontend: Vercel.
- Backend API: Render или Railway.
- Database: Neon PostgreSQL или Supabase PostgreSQL.

Если репозиторий содержит папку `outputs`, в настройках хостинга указывайте root directory:

```text
outputs/personal-ai-platform
```

## 1. Подготовить PostgreSQL

1. Создайте базу данных в Neon или Supabase.
2. Скопируйте `DATABASE_URL`.
3. Откройте SQL Editor в базе данных.
4. Выполните файл:

```text
database/schema.sql
```

Для облачной PostgreSQL обычно нужно включить SSL:

```text
DATABASE_SSL=true
```

## 2. Задеплоить Backend API

На Render/Railway создайте Node.js web service.

Build command:

```bash
npm install
```

Start command:

```bash
npm run server:start
```

Переменные окружения для API:

```text
NODE_ENV=production
PORT=4000
NEXT_PUBLIC_APP_URL=https://your-frontend-domain.vercel.app
DATABASE_URL=postgresql://...
DATABASE_SSL=true
JWT_SECRET=long_random_secret_32_plus_symbols
OWNER_EMAIL=your_google_email@gmail.com
COOKIE_DOMAIN=

GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_REDIRECT_URI=https://your-api-domain.onrender.com/auth/google/callback

OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
GEMINI_API_KEY=
GEMINI_MODEL=gemini-1.5-flash
```

`COOKIE_DOMAIN` лучше оставить пустым, если frontend и API находятся на разных доменах Vercel/Render. Браузер сам привяжет cookie к домену API.

После деплоя проверьте:

```text
https://your-api-domain.onrender.com/health
```

Ожидаемый ответ:

```json
{
  "status": "ok",
  "database": "postgresql",
  "googleOAuth": true
}
```

## 3. Задеплоить Frontend

На Vercel создайте проект из GitHub-репозитория.

Framework preset:

```text
Next.js
```

Build command:

```bash
npm run build
```

Install command:

```bash
npm install
```

Переменные окружения для frontend:

```text
NEXT_PUBLIC_APP_URL=https://your-frontend-domain.vercel.app
NEXT_PUBLIC_API_URL=https://your-api-domain.onrender.com
```

Важно: `NEXT_PUBLIC_API_URL` должен указывать на backend API, иначе Google login и личный кабинет не смогут работать.

## 4. Настроить Google OAuth

В Google Cloud Console откройте OAuth Client для web-приложения.

Authorized JavaScript origins:

```text
https://your-frontend-domain.vercel.app
```

Authorized redirect URIs:

```text
https://your-api-domain.onrender.com/auth/google/callback
```

Значение `GOOGLE_REDIRECT_URI` в API должно совпадать с redirect URI в Google Cloud Console символ в символ.

## 5. Проверить перед публикацией

1. Откройте frontend URL.
2. Нажмите вход через Google.
3. После входа проверьте, что открывается анкета профиля.
4. Выберите роль: работник, администратор или менеджер.
5. Создайте тестовую заявку.
6. Проверьте `API /health`.
7. Проверьте AI-агент. Если ключи OpenAI/Gemini пустые, будет работать локальный fallback-ответ.

## Полезные ссылки

- Vercel Next.js: https://vercel.com/docs/frameworks/full-stack/nextjs
- Render Node/Express: https://render.com/docs/deploy-node-express-app
- Neon PostgreSQL: https://neon.com/docs/get-started/connect-neon
- Google OAuth web server flow: https://developers.google.com/identity/protocols/oauth2/web-server
