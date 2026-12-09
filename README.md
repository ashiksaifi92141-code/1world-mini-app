# 1WORLD — Telegram Mini App

Mobile-first social app frontend rebuilt with a clean, white, image-led interface inspired by the Pipel social app reference. The visual system uses restrained lime accents, simple line icons, story rings, creator cards, feed posts and a compact bottom navigation.

## Run locally

Serve this folder over HTTP (for example, `python3 -m http.server 8080`) and open `http://localhost:8080`. The frontend includes local preview data so screens can be explored without backend credentials.

## Frontend screens

- Home: stories, For You / Following feed, post cards, likes, comments, save and share actions.
- Discover: creator search, trending topics, follow actions and an image-led explore grid.
- Reels: reel gallery and local reel creation preview.
- Live: live-room setup and room-list preview.
- Inbox: message list, Requests view, creator search, conversation and local message preview.
- Profile: cover preview, editable profile details, post grid, reels and saved tabs.
- Shared UI: responsive bottom navigation, accessible labels, modal sheets, toast feedback and Telegram WebApp ready/expand hooks.

## Preview-only behavior

This branch is a frontend implementation. User accounts, authentication, persistent posts/media, real-time messaging, actual live video broadcasting, notifications, moderation, payments and admin tools are not connected yet. Interactions that create or update content currently run in local browser memory and are not synced between users.

## Backend and security work — later phase

When the frontend is approved, connect a trusted backend such as Supabase. Verify Telegram `initData` server-side; use row-level security for all user data; keep service-role keys and streaming/payment secrets off the client; issue short-lived streaming tokens from a trusted server; verify payment webhooks; and add moderation, rate limits, monitoring and backups before production.

## Deployment

Deploy the static frontend to HTTPS hosting, then configure the Telegram Mini App URL in BotFather. Do not treat the preview UI as production-ready until authentication, backend policies, media storage, realtime services and security review are complete.
