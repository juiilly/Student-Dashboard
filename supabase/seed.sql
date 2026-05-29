create extension if not exists "pgcrypto";

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamptz not null default now()
);

alter table public.courses enable row level security;

drop policy if exists "Courses are publicly readable" on public.courses;
create policy "Courses are publicly readable"
on public.courses
for select
using (true);

insert into public.courses (title, progress, icon_name)
values
  ('Advanced React Patterns', 75, 'Atom'),
  ('AI Study Systems', 58, 'BrainCircuit'),
  ('Interface Motion Lab', 86, 'Sparkles'),
  ('Data Structures Sprint', 41, 'Network');
