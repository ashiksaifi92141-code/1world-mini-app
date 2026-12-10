create extension if not exists pgcrypto;
create table if not exists public.profiles(id uuid primary key references auth.users(id) on delete cascade,username text unique not null check(char_length(username) between 3 and 30),display_name text not null default '',bio text not null default '',avatar_url text,is_creator boolean not null default false,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
-- Profile fields used by the 1WORLD account and profile editor.
alter table public.profiles add column if not exists cover_url text;
alter table public.profiles add column if not exists website_url text;
create table if not exists public.follows(follower_id uuid references public.profiles(id) on delete cascade,following_id uuid references public.profiles(id) on delete cascade,created_at timestamptz default now(),primary key(follower_id,following_id),check(follower_id<>following_id));
create table if not exists public.posts(id uuid primary key default gen_random_uuid(),author_id uuid not null references public.profiles(id) on delete cascade,body text not null default '',media_url text,media_type text check(media_type in('image','video','none')),visibility text not null default 'public' check(visibility in('public','followers','subscribers')),created_at timestamptz not null default now());
create table if not exists public.post_likes(post_id uuid references public.posts(id) on delete cascade,user_id uuid references public.profiles(id) on delete cascade,created_at timestamptz default now(),primary key(post_id,user_id));
create table if not exists public.comments(id uuid primary key default gen_random_uuid(),post_id uuid not null references public.posts(id) on delete cascade,author_id uuid not null references public.profiles(id) on delete cascade,body text not null check(char_length(body) between 1 and 2000),created_at timestamptz default now());
create table if not exists public.stories(id uuid primary key default gen_random_uuid(),author_id uuid not null references public.profiles(id) on delete cascade,media_url text not null,expires_at timestamptz not null default now()+interval '24 hours',created_at timestamptz default now());
create table if not exists public.conversations(id uuid primary key default gen_random_uuid(),is_group boolean not null default false,title text,created_at timestamptz default now());
create table if not exists public.conversation_members(conversation_id uuid references public.conversations(id) on delete cascade,user_id uuid references public.profiles(id) on delete cascade,joined_at timestamptz default now(),primary key(conversation_id,user_id));
create table if not exists public.messages(id uuid primary key default gen_random_uuid(),conversation_id uuid not null references public.conversations(id) on delete cascade,sender_id uuid not null references public.profiles(id) on delete cascade,body text not null check(char_length(body) between 1 and 10000),created_at timestamptz default now());
create table if not exists public.live_rooms(id uuid primary key default gen_random_uuid(),host_id uuid not null references public.profiles(id) on delete cascade,title text not null,status text not null default 'scheduled' check(status in('scheduled','live','ended')),access text not null default 'public' check(access in('public','subscribers')),livekit_room text unique,replay_url text,started_at timestamptz,ended_at timestamptz,created_at timestamptz default now());
create table if not exists public.live_chat(id uuid primary key default gen_random_uuid(),room_id uuid not null references public.live_rooms(id) on delete cascade,user_id uuid not null references public.profiles(id) on delete cascade,body text not null check(char_length(body) between 1 and 1000),created_at timestamptz default now());
create table if not exists public.creator_subscriptions(id uuid primary key default gen_random_uuid(),creator_id uuid not null references public.profiles(id) on delete cascade,subscriber_id uuid not null references public.profiles(id) on delete cascade,provider text not null check(provider in('razorpay','stripe','apple','google')),provider_subscription_id text unique,status text not null check(status in('pending','active','past_due','cancelled','expired')),current_period_end timestamptz,created_at timestamptz default now(),unique(creator_id,subscriber_id));
create table if not exists public.reports(id uuid primary key default gen_random_uuid(),reporter_id uuid not null references public.profiles(id) on delete cascade,target_type text not null check(target_type in('profile','post','comment','live_room','message')),target_id uuid not null,reason text not null,status text not null default 'open' check(status in('open','reviewing','resolved','dismissed')),created_at timestamptz default now());
create table if not exists public.user_blocks(blocker_id uuid references public.profiles(id) on delete cascade,blocked_id uuid references public.profiles(id) on delete cascade,created_at timestamptz default now(),primary key(blocker_id,blocked_id),check(blocker_id<>blocked_id));
create index if not exists posts_author_created on public.posts(author_id,created_at desc);create index if not exists messages_conversation_created on public.messages(conversation_id,created_at desc);create index if not exists live_chat_room_created on public.live_chat(room_id,created_at);
do $$ declare t text; begin foreach t in array array['profiles','follows','posts','post_likes','comments','stories','conversations','conversation_members','messages','live_rooms','live_chat','creator_subscriptions','reports','user_blocks'] loop execute format('alter table public.%I enable row level security',t); end loop; end $$;

-- Policies are dropped/recreated so this file can be safely re-applied.
drop policy if exists "Profiles readable" on public.profiles;
drop policy if exists "Self insert profile" on public.profiles;
drop policy if exists "Self update profile" on public.profiles;
drop policy if exists "Follows readable" on public.follows;
drop policy if exists "Follow self" on public.follows;
drop policy if exists "Unfollow self" on public.follows;
drop policy if exists "Public posts or own" on public.posts;
drop policy if exists "Create own posts" on public.posts;
drop policy if exists "Manage own posts" on public.posts;
drop policy if exists "Delete own posts" on public.posts;
drop policy if exists "Likes readable" on public.post_likes;
drop policy if exists "Like self" on public.post_likes;
drop policy if exists "Unlike self" on public.post_likes;
drop policy if exists "Comments readable" on public.comments;
drop policy if exists "Comment self" on public.comments;
drop policy if exists "Delete own comments" on public.comments;
drop policy if exists "Stories unexpired" on public.stories;
drop policy if exists "Create own story" on public.stories;
drop policy if exists "Own membership visible" on public.conversation_members;
drop policy if exists "Member reads conversation" on public.conversations;
drop policy if exists "Members read messages" on public.messages;
drop policy if exists "Members send messages" on public.messages;
drop policy if exists "Visible live rooms" on public.live_rooms;
drop policy if exists "Host creates room" on public.live_rooms;
drop policy if exists "Host updates room" on public.live_rooms;
drop policy if exists "Read permitted live chat" on public.live_chat;
drop policy if exists "Signed in chat" on public.live_chat;
drop policy if exists "Own subscriptions" on public.creator_subscriptions;
drop policy if exists "Submit report" on public.reports;
drop policy if exists "Manage own blocks" on public.user_blocks;

-- Public profile fields are readable; only the signed-in owner can create/update their row.
create policy "Profiles readable" on public.profiles for select to authenticated using (true);
create policy "Self insert profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "Self update profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Follow edges are public; a user can only create/remove their own outgoing follow.
create policy "Follows readable" on public.follows for select to authenticated using (true);
create policy "Follow self" on public.follows for insert to authenticated with check (auth.uid() = follower_id);
create policy "Unfollow self" on public.follows for delete to authenticated using (auth.uid() = follower_id);

-- Post visibility respects public/followers/subscribers; author always retains access.
create policy "Public posts or own" on public.posts for select to authenticated using (
  author_id = auth.uid()
  or visibility = 'public'
  or (visibility = 'followers' and exists (
    select 1 from public.follows f
    where f.follower_id = auth.uid() and f.following_id = author_id
  ))
  or (visibility = 'subscribers' and exists (
    select 1 from public.creator_subscriptions s
    where s.subscriber_id = auth.uid() and s.creator_id = author_id
      and s.status = 'active'
      and (s.current_period_end is null or s.current_period_end > now())
  ))
);
create policy "Create own posts" on public.posts for insert to authenticated with check (auth.uid() = author_id);
create policy "Manage own posts" on public.posts for update to authenticated using (auth.uid() = author_id) with check (auth.uid() = author_id);
create policy "Delete own posts" on public.posts for delete to authenticated using (auth.uid() = author_id);

-- A reaction is visible only when its post is visible to the current user.
create policy "Likes readable" on public.post_likes for select to authenticated using (
  exists (select 1 from public.posts p where p.id = post_id)
);
create policy "Like self" on public.post_likes for insert to authenticated with check (
  auth.uid() = user_id and exists (select 1 from public.posts p where p.id = post_id)
);
create policy "Unlike self" on public.post_likes for delete to authenticated using (auth.uid() = user_id);

create policy "Comments readable" on public.comments for select to authenticated using (
  exists (select 1 from public.posts p where p.id = post_id)
);
create policy "Comment self" on public.comments for insert to authenticated with check (
  auth.uid() = author_id and exists (select 1 from public.posts p where p.id = post_id)
);
create policy "Delete own comments" on public.comments for delete to authenticated using (auth.uid() = author_id);

create policy "Stories unexpired" on public.stories for select to authenticated using (expires_at > now());
create policy "Create own story" on public.stories for insert to authenticated with check (auth.uid() = author_id);

-- Messaging reads are limited to existing conversation members.
create policy "Own membership visible" on public.conversation_members for select to authenticated using (auth.uid() = user_id);
create policy "Member reads conversation" on public.conversations for select to authenticated using (
  exists (select 1 from public.conversation_members m where m.conversation_id = id and m.user_id = auth.uid())
);
create policy "Members read messages" on public.messages for select to authenticated using (
  exists (select 1 from public.conversation_members m where m.conversation_id = conversation_id and m.user_id = auth.uid())
);
create policy "Members send messages" on public.messages for insert to authenticated with check (
  auth.uid() = sender_id and exists (
    select 1 from public.conversation_members m
    where m.conversation_id = conversation_id and m.user_id = auth.uid()
  )
);

create policy "Visible live rooms" on public.live_rooms for select to authenticated using (
  host_id = auth.uid()
  or (status = 'live' and access = 'public')
  or (status = 'live' and access = 'subscribers' and exists (
    select 1 from public.creator_subscriptions s
    where s.creator_id = host_id and s.subscriber_id = auth.uid()
      and s.status = 'active'
      and (s.current_period_end is null or s.current_period_end > now())
  ))
);
create policy "Host creates room" on public.live_rooms for insert to authenticated with check (auth.uid() = host_id);
create policy "Host updates room" on public.live_rooms for update to authenticated using (auth.uid() = host_id) with check (auth.uid() = host_id);

create policy "Read permitted live chat" on public.live_chat for select to authenticated using (
  exists (
    select 1 from public.live_rooms r
    where r.id = room_id and r.status = 'live'
      and (r.access = 'public' or r.host_id = auth.uid() or exists (
        select 1 from public.creator_subscriptions s
        where s.creator_id = r.host_id and s.subscriber_id = auth.uid()
          and s.status = 'active'
          and (s.current_period_end is null or s.current_period_end > now())
      ))
  )
);
create policy "Signed in chat" on public.live_chat for insert to authenticated with check (
  auth.uid() = user_id and exists (
    select 1 from public.live_rooms r
    where r.id = room_id and r.status = 'live'
      and (r.access = 'public' or r.host_id = auth.uid() or exists (
        select 1 from public.creator_subscriptions s
        where s.creator_id = r.host_id and s.subscriber_id = auth.uid()
          and s.status = 'active'
          and (s.current_period_end is null or s.current_period_end > now())
      ))
  )
);

create policy "Own subscriptions" on public.creator_subscriptions for select to authenticated using (
  auth.uid() = subscriber_id or auth.uid() = creator_id
);
create policy "Submit report" on public.reports for insert to authenticated with check (auth.uid() = reporter_id);
create policy "Manage own blocks" on public.user_blocks for all to authenticated
  using (auth.uid() = blocker_id) with check (auth.uid() = blocker_id);

-- Intentionally no client-side policies for creating conversation memberships,
-- managing subscription entitlements, or changing report status. Those require
-- trusted server-side functions/admin authorization before production.
-- Enable Realtime for messages, live_chat and live_rooms from the Supabase Dashboard.

-- Explicit SQL privileges for the authenticated client.
-- Row-level security policies above still decide which rows each user can access.
grant usage on schema public to authenticated;

-- Table privileges required by the app; RLS policies above remain the row-level security boundary.
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.posts to authenticated;
grant select, insert, delete on public.post_likes to authenticated;
grant select, insert, delete on public.comments to authenticated;
grant select, insert, delete on public.follows to authenticated;
grant select, insert on public.stories to authenticated;
grant select on public.conversations to authenticated;
grant select on public.conversation_members to authenticated;
grant select, insert on public.messages to authenticated;
grant select, insert, update on public.live_rooms to authenticated;
grant select, insert on public.live_chat to authenticated;
grant select on public.creator_subscriptions to authenticated;
grant insert on public.reports to authenticated;
grant select, insert, delete on public.user_blocks to authenticated;
