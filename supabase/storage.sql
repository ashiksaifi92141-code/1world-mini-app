-- 1WORLD Storage setup
-- Run this once in Supabase SQL Editor after schema.sql.
-- Both buckets are public so app media URLs can be displayed in the feed.
-- Upload, update and delete are restricted to each signed-in user's own folder.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('profile-media', 'profile-media', true, 8388608,
   array['image/jpeg','image/png','image/webp','image/gif']),
  ('post-media', 'post-media', true, 52428800,
   array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime'])
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "1WORLD profile media upload" on storage.objects;
drop policy if exists "1WORLD profile media update" on storage.objects;
drop policy if exists "1WORLD profile media delete" on storage.objects;
drop policy if exists "1WORLD post media upload" on storage.objects;
drop policy if exists "1WORLD post media update" on storage.objects;
drop policy if exists "1WORLD post media delete" on storage.objects;

create policy "1WORLD profile media upload"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'profile-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "1WORLD profile media update"
on storage.objects for update to authenticated
using (
  bucket_id = 'profile-media'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'profile-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "1WORLD profile media delete"
on storage.objects for delete to authenticated
using (
  bucket_id = 'profile-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "1WORLD post media upload"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "1WORLD post media update"
on storage.objects for update to authenticated
using (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "1WORLD post media delete"
on storage.objects for delete to authenticated
using (
  bucket_id = 'post-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);
