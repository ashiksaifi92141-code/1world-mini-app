# 1WORLD — Telegram Mini App

Mobile-first Telegram Web App frontend with a premium glass UI, dark/light themes, five-tab navigation and demo social interactions.

## Run
Serve this folder over HTTP (for example `python3 -m http.server 8080`) and open localhost:8080. It can run in preview mode without backend credentials.

## Supabase setup
1. Create a Supabase project and run `supabase/schema.sql` in SQL Editor.
2. Copy Project URL and anon/public key into `config.js`. Never put a service-role key in browser code.
3. Configure phone OTP and redirect URLs in Supabase Auth.
4. Create private Storage buckets for avatars, posts, stories and replays; add per-user policies.
5. Enable Realtime for messages, live_chat and live_rooms.
6. Complete the remaining RLS hardening described in the schema comments before production.

## Telegram deployment
Deploy the static site to HTTPS hosting, then configure the Telegram bot Mini App URL in BotFather. Verify Telegram initData on a trusted backend before trusting Telegram user identity.

## Live streaming
Use LiveKit. A trusted Edge Function/backend must authenticate users, check room permissions/subscription entitlements, and issue short-lived LiveKit JWTs. Keep API secrets server-side. Implement camera/mic publishing, viewer subscriptions, chat moderation and replay recording using the LiveKit client SDK.

## Payments and creator subscriptions
Use Razorpay/Stripe through a trusted server. Verify signed provider webhooks before changing subscription entitlements. Never unlock paid content based only on a client callback. Review Telegram and app-store billing rules applicable to your distribution.

## Implemented in this branch
- Mobile-first Home, Discover, Live, Inbox and Profile sections
- Story/feed preview, likes, double-tap like, follow interactions, search and profile editing
- Live room setup preview, theme switching, modal flows and Telegram haptics
- Supabase client bootstrap and OTP initiation hook
- Initial Postgres schema and RLS starter policies

## Still requires backend credentials and engineering
Persistent data and media, complete phone OTP verification flow, production DMs/realtime, actual LiveKit streaming/co-hosting/viewer counts/replay, payments/webhooks, push notifications, admin moderation, payout ledger and dashboard, comprehensive privacy/block/report controls, storage policies and security review. UI preview interactions do not mean those backend services are active.

## Production checklist
Validate Telegram initData server-side; review all RLS policies and private/follower/subscriber visibility; implement safe membership creation for DMs; issue LiveKit tokens server-side; verify payment webhooks; enforce moderation/rate limits; configure push delivery; add monitoring/backups and complete legal/privacy review.