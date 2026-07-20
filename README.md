# Медиа Фест — сайт регистрации

Одностраничный сайт фестиваля «Медиа Фест» (школа №71, Казань): лендинг с
анимациями, форма подачи заявки без регистрации/входа и защищённая
страница для организаторов с базой заявок. Стек: Next.js (App Router) +
TypeScript + Tailwind CSS + Framer Motion + Supabase.

## 1. Настройка Supabase

1. Создайте проект на [supabase.com](https://supabase.com).
2. Откройте **SQL Editor → New query**, вставьте содержимое файла
   [`supabase/schema.sql`](./supabase/schema.sql) целиком и выполните —
   создастся таблица `registrations` и все политики доступа (RLS):
   - анонимные посетители сайта могут только **добавлять** свою заявку;
   - читать, менять статус и удалять заявки может только **авторизованный**
     организатор.
3. Создайте логин для организаторов: **Authentication → Users → Add user**
   (email + пароль). Этим логином и паролем организаторы будут заходить на
   `/admin` сайта. Можно создать несколько таких пользователей.
4. Скопируйте ключи проекта: **Project Settings → Data API**
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` ключ → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 2. Локальный запуск

```bash
cp .env.example .env.local
# впишите в .env.local реальные NEXT_PUBLIC_SUPABASE_URL и NEXT_PUBLIC_SUPABASE_ANON_KEY

npm install
npm run dev
```

Сайт откроется на [http://localhost:3000](http://localhost:3000), база
заявок для организаторов — на [http://localhost:3000/admin](http://localhost:3000/admin)
(до входа перекинет на `/admin/login`).

## 3. Деплой на Vercel

1. Импортируйте репозиторий в Vercel.
2. В **Project Settings → Environment Variables** добавьте те же переменные,
   что и в `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Задеплойте — сборка стандартная (`next build`), доп. настроек не требуется.

## Структура проекта

```
src/app/page.tsx              — главная страница (лендинг)
src/app/admin/login/page.tsx  — вход организаторов
src/app/admin/page.tsx        — защищённая база заявок (только для авторизованных)
src/middleware.ts             — защита /admin на уровне сервера (Supabase Auth)
src/components/sections/*     — секции лендинга (Hero, О фесте, Направления,
                                 Программа, Место проведения, Форма, FAQ)
src/components/admin/*        — таблица заявок, фильтры, экспорт CSV, смена статуса
src/lib/supabase/*            — Supabase-клиенты (браузер/сервер/middleware) и типы
src/lib/site-config.ts        — редактируемые факты о фестивале (дата, контакты, адрес)
supabase/schema.sql           — SQL-схема таблицы заявок + политики доступа (RLS)
```

## Что стоит поправить перед запуском

Все реальные факты о фестивале вынесены в один файл —
[`src/lib/site-config.ts`](./src/lib/site-config.ts):

- точная дата и дедлайн подачи заявок (сейчас плейсхолдеры «дата уточняется»);
- контакты организаторов (email, Telegram, VK);
- при необходимости — ссылка на карту.

Раздел «Программа» на главной сейчас описывает общую структуру дня без
конкретных спикеров — впишите имена дизайнеров/лекторов в
`src/components/sections/Program.tsx`, когда список будет готов.

## Как устроена защита базы заявок

- Заполнение формы работает анонимным ключом Supabase и разрешено только
  на `INSERT` (RLS-политика `Public can insert registrations`) — прочитать
  чужие заявки через этот ключ невозможно.
- Страница `/admin` рендерится на сервере, `src/middleware.ts` на каждом
  запросе проверяет сессию Supabase Auth и редиректит неавторизованных на
  `/admin/login`.
- Читать/менять/удалять заявки могут только пользователи, залогиненные
  через Supabase Auth (см. шаг 3 в настройке Supabase выше).
