-- 1WORLD live directory metadata migration
-- Run this in the Supabase SQL Editor after applying supabase/schema.sql.
alter table public.live_rooms
  add column if not exists category text not null default 'Just Chatting',
  add column if not exists cover_url text;

create index if not exists live_rooms_public_live_started
  on public.live_rooms(status, access, started_at desc)
  where status = 'live' and access = 'public';

-- Enable Realtime for live_rooms in Supabase Dashboard:
-- Database -> Publications -> supabase_realtime -> add public.live_rooms.
-- Do not expose LiveKit API secrets or issue room tokens from browser code.
