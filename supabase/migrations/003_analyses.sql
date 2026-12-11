-- Business analyses. Rows are kept even if the project is deleted, so monthly usage can't be reset.
create table if not exists public.analyses (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects (id) on delete set null,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  status text not null default 'running' check (status in ('running', 'complete', 'failed')),
  result jsonb,
  error text,
  model text,
  input_tokens integer,
  output_tokens integer,
  web_searches integer,
  cost_usd numeric(10, 4),
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists analyses_user_created_idx on public.analyses (user_id, created_at desc);
create index if not exists analyses_project_created_idx on public.analyses (project_id, created_at desc);

alter table public.analyses enable row level security;

drop policy if exists "Users read their own analyses" on public.analyses;
create policy "Users read their own analyses"
  on public.analyses for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users start analyses on their own projects" on public.analyses;
create policy "Users start analyses on their own projects"
  on public.analyses for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (select 1 from public.projects p where p.id = project_id and p.user_id = (select auth.uid()))
  );

drop policy if exists "Users finish their own analyses" on public.analyses;
create policy "Users finish their own analyses"
  on public.analyses for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- No delete policy: usage history can't be erased by users.
revoke all on public.analyses from anon;
revoke all on public.analyses from authenticated;
grant select, insert on public.analyses to authenticated;
-- Only result columns can be updated (not user_id, project_id or created_at).
grant update (status, result, error, model, input_tokens, output_tokens, web_searches, cost_usd, completed_at)
  on public.analyses to authenticated;

-- Make the app owner an admin (no usage limits). Run once; the first account created is yours.
update public.profiles set role = 'admin'
where id = (select id from auth.users order by created_at asc limit 1);
