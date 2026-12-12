-- Live viewer counts are maintained only by the trusted LiveKit webhook Edge Function.
alter table public.live_rooms
  add column if not exists viewer_count integer not null default 0;

alter table public.live_rooms
  drop constraint if exists live_rooms_viewer_count_nonnegative;
alter table public.live_rooms
  add constraint live_rooms_viewer_count_nonnegative check (viewer_count >= 0);
