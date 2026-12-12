-- Western Region Advisor Hub — Supabase setup
-- Paste all of this into Supabase > SQL Editor and click Run. Run it once per project.

-- 1. Member profiles: each person can read and change only their own.
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  chapter text,
  role text,
  area text,
  updated_at timestamptz default now()
);
alter table public.profiles enable row level security;

create policy "Members read their own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Members update their own profile"
  on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- 2. Admins live in their own table, so nobody can make themselves an admin.
create table if not exists public.admins (
  user_id uuid primary key references auth.users on delete cascade
);
alter table public.admins enable row level security;
create policy "Users can see their own admin row"
  on public.admins for select using (user_id = auth.uid());

-- 3. Every new account gets an empty profile.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 4. Editable site text: anyone can read, only admins can change.
create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);
alter table public.site_content enable row level security;

create policy "Anyone can read site content"
  on public.site_content for select using (true);
create policy "Admins can change site content"
  on public.site_content for all to authenticated
  using (exists (select 1 from public.admins where user_id = auth.uid()))
  with check (exists (select 1 from public.admins where user_id = auth.uid()));

-- 5. Starter row: the home page announcement. Edit it in Table Editor > site_content.
--    The value is JSON, so text goes in double quotes.
insert into public.site_content (key, value)
values ('announcement', '"Welcome to the new hub. Start with Start Here."')
on conflict (key) do nothing;
