-- Keep post-media private and enforce the same audience rules as post rows.
-- Stories remain readable to signed-in users only while unexpired.
update storage.buckets
set public = false
where id = 'post-media';

drop policy if exists "Visible post and story media is readable" on storage.objects;

create policy "Visible post and story media is readable"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'post-media'
  and (
    exists (
      select 1
      from public.posts p
      where right(p.media_url, char_length(objects.name) + 1) = '/' || objects.name
        and (
          p.author_id = (select auth.uid())
          or p.visibility = 'public'
          or (
            p.visibility = 'followers'
            and exists (
              select 1
              from public.follows f
              where f.follower_id = (select auth.uid())
                and f.following_id = p.author_id
            )
          )
          or (
            p.visibility = 'subscribers'
            and exists (
              select 1
              from public.creator_subscriptions s
              where s.subscriber_id = (select auth.uid())
                and s.creator_id = p.author_id
                and s.status = 'active'
                and (s.current_period_end is null or s.current_period_end > now())
            )
          )
        )
    )
    or exists (
      select 1
      from public.stories s
      where right(s.media_url, char_length(objects.name) + 1) = '/' || objects.name
        and s.expires_at > now()
    )
  )
);
