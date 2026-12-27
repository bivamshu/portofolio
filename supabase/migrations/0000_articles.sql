-- Creates the articles table. Run this first, on a new Supabase project.

begin;

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content jsonb not null default '{}'::jsonb,
  cover_image_url text,
  category text not null default '',
  tags text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published')),
  featured boolean not null default false,
  reading_time integer not null default 1 check (reading_time > 0),
  author_id uuid not null default auth.uid() references auth.users (id),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index articles_published on public.articles (published_at desc) where status = 'published';

create function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger articles_touch before update on public.articles
  for each row execute function public.touch_updated_at();

-- Nobody can read or write until 0001_admin_access.sql adds its policies.
alter table public.articles enable row level security;
revoke all on public.articles from anon, authenticated;
grant select on public.articles to anon, authenticated;
grant insert, update, delete on public.articles to authenticated;

commit;
