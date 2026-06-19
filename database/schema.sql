create extension if not exists pgcrypto;

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  google_id text unique not null,
  email text unique not null,
  full_name text not null,
  avatar_url text,
  role text not null default 'worker' check (role in ('owner', 'worker', 'administrator', 'manager')),
  xp integer not null default 0,
  ai_coins integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists profiles (
  user_id uuid primary key references users(id) on delete cascade,
  first_name text not null,
  last_name text not null,
  birth_date date not null,
  gender text not null,
  domain text not null,
  description text not null,
  activity_level integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists service_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  title text not null,
  description text not null,
  service_type text not null,
  status text not null default 'Новая' check (status in ('Новая', 'В работе', 'Выполнена')),
  priority text not null default 'Средний',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists ai_chats (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  title text not null default 'Диалог с AI-агентом',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists ai_messages (
  id uuid primary key default gen_random_uuid(),
  chat_id uuid references ai_chats(id) on delete cascade,
  user_id uuid references users(id) on delete set null,
  role text not null check (role in ('user', 'agent', 'system')),
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists achievements (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  title text not null,
  xp_reward integer not null default 0,
  coin_reward integer not null default 0
);

create table if not exists user_achievements (
  user_id uuid not null references users(id) on delete cascade,
  achievement_id uuid not null references achievements(id) on delete cascade,
  received_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

create table if not exists daily_tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  xp_reward integer not null default 0,
  coin_reward integer not null default 0,
  is_active boolean not null default true
);

create table if not exists ai_coin_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  amount integer not null,
  reason text not null,
  created_at timestamptz not null default now()
);

create table if not exists ai_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  event_type text not null,
  created_at timestamptz not null default now()
);

create index if not exists service_requests_user_status_idx on service_requests(user_id, status);
create index if not exists ai_messages_chat_idx on ai_messages(chat_id, created_at);
create index if not exists ai_events_type_created_idx on ai_events(event_type, created_at);

insert into achievements (code, title, xp_reward, coin_reward)
values
  ('first_login', 'Первый вход', 50, 10),
  ('ai_100_messages', '100 сообщений AI', 600, 120),
  ('first_request', 'Первая заявка', 120, 25),
  ('idea_generator', 'Генератор идей', 240, 50),
  ('vip_user', 'VIP пользователь', 1200, 250)
on conflict (code) do nothing;

insert into daily_tasks (title, xp_reward, coin_reward)
values
  ('Задать AI-агенту 3 вопроса по проекту', 30, 5),
  ('Сформировать одну MVP-идею', 40, 8),
  ('Обновить профиль и сферу деятельности', 25, 4),
  ('Решить один Code Challenge', 50, 10)
on conflict do nothing;
