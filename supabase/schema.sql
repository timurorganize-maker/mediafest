-- ============================================================================
-- МЕДИА ФЕСТ — схема базы данных Supabase
-- Скопируйте весь файл и выполните в Supabase Dashboard → SQL Editor → New query
-- ============================================================================

-- Расширение для генерации UUID (в Supabase обычно уже включено)
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Таблица заявок на участие
-- ----------------------------------------------------------------------------
create table if not exists public.registrations (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),

  full_name        text not null check (char_length(trim(full_name)) >= 3),
  grade            text not null,
  school           text not null,

  phone            text not null,
  parent_phone     text not null,
  telegram         text,

  direction        text not null check (
                     direction in (
                       'video',       -- Съёмка и монтаж видео
                       'interview',   -- Интервью и репортаж
                       'design',      -- Дизайн и графика
                       'smm',         -- SMM и контент
                       'unsure'       -- Ещё не определился(-лась)
                     )
                   ),
  experience       text not null check (experience in ('yes', 'a_little', 'no')),
  motivation       text not null check (char_length(trim(motivation)) >= 10),

  consent          boolean not null default false,

  status           text not null default 'new' check (
                     status in ('new', 'approved', 'waitlist', 'rejected')
                   ),
  notes            text,

  constraint consent_must_be_true check (consent = true)
);

comment on table public.registrations is 'Заявки на участие в фестивале Медиа Фест';
comment on column public.registrations.direction is 'video | interview | design | smm | unsure';
comment on column public.registrations.experience is 'yes | a_little | no';
comment on column public.registrations.status is 'new | approved | waitlist | rejected — управляется организаторами';

create index if not exists registrations_created_at_idx on public.registrations (created_at desc);
create index if not exists registrations_status_idx on public.registrations (status);
create index if not exists registrations_direction_idx on public.registrations (direction);

-- ----------------------------------------------------------------------------
-- Row Level Security
-- ----------------------------------------------------------------------------
alter table public.registrations enable row level security;

-- Любой посетитель сайта (анонимный ключ) может ТОЛЬКО добавить свою заявку
drop policy if exists "Public can insert registrations" on public.registrations;
create policy "Public can insert registrations"
  on public.registrations
  for insert
  to anon
  with check (true);

-- Читать, редактировать и удалять заявки могут только авторизованные
-- организаторы (учётки создаются в Supabase Auth, см. README)
drop policy if exists "Organizers can read registrations" on public.registrations;
create policy "Organizers can read registrations"
  on public.registrations
  for select
  to authenticated
  using (true);

drop policy if exists "Organizers can update registrations" on public.registrations;
create policy "Organizers can update registrations"
  on public.registrations
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Organizers can delete registrations" on public.registrations;
create policy "Organizers can delete registrations"
  on public.registrations
  for delete
  to authenticated
  using (true);

-- ----------------------------------------------------------------------------
-- Готово.
-- Дальше в Supabase Dashboard:
-- 1) Authentication → Users → Add user — создайте логин/пароль для организаторов,
--    которые должны видеть базу заявок на странице /admin.
-- 2) Project Settings → API — скопируйте Project URL и anon public key
--    в переменные окружения сайта (см. .env.example / README.md).
-- ============================================================================
