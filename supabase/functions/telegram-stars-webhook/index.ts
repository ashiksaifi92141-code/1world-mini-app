import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const PERIOD = 30 * 24 * 60 * 60;
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "Content-Type": "application/json" },
});

async function telegramCall(token: string, method: string, payload: Record<string, unknown>) {
  const response = await fetch("https://api.telegram.org/bot" + token + "/" + method, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error(result.description || "Telegram API request failed");
  return result.result;
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return reply({ ok: false }, 405);
  const token = Deno.env.get("TELEGRAM_BOT_TOKEN");
  const webhookSecret = Deno.env.get("TELEGRAM_WEBHOOK_SECRET");
  if (!token || !webhookSecret || req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== webhookSecret) {
    return reply({ ok: false, error: "Unauthorized" }, 401);
  }
  try {
    const update = await req.json();
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    if (update.pre_checkout_query) {
      const q = update.pre_checkout_query;
      const intentId = String(q.invoice_payload || "");
      const telegramId = Number(q.from?.id);
      const { data: intent } = await admin.from("subscription_payment_intents")
        .select("id,subscriber_id,creator_id,plan_id,telegram_user_id,amount_stars,status,expires_at")
        .eq("id", intentId).maybeSingle();
      let ok = !!intent && Number(intent.telegram_user_id) === telegramId
        && q.currency === "XTR" && Number(q.total_amount) === intent.amount_stars;
      let errorMessage = "This subscription invoice is invalid or expired.";
      if (ok && intent && intent.status === "pending" && new Date(intent.expires_at).getTime() > Date.now()) {
        // First payment: approve only while the intent is valid.
      } else if (ok && intent && intent.status === "paid") {
        const { data: active } = await admin.from("creator_subscriptions").select("id,status")
          .eq("creator_id", intent.creator_id).eq("subscriber_id", intent.subscriber_id)
          .eq("status", "active").maybeSingle();
        ok = !!active;
        errorMessage = "This renewal is no longer active. Please start a new subscription.";
      } else ok = false;
      await telegramCall(token, "answerPreCheckoutQuery", {
        pre_checkout_query_id: q.id, ok,
        ...(ok ? {} : { error_message: errorMessage }),
      });
      return reply({ ok: true });
    }

    const subscriptionUpdate = update.subscription;
    if (subscriptionUpdate) {
      const payload = String(subscriptionUpdate.invoice_payload || "");
      const state = String(subscriptionUpdate.state || "");
      const { data: intent } = await admin.from("subscription_payment_intents")
        .select("creator_id,subscriber_id,telegram_user_id").eq("id", payload).maybeSingle();
      if (intent && Number(subscriptionUpdate.user?.id) === Number(intent.telegram_user_id) && (state === "canceled" || state === "active")) {
        const { error } = await admin.from("creator_subscriptions").update({
          cancel_at_period_end: state === "canceled", updated_at: new Date().toISOString(),
        }).eq("creator_id", intent.creator_id).eq("subscriber_id", intent.subscriber_id).eq("provider", "telegram_stars");
        if (error) throw error;
      }
      return reply({ ok: true });
    }

    const message = update.message;
    const payment = message?.successful_payment;
    if (payment) {
      const telegramId = Number(message.from?.id);
      const payloadId = String(payment.invoice_payload || "");
      if (payment.currency !== "XTR" || !payment.telegram_payment_charge_id) return reply({ ok: true });
      const { data: original, error: intentError } = await admin.from("subscription_payment_intents")
        .select("id,subscriber_id,creator_id,plan_id,telegram_user_id,amount_stars,status,expires_at")
        .eq("id", payloadId).maybeSingle();
      if (intentError || !original || Number(original.telegram_user_id) !== telegramId || Number(payment.total_amount) !== original.amount_stars) {
        console.error("Rejected Stars payment: invoice intent mismatch");
        return reply({ ok: true });
      }
      const chargeId = String(payment.telegram_payment_charge_id);
      const { data: duplicate } = await admin.from("creator_subscription_payments")
        .select("id").eq("telegram_payment_charge_id", chargeId).maybeSingle();
      if (duplicate) return reply({ ok: true });

      let intentId = original.id;
      if (original.status === "paid") {
        if (payment.is_recurring !== true || payment.is_first_recurring === true) return reply({ ok: true });
        const { data: active } = await admin.from("creator_subscriptions").select("id,status")
          .eq("creator_id", original.creator_id).eq("subscriber_id", original.subscriber_id)
          .eq("status", "active").maybeSingle();
        if (!active) return reply({ ok: true });
        const { data: renewal, error } = await admin.from("subscription_payment_intents").insert({
          subscriber_id: original.subscriber_id, creator_id: original.creator_id, plan_id: original.plan_id,
          telegram_user_id: telegramId, amount_stars: original.amount_stars, status: "pending",
          expires_at: new Date(Date.now() + 20 * 60 * 1000).toISOString(),
        }).select("id").single();
        if (error || !renewal) throw error || new Error("Could not record renewal intent");
        intentId = renewal.id;
      } else if (original.status !== "pending" || new Date(original.expires_at).getTime() < Date.now()) {
        return reply({ ok: true });
      }

      const periodEnd = payment.subscription_expiration_date
        ? new Date(Number(payment.subscription_expiration_date) * 1000).toISOString()
        : new Date(Date.now() + PERIOD * 1000).toISOString();

      const { data: subscription, error: subError } = await admin.from("creator_subscriptions")
        .upsert({
          creator_id: original.creator_id, subscriber_id: original.subscriber_id, plan_id: original.plan_id,
          provider: "telegram_stars", provider_subscription_id: chargeId,
          status: "active", current_period_end: periodEnd, cancel_at_period_end: false, updated_at: new Date().toISOString(),
        }, { onConflict: "creator_id,subscriber_id" })
        .select("id").single();
      if (subError || !subscription) throw subError || new Error("Could not activate subscription");

      const platformFee = 0;
      const { error: paymentError } = await admin.from("creator_subscription_payments").insert({
        intent_id: intentId, creator_subscription_id: subscription.id,
        creator_id: original.creator_id, subscriber_id: original.subscriber_id, plan_id: original.plan_id,
        amount_stars: payment.total_amount, platform_fee_stars: platformFee,
        creator_earning_stars: payment.total_amount, telegram_payment_charge_id: chargeId,
        telegram_provider_charge_id: payment.provider_payment_charge_id || null, period_end: periodEnd,
      });
      if (paymentError) throw paymentError;
      await admin.from("subscription_payment_intents").update({
        status: "paid", telegram_payment_charge_id: chargeId, paid_at: new Date().toISOString(),
      }).eq("id", intentId);
      return reply({ ok: true });
    }
    return reply({ ok: true });
  } catch (error) {
    console.error("telegram-stars-webhook:", error);
    // Return 500 so Telegram retries transient database failures.
    return reply({ ok: false }, 500);
  }
});
