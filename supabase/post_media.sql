-- 1WORLD post media storage
-- Run once in Supabase SQL Editor after the base schema and profile_media.sql.
-- Public posts need publicly readable media; uploads and mutations stay in the owner's folder.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'post-media',
  'post-media',
  true,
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
set public = true,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Post media is publicly readable" on storage.objects;
drop policy if exists "Users upload own post media" on storage.objects;
drop policy if exists "Users update own post media" on storage.objects;
drop policy if exists "Users delete own post media" on storage.objects;

create policy "Post media is publicly readable"
on storage.objects for select
to public
using (bucket_id = 'post-media');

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
