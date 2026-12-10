-- 1WORLD persistent Stories: metadata and per-user view tracking.
-- Run once in Supabase SQL Editor after the existing base schema.

alter table public.stories
  add column if not exists caption text not null default '',
  add column if not exists media_type text not null default 'image';

alter table public.stories
  drop constraint if exists stories_media_type_check;

alter table public.stories
  add constraint stories_media_type_check
  check (media_type in ('image','video'));

create table if not exists public.story_views (
  story_id uuid not null references public.stories(id) on delete cascade,
  viewer_id uuid not null references public.profiles(id) on delete cascade,
  viewed_at timestamptz not null default now(),
  primary key (story_id, viewer_id)
);

alter table public.story_views enable row level security;

drop policy if exists "Story views readable by viewer or owner" on public.story_views;
drop policy if exists "Users record own story views" on public.story_views;

create policy "Story views readable by viewer or owner"
on public.story_views for select to authenticated
using (
  viewer_id = auth.uid()
  or exists (
    select 1 from public.stories s
    where s.id = story_id and s.author_id = auth.uid()
  )
);

create policy "Users record own story views"
on public.story_views for insert to authenticated
with check (
  viewer_id = auth.uid()
  and exists (
    select 1 from public.stories s
    where s.id = story_id
      and s.expires_at > now()
      and s.author_id <> auth.uid()
  )
);

grant select, insert on public.story_views to authenticated;
grant select, insert on public.stories to authenticated;

create index if not exists stories_active_author_created
  on public.stories(author_id, created_at desc)
  where expires_at > now();
