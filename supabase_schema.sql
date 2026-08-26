-- Supabase 대시보드 > SQL Editor 에 붙여넣고 Run
create table if not exists public.guestbook (
  id bigint generated always as identity primary key,
  name text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.guestbook enable row level security;

create policy "anyone can read" on public.guestbook
  for select using (true);

create policy "anyone can insert" on public.guestbook
  for insert with check (true);
