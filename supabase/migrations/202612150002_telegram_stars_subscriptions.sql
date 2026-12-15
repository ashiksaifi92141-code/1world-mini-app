-- Telegram account binding is required by the Edge Functions; existing production
-- profiles did not yet have this column when the migration was first drafted.
alter table public.profiles
  add column if not exists telegram_user_id bigint;

-- Telegram Stars creator subscriptions: secure account linking and webhook-backed entitlements.
-- Apply only after review; this migration is not applied to production automatically.
create unique index if not exists profiles_telegram_user_id_uidx
  on public.profiles (telegram_user_id)
  where telegram_user_id is not null;

create index if not exists subscription_payment_intents_pending_lookup_idx
  on public.subscription_payment_intents (id, telegram_user_id, status, expires_at);

create index if not exists creator_subscriptions_active_lookup_idx
  on public.creator_subscriptions (subscriber_id, creator_id, status, current_period_end);

-- The server, not the client, owns payment intent and subscription writes.
revoke insert, update, delete on public.subscription_payment_intents from authenticated;
revoke insert, update, delete on public.creator_subscriptions from authenticated;
revoke insert, update, delete on public.creator_subscription_payments from authenticated;

-- Subscriber-only posts/reels can be published only when the creator has an active plan.
drop policy if exists "Create own posts" on public.posts;
create policy "Create own posts" on public.posts
for insert to authenticated
with check (
  author_id = (select auth.uid())
  and (
    visibility <> 'subscribers'
    or exists (
      select 1 from public.creator_subscription_plans p
      where p.creator_id = (select auth.uid()) and p.is_active = true
    )
  )
);
