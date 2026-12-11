-- Explicit table permissions. Row-level security policies (001) still decide WHICH rows.
-- Signed-out visitors (anon): no access at all.
revoke all on public.projects from anon;
revoke all on public.profiles from anon;

-- Signed-in users: full access to their own projects (enforced by RLS).
grant select, insert, update, delete on public.projects to authenticated;

-- Signed-in users: may read their own profile only. Plan and role are never user-editable.
revoke all on public.profiles from authenticated;
grant select on public.profiles to authenticated;
