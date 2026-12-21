# shared-blog-models

Общая библиотека для сервиса `blog`:

- `prisma/schema.prisma` — схема базы данных PostgreSQL (Prisma ORM);
- `prisma/seed.ts` — сценарий начального заполнения базы;
- `PrismaClientModule`, `PrismaClientService` — глобальный модуль
  с клиентом Prisma для использования во всех модулях сервиса.

Prisma Client генерируется в `node_modules` монорепозитория
(путь задан в `generator client.output` файла `schema.prisma`).
