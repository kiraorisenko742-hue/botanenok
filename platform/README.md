# Ботанёнок — кабинеты (Next.js)

Серверная часть онлайн-школы: ученик, преподаватель и админ на поддоменах одного приложения. ТЗ: [docs/SPEC.md](./docs/SPEC.md).

## Требования

- Node.js 20+ (рекомендуется 22)
- PostgreSQL 16+ **или** [Prisma Dev](https://www.prisma.io/docs/postgres/database/prisma-dev) (без Docker)

## Первый запуск

```bash
cd platform
cp .env.example .env
npm install

# Вариант A — без Docker (рекомендуется на Windows, если нет Docker Desktop):
npm run db:up
npx prisma dev ls    # при необходимости поправь порт в DATABASE_URL (TCP, часто 51214)
npx prisma migrate deploy

# Вариант B — Docker:
# docker compose up -d
# DATABASE_URL с портом 5432 (см. docker-compose.yml)

npm run dev
```

**Prisma Studio** (таблица пользователей и сессий в браузере):

```bash
npm run db:studio
```

Откроется http://localhost:5555 — смотрите модели `User` и `Session`.

## Локальные адреса

**Вход ученика** — с главного лендинга (кнопка «Вход» в шапке), не с корня `student.*`. Лендинг: `pnpm dev` в `../лендинг ботанёнок/` (порт **8443**), в `.env` задай `VITE_STUDENT_APP_URL` на ваш `next dev`.

Платформа — один процесс `next dev` (порт **3000**). Поддомены `*.localhost` работают без hosts-файла:

| URL | Назначение |
| --- | --- |
| [http://localhost:8443](http://localhost:8443) | Лендинг (главный домен) |
| [http://student.localhost:3000/login](http://student.localhost:3000/login) | Вход (переход с лендинга) |
| [http://teacher.localhost:3000](http://teacher.localhost:3000) | Преподаватель |
| [http://admin.localhost:3000](http://admin.localhost:3000) | Администратор |
| [http://localhost:3000](http://localhost:3000) | Подсказка для разработки |

**Как это устроено:** `middleware.ts` читает `Host` и внутренне перенаправляет запросы в `app/(student)`, `app/(teacher)` или `app/(admin)`.

## Скрипты

| Команда | Назначение |
| --- | --- |
| `npm run dev` | Разработка |
| `npm run build` | Сборка |
| `npm run db:migrate` | Миграции Prisma |
| `npm run db:generate` | Обновить Prisma Client |
| `npm run create-admin` | Создать первого администратора (интерактивно) |

## Структура

- `app/(student|teacher|admin)/` — экраны кабинетов
- `lib/` — общая логика (БД, платежи, доступы)
- `prisma/` — схема и миграции

Лендинг — отдельная папка `../лендинг ботанёнок/`, в этот проект не входит.