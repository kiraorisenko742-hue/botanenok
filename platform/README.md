# Ботанёнок — кабинеты (Next.js)

Серверная часть онлайн-школы: ученик, преподаватель и админ на поддоменах одного приложения. ТЗ: [docs/SPEC.md](./docs/SPEC.md).

## Требования

- Node.js 20+ (рекомендуется 22)
- PostgreSQL 16+

## Первый запуск

```bash
cd platform
cp .env.example .env
# отредактируй DATABASE_URL и AUTH_SECRET

npm install
npx prisma migrate dev --name init
npm run dev
```

## Локальные адреса кабинетов

Один процесс `next dev` (порт **3000**). Браузер понимает поддомены `*.localhost` без hosts-файла:

| URL | Кабинет |
| --- | --- |
| [http://student.localhost:3000](http://student.localhost:3000) | Ученик |
| [http://teacher.localhost:3000](http://teacher.localhost:3000) | Преподаватель |
| [http://admin.localhost:3000](http://admin.localhost:3000) | Администратор |
| [http://localhost:3000](http://localhost:3000) | Подсказка со ссылками (не прод) |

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