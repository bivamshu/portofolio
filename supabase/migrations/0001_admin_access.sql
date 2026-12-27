-- Restricts writing to the site admin, and creates the image bucket.
-- Assumes public.articles already exists.
--
-- BEFORE RUNNING: replace YOUR_LOGIN_EMAIL below with your admin login.
-- NOTE: this replaces every existing policy on public.articles, because
-- Postgres combines policies with OR and one loose policy would undo these.
-- If anything fails, the whole script is rolled back.

begin;

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- No policies on purpose: only is_admin() and the SQL editor can read this.
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

insert into public.admins (user_id)
select id from auth.users where lower(email) = lower('YOUR_LOGIN_EMAIL')
on conflict do nothing;

do $$
begin
  if not exists (select 1 from public.admins) then
    raise exception 'No matching user. Replace YOUR_LOGIN_EMAIL first.';
  end if;
end $$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;

-- Articles
alter table public.articles enable row level security;

do $$
declare
  existing record;
begin
  for existing in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'articles'
  loop
    execute format('drop policy %I on public.articles', existing.policyname);
  end loop;
end $$;

create policy "Anyone can read published articles"
  on public.articles for select
  using (status = 'published');

create policy "Admin can manage articles"
  on public.articles for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- Images: publicly viewable, only the admin can upload or change them.
insert into storage.buckets
  (id, name, public, file_size_limit, allowed_mime_types)
values (
  'article-images', 'article-images', true, 5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admin can manage article images" on storage.objects;
create policy "Admin can manage article images"
  on storage.objects for all to authenticated
  using (bucket_id = 'article-images' and (select public.is_admin()))
  with check (bucket_id = 'article-images' and (select public.is_admin()));

commit;
