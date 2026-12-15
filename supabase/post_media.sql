-- 1WORLD post media storage
-- Run once in Supabase SQL Editor after the base schema and profile_media.sql.
-- Keep media private; authenticated Storage SELECT policy below enforces post visibility.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'post-media',
  'post-media',
  false,
  52428800,
  array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'video/mp4',
    'video/webm',
    'video/quicktime'
  ]
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Post media is publicly readable" on storage.objects;
drop policy if exists "Users upload own post media" on storage.objects;
drop policy if exists "Users update own post media" on storage.objects;
drop policy if exists "Users delete own post media" on storage.objects;

create policy "Visible post and story media is readable"
on storage.objects for select
to authenticated
using (
  bucket_id = 'post-media'
  and (
    exists (
      select 1 from public.posts p
      where right(p.media_url, char_length(objects.name) + 1) = '/' || objects.name
        and (
          p.author_id = (select auth.uid())
          or p.visibility = 'public'
          or (p.visibility = 'followers' and exists (
            select 1 from public.follows f
            where f.follower_id = (select auth.uid()) and f.following_id = p.author_id
          ))
          or (p.visibility = 'subscribers' and exists (
            select 1 from public.creator_subscriptions s
            where s.subscriber_id = (select auth.uid()) and s.creator_id = p.author_id
              and s.status = 'active'
              and (s.current_period_end is null or s.current_period_end > now())
          ))
        )
    )
    or exists (
      select 1 from public.stories s
      where right(s.media_url, char_length(objects.name) + 1) = '/' || objects.name
        and s.expires_at > now()
    )
  )
);

create policy "Users upload own post media"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users update own post media"
on storage.objects for update
to authenticated
using (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users delete own post media"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);
