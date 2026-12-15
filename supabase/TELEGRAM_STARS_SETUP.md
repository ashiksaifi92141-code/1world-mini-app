# 1WORLD Telegram Stars subscriptions

This branch contains the first implementation of creator plans and Telegram Stars recurring invoices.

## Functions
- `creator-subscription-api`: requires a valid Supabase user JWT and validates Telegram Mini App `initData` before linking the Telegram user, creating plans, or creating invoice links.
- `telegram-stars-webhook`: public Telegram webhook endpoint; verifies `X-Telegram-Bot-Api-Secret-Token`, approves valid pre-checkout queries, and activates entitlements only after a verified `successful_payment` update.
- Subscription invoices use XTR and Telegram's documented 30-day recurring period.

## Required Supabase Edge Function secrets
- `TELEGRAM_BOT_TOKEN` — already saved by the project owner.
- `TELEGRAM_WEBHOOK_SECRET` — create a random secret of at least 32 characters, using only letters, numbers, underscores or hyphens.

Do not put either secret in frontend files, GitHub, chat, or SQL.

## Owner setup after code review and deployment
1. Save `TELEGRAM_WEBHOOK_SECRET` in Supabase > Edge Functions > Secrets.
2. Deploy `creator-subscription-api` with JWT verification enabled.
3. Deploy `telegram-stars-webhook` with JWT verification disabled (the function validates Telegram's secret header itself).
4. Open the Telegram Mini App while signed into the 1WORLD admin account.
5. Open Profile > Creator subscriptions and tap **Configure Stars payment webhook (admin)** once. The server checks `admin_users` before calling Telegram's `setWebhook`.
6. Enable Creator mode, create a plan, and test with a Telegram Stars test environment before accepting real payments.

## Important limitations / follow-up
- The existing 1WORLD email/password account is linked to Telegram only after the signed Mini App init data is verified server-side.
- This implementation does not automatically migrate old accounts or guess Telegram IDs.
- The current UI includes creator plan creation and username-based plan discovery/checkout. Subscriber history, creator earnings dashboard, cancellation controls, and full private-content publishing controls still need a separate UI pass.
- Do not make the private-media migration live until the existing post/story media URLs and storage policy behavior have been regression-tested.
- Never merge this branch or deploy these functions to production without explicit owner approval.
