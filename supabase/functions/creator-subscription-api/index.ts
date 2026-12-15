import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: cors });
const PERIOD_SECONDS = 30 * 24 * 60 * 60;

async function verifyTelegramInitData(raw: string, token: string) {
  const params = new URLSearchParams(raw);
  const hash = params.get("hash");
  const authDate = Number(params.get("auth_date") || 0);
  if (!hash || !authDate || Math.abs(Date.now() / 1000 - authDate) > 86400) throw new Error("Telegram session expired. Reopen 1WORLD from Telegram.");
  const pairs = [...params.entries()].filter(([key]) => key !== "hash").sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => k + "=" + v);
  const enc = new TextEncoder();
  const tokenKey = await crypto.subtle.importKey("raw", enc.encode("WebAppData"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const secret = await crypto.subtle.sign("HMAC", tokenKey, enc.encode(token));
  const dataKey = await crypto.subtle.importKey("raw", secret, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = new Uint8Array(await crypto.subtle.sign("HMAC", dataKey, enc.encode(pairs.join("\n"))));
  const expected = [...digest].map(b => b.toString(16).padStart(2, "0")).join("");
  if (expected.length !== hash.length || ![...expected].every((c, i) => c === hash[i])) throw new Error("Telegram identity could not be verified.");
  const userRaw = params.get("user");
  if (!userRaw) throw new Error("Telegram user data is missing.");
  const user = JSON.parse(userRaw);
  if (!user?.id) throw new Error("Telegram user ID is missing.");
  return user;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    if (!botToken) return json({ error: "Telegram payment service is not configured." }, 503);
    const auth = req.headers.get("Authorization") || "";
    const jwt = auth.replace(/^Bearer\s+/i, "");
    if (!jwt) return json({ error: "Sign in to 1WORLD first." }, 401);
    const admin = createClient(supabaseUrl, serviceKey);
    const { data: { user }, error: userError } = await admin.auth.getUser(jwt);
    if (userError || !user) return json({ error: "Your 1WORLD session is invalid. Sign in again." }, 401);
    const body = await req.json();
    const action = String(body.action || "");
    const rawInitData = String(body.initData || "");
    const tgUser = await verifyTelegramInitData(rawInitData, botToken);
    const telegramId = Number(tgUser.id);
    if (!Number.isSafeInteger(telegramId) || telegramId <= 0) return json({ error: "Invalid Telegram account." }, 400);

    const { data: profile, error: profileError } = await admin.from("profiles").select("id,telegram_user_id,is_creator").eq("id", user.id).single();
    if (profileError || !profile) return json({ error: "1WORLD profile not found." }, 404);
    if (profile.telegram_user_id && Number(profile.telegram_user_id) !== telegramId) return json({ error: "This 1WORLD account is already linked to a different Telegram account." }, 409);
    const { data: linkedElsewhere } = await admin.from("profiles").select("id").eq("telegram_user_id", telegramId).neq("id", user.id).maybeSingle();
    if (linkedElsewhere) return json({ error: "This Telegram account is already linked to another 1WORLD account." }, 409);
    if (!profile.telegram_user_id) {
      const { error } = await admin.from("profiles").update({ telegram_user_id: telegramId }).eq("id", user.id);
      if (error) throw error;
    }

    if (action === "setup_webhook") {
      const { data: adminRow } = await admin.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
      if (!adminRow) return json({ error: "Only a 1WORLD admin can configure the Telegram payment webhook." }, 403);
      const webhookSecret = Deno.env.get("TELEGRAM_WEBHOOK_SECRET");
      if (!webhookSecret || webhookSecret.length < 32) return json({ error: "Save TELEGRAM_WEBHOOK_SECRET (at least 32 characters) in Supabase Edge Function Secrets first." }, 503);
      const webhookUrl = supabaseUrl.replace(/\/$/, "") + "/functions/v1/telegram-stars-webhook";
      const response = await fetch("https://api.telegram.org/bot" + botToken + "/setWebhook", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: webhookUrl, secret_token: webhookSecret, allowed_updates: ["message", "pre_checkout_query", "subscription"] }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.description || "Telegram webhook setup failed.");
      return json({ ok: true, webhookConfigured: true });
    }
    if (action === "cancel_subscription") {
      const subscriptionId = String(body.subscriptionId || "");
      const { data: subscription, error: subscriptionError } = await admin.from("creator_subscriptions")
        .select("id,creator_id,subscriber_id,status,current_period_end,provider")
        .eq("id", subscriptionId).eq("subscriber_id", user.id).eq("provider", "telegram_stars").single();
      if (subscriptionError || !subscription) return json({ error: "Subscription not found." }, 404);
      if (subscription.status !== "active") return json({ error: "This subscription is not active." }, 409);
      const { data: firstPayment, error: paymentLookupError } = await admin.from("creator_subscription_payments")
        .select("telegram_payment_charge_id")
        .eq("creator_subscription_id", subscription.id)
        .order("created_at", { ascending: true }).limit(1).maybeSingle();
      if (paymentLookupError || !firstPayment?.telegram_payment_charge_id) throw paymentLookupError || new Error("Original Telegram payment reference is missing.");
      const tgResponse = await fetch("https://api.telegram.org/bot" + botToken + "/editUserStarSubscription", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: telegramId, telegram_payment_charge_id: firstPayment.telegram_payment_charge_id, is_canceled: true }),
      });
      const tgResult = await tgResponse.json();
      if (!tgResponse.ok || !tgResult.ok || tgResult.result !== true) throw new Error(tgResult.description || "Telegram could not cancel auto-renewal.");
      const { error: updateError } = await admin.from("creator_subscriptions").update({
        cancel_at_period_end: true, updated_at: new Date().toISOString(),
      }).eq("id", subscription.id).eq("subscriber_id", user.id);
      if (updateError) throw updateError;
      return json({ ok: true, cancelAtPeriodEnd: true, currentPeriodEnd: subscription.current_period_end });
    }
    if (action === "enable_creator") {
      const { error } = await admin.from("profiles").update({ is_creator: true }).eq("id", user.id);
      if (error) throw error;
      return json({ ok: true });
    }
    if (action === "link") return json({ ok: true, telegram_user_id: telegramId });
    if (action === "create_invoice") {
      const planId = String(body.planId || "");
      const { data: plan, error: planError } = await admin.from("creator_subscription_plans")
        .select("id,creator_id,name,description,price_stars,is_active")
        .eq("id", planId).eq("is_active", true).single();
      if (planError || !plan) return json({ error: "This creator plan is not available." }, 404);
      if (plan.creator_id === user.id) return json({ error: "You cannot subscribe to your own plan." }, 400);
      const { data: existingSubscription } = await admin.from("creator_subscriptions")
        .select("id,status,current_period_end")
        .eq("creator_id", plan.creator_id).eq("subscriber_id", user.id)
        .eq("status", "active").maybeSingle();
      if (existingSubscription && (!existingSubscription.current_period_end || new Date(existingSubscription.current_period_end).getTime() > Date.now())) {
        return json({ error: "You already have an active subscription to this creator." }, 409);
      }
      const { data: intent, error: intentError } = await admin.from("subscription_payment_intents").insert({
        subscriber_id: user.id, creator_id: plan.creator_id, plan_id: plan.id,
        telegram_user_id: telegramId, amount_stars: plan.price_stars, status: "pending",
      }).select("id").single();
      if (intentError || !intent) throw intentError || new Error("Could not create payment intent.");
      const invoicePayload = intent.id;
      const title = ("1WORLD · " + plan.name).slice(0, 32);
      const description = (plan.description || ("Monthly creator subscription for " + plan.name)).slice(0, 255);
      const tgResponse = await fetch("https://api.telegram.org/bot" + botToken + "/createInvoiceLink", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title, description, payload: invoicePayload, currency: "XTR",
          prices: [{ label: plan.name, amount: plan.price_stars }],
          subscription_period: PERIOD_SECONDS,
        }),
      });
      const invoiceResult = await tgResponse.json();
      if (!tgResponse.ok || !invoiceResult.ok || !invoiceResult.result) {
        await admin.from("subscription_payment_intents").update({ status: "failed" }).eq("id", intent.id);
        throw new Error(invoiceResult.description || "Telegram could not create the Stars invoice.");
      }
      return json({ ok: true, invoiceUrl: invoiceResult.result, intentId: intent.id, amountStars: plan.price_stars });
    }
    if (action === "create_plan") {
      if (!profile.is_creator) return json({ error: "Enable Creator mode before creating a plan." }, 403);
      const name = String(body.name || "").trim();
      const description = String(body.description || "").trim();
      const price = Number(body.priceStars);
      if (name.length < 2 || name.length > 40 || description.length > 240 || !Number.isInteger(price) || price < 1 || price > 10000) return json({ error: "Enter a plan name, description and a price from 1 to 10,000 Stars." }, 400);
      const { data, error } = await admin.from("creator_subscription_plans").insert({
        creator_id: user.id, name, description, price_stars: price,
        benefits: Array.isArray(body.benefits) ? body.benefits.slice(0, 8).map((v: unknown) => String(v).slice(0, 80)) : [],
      }).select("id,name,description,price_stars,is_active").single();
      if (error) throw error;
      return json({ ok: true, plan: data });
    }
    return json({ error: "Unsupported action." }, 400);
  } catch (error) {
    console.error("creator-subscription-api:", error);
    return json({ error: error instanceof Error ? error.message : "Request failed." }, 400);
  }
});
