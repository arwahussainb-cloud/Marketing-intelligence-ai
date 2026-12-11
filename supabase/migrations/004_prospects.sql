-- Customer Discovery: prospect lists and prospects. Each row belongs to one user.
create table if not exists public.prospect_lists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  project_id uuid references public.projects (id) on delete set null,
  name text not null check (char_length(name) between 1 and 120),
  description text check (char_length(description) <= 1000),
  created_at timestamptz not null default now()
);

create table if not exists public.prospects (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references public.prospect_lists (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 200),
  website text,
  contact_email text,
  contact_phone text,
  location text,
  industry text,
  match_reason text check (char_length(match_reason) <= 2000),
  source_url text not null,
  research_date date not null default current_date,
  confidence text not null default 'medium' check (confidence in ('low', 'medium', 'high')),
  notes text check (char_length(notes) <= 2000),
  created_at timestamptz not null default now()
);

create index if not exists prospect_lists_user_idx on public.prospect_lists (user_id, created_at desc);
create index if not exists prospects_list_idx on public.prospects (list_id, created_at desc);

alter table public.prospect_lists enable row level security;
alter table public.prospects enable row level security;

drop policy if exists "Users manage their own prospect lists" on public.prospect_lists;
create policy "Users manage their own prospect lists" on public.prospect_lists for all to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and (project_id is null or exists (select 1 from public.projects p where p.id = project_id and p.user_id = (select auth.uid())))
  );

drop policy if exists "Users manage their own prospects" on public.prospects;
create policy "Users manage their own prospects" on public.prospects for all to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (select 1 from public.prospect_lists l where l.id = list_id and l.user_id = (select auth.uid()))
  );

revoke all on public.prospect_lists from anon;
revoke all on public.prospects from anon;
grant select, insert, update, delete on public.prospect_lists to authenticated;
grant select, insert, update, delete on public.prospects to authenticated;
