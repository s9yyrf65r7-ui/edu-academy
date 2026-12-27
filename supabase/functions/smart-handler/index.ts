
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function response(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

async function hmac(key: Uint8Array<ArrayBuffer>, message: string): Promise<Uint8Array<ArrayBuffer>> {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    key,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  return new Uint8Array(
    await crypto.subtle.sign(
      "HMAC",
      cryptoKey,
      new TextEncoder().encode(message),
    ),
  );
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifyTelegram(initData: string, botToken: string) {
  const params = new URLSearchParams(initData);
  const receivedHash = params.get("hash");

  if (!receivedHash) throw new Error("Открой EDU Academy через Telegram.");

  params.delete("hash");

  const entries = Array.from(params.entries()).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  const dataCheckString = entries.map(([k, v]) => `${k}=${v}`).join("\n");

  const secretKey = await hmac(
    new TextEncoder().encode("WebAppData"),
    botToken,
  );

  const calculatedHash = toHex(
    await hmac(secretKey, dataCheckString),
  );

  if (!constantTimeEqual(calculatedHash, receivedHash)) {
    throw new Error("Invalid Telegram authorization");
  }

  const authDate = Number(params.get("auth_date"));

  if (!authDate || Date.now() / 1000 - authDate > 3600 || authDate > Date.now() / 1000 + 60) {
    throw new Error("Telegram session expired. Reopen the app.");
  }

  const userText = params.get("user");
  if (!userText) throw new Error("Telegram user not found");

  const user = JSON.parse(userText);

  if (!user.id) throw new Error("Telegram user ID not found");

  return String(user.id);
}

async function supabaseRequest(
  path: string,
  method = "GET",
  body?: unknown,
  prefer?: string,
) {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!url || !key) throw new Error("Supabase server configuration missing");

  const headers: Record<string, string> = {
    "apikey": key,
    "Authorization": `Bearer ${key}`,
    "Content-Type": "application/json",
  };

  if (prefer) headers["Prefer"] = prefer;

  const result = await fetch(`${url}/rest/v1/${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await result.text();

  if (!result.ok) {
    console.error("Supabase error:", text);
    throw new Error("Database request failed");
  }

  return text ? JSON.parse(text) : null;
}

async function getPremiumStatus(telegramId: string, invoiceRef?: string) {
  const id = encodeURIComponent(telegramId);
  const [profiles, subscriptions, claims, receipt] = await Promise.all([
    supabaseRequest(`learning_profiles?select=role&telegram_id=eq.${id}&limit=1`),
    supabaseRequest(`premium_subscriptions?select=plan,expires_at,auto_renew&telegram_id=eq.${id}&limit=1`),
    supabaseRequest(`premium_trial_claims?select=telegram_id&telegram_id=eq.${id}&limit=1`),
    typeof invoiceRef === "string" && /^[a-f0-9-]{36}$/i.test(invoiceRef)
      ? supabaseRequest(`premium_payments?select=plan&telegram_id=eq.${id}&invoice_ref=eq.${invoiceRef}&limit=1`)
      : null,
  ]);
  const isOwner = profiles?.[0]?.role === "owner";

  const subscription = subscriptions?.[0] || null;
  const trialUsed = Boolean(claims?.length);

  const expiresAt = subscription?.expires_at || null;
  const active = Boolean(
    expiresAt && new Date(expiresAt).getTime() > Date.now()
  );

  const trialExpired = Boolean(
    !isOwner && trialUsed && subscription?.plan === "trial" && expiresAt &&
    new Date(expiresAt).getTime() <= Date.now()
  );

  // Owner access never expires, but a separate Stars subscription can still renew.
  const monthly = active && ["month", "month_v2", "month_v3"].includes(subscription.plan);
  const renews = monthly && subscription.auto_renew !== false;
  const [renewal] = renews ? await supabaseRequest(
    `premium_payments?select=amount,subscription_until&telegram_id=eq.${id}&plan=eq.${subscription.plan}&order=subscription_until.desc.nullslast,paid_at.desc&limit=1`,
  ) : [];
  return {
    success: true,
    active: isOwner || active,
    owner: isOwner,
    plan: isOwner ? "owner" : active ? subscription.plan : null,
    expires_at: !isOwner && active ? expiresAt : null,
    monthly,
    auto_renew: renews,
    renewal_at: renews ? renewal?.subscription_until || expiresAt : null,
    renewal_amount: renewal?.amount ?? null,
    subscription_until: monthly ? expiresAt : null,
    paid_plan: receipt?.[0]?.plan ?? null,
    trial_used: isOwner || trialUsed,
    trial_expired: trialExpired,
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return response({ success: false, error: "Этот тип запроса не поддерживается." }, 405);
  }

  try {
    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");

    if (!botToken) {
      throw new Error("Telegram bot configuration missing");
    }

    const body = await req.json();
    const initData = body?.initData;

    if (!initData) {
      return response({
        success: false,
        error: "Telegram authorization required",
      }, 401);
    }

    const telegramId = await verifyTelegram(initData, botToken);
    const action = body?.action || "trial";

    if (action === "status") {
      return response(await getPremiumStatus(telegramId, body.invoice_ref));
    }

    if (action !== "trial") {
      return response({
        success: false,
        error: "Неизвестное действие.",
      }, 400);
    }

    const currentStatus = await getPremiumStatus(telegramId);

    if (currentStatus.active) {
      return response({
        success: false,
        error: "Premium уже активен.",
      });
    }

    if (currentStatus.trial_used) {
      return response({
        success: false,
        error: "Ты уже использовал бесплатный период.",
      });
    }

    const now = new Date();
    const expires = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);

    const activated = await supabaseRequest(
      "rpc/activate_premium_trial_once",
      "POST",
      {
        p_telegram_id: telegramId,
        p_expires_at: expires.toISOString(),
      },
    );

    if (activated !== true) {
      return response({
        success: false,
        error: "Пробный период уже использован или Premium активен.",
      }, 409);
    }

    return response({
      success: true,
      plan: "trial",
      expires_at: expires.toISOString(),
    });
  } catch (error) {
    console.error("smart-handler error:", error);

    const message = error instanceof Error ? error.message : "Server error";

    if (
      message.includes("Telegram authorization") ||
      message.includes("Invalid Telegram") ||
      message.includes("session expired")
    ) {
      return response({ success: false, error: "Сессия Telegram истекла. Перезапусти приложение через Telegram." }, 401);
    }

    return response({
      success: false,
      error: "Не удалось обработать запрос Premium. Попробуй позже.",
    }, 500);
  }
});
