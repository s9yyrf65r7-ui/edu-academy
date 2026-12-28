import { auditStatus, allowBurst, readObject } from "../_shared/guard.ts";
const BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN")!;
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;

const secretKeys = JSON.parse(
  Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}"
);

const SERVICE_KEY = secretKeys.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function response(data: unknown, status = 200) {
  auditStatus(status);
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function toHex(buffer: Uint8Array) {
  return [...buffer]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hmac(keyBytes: Uint8Array<ArrayBuffer>, data: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  return new Uint8Array(
    await crypto.subtle.sign(
      "HMAC",
      key,
      new TextEncoder().encode(data),
    ),
  );
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifyInitData(initData: string) {
  const params = new URLSearchParams(initData);
  const receivedHash = params.get("hash");

  if (!receivedHash) return null;

  params.delete("hash");

  const entries = [...params.entries()].sort(
    ([a], [b]) => a.localeCompare(b),
  );

  const dataCheckString = entries
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const secretKey = await hmac(
    new TextEncoder().encode("WebAppData"),
    BOT_TOKEN,
  );

  const calculatedHash = toHex(
    await hmac(secretKey, dataCheckString),
  );

  if (!constantTimeEqual(calculatedHash, receivedHash)) return null;

  const authDate = Number(params.get("auth_date"));

  if (
    !authDate ||
    Date.now() / 1000 - authDate > 3600 ||
    authDate > Date.now() / 1000 + 60
  ) {
    return null;
  }

  const userText = params.get("user");

  if (!userText) return null;

  try {
    return JSON.parse(userText);
  } catch {
    return null;
  }
}

async function supabaseRequest(
  path: string,
  options: RequestInit = {},
) {
  return await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SERVICE_KEY,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return response({ success: false, error: "Запрос должен быть отправлен методом POST." }, 405);
  }

  try {
    if (!BOT_TOKEN || !SUPABASE_URL || !SERVICE_KEY) {
      return response({
        success: false,
        error: "Сервис временно недоступен. Попробуй позже.",
      }, 500);
    }

    const input = await readObject(req,12000);
    if (input.status !== 200) return response({success:false,error:"Некорректный запрос."},input.status);
    const body = input.body;
    const initData = body.initData;

    if (typeof initData !== "string" || !initData) {
      return response({
        success: false,
        error: "Открой приложение через Telegram.",
      }, 401);
    }

    const user = await verifyInitData(initData);

    if (!user?.id) {
      return response({
        success: false,
        error: "Сессия Telegram истекла. Перезапусти приложение.",
      }, 401);
    }

    const telegramId = String(user.id);

    if (!allowBurst("cancel:"+telegramId,10)) return response({success:false,error:"Подожди минуту."},429);
    // Получаем подписку пользователя
    const subResponse = await supabaseRequest(
      `premium_subscriptions?select=plan,expires_at,auto_renew&telegram_id=eq.${encodeURIComponent(telegramId)}&limit=1`,
    );

    if (!subResponse.ok) {
      return response({
        success: false,
        error: "Не удалось проверить подписку. Попробуй позже.",
      }, 500);
    }

    const subscriptions = await subResponse.json();
    const subscription = subscriptions[0];

    if (!subscription || !["month", "month_v2", "month_v3"].includes(subscription.plan)) {
      return response({
        success: false,
        error: "Активная месячная подписка не найдена.",
      }, 404);
    }

    if (
      !subscription.expires_at ||
      new Date(subscription.expires_at).getTime() <= Date.now()
    ) {
      return response({
        success: false,
        error: "Срок подписки уже закончился.",
      }, 400);
    }

    if (subscription.auto_renew === false) {
      return response({
        success: true,
        message: "Auto-renewal is already disabled",
        expires_at: subscription.expires_at,
      });
    }

    // A user can subscribe again on the same plan. Target the latest initial
    // charge, never a renewal or the first subscription from years ago.
    const filter = `telegram_id=eq.${encodeURIComponent(telegramId)}&plan=eq.${encodeURIComponent(subscription.plan)}`;
    const receipts = `premium_payments?select=telegram_payment_charge_id&${filter}`;
    const paymentResponse = await supabaseRequest(
      receipts + "&first_recurring=eq.true&order=paid_at.desc&limit=1",
    );

    if (!paymentResponse.ok) {
      return response({
        success: false,
        error: "Не удалось найти исходный платёж. Обратись в поддержку.",
      }, 500);
    }

    let [payment] = await paymentResponse.json();
    if (!payment) {
      // Older versions did not record Telegram's is_first_recurring flag.
      const legacy = await supabaseRequest(receipts + "&order=paid_at.asc&limit=1");
      if (legacy.ok) [payment] = await legacy.json();
    }

    if (!payment?.telegram_payment_charge_id) {
      return response({
        success: false,
        error: "Исходный платёж месячной подписки не найден.",
      }, 404);
    }

    // Отменяем следующее автоматическое списание в Telegram
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/editUserStarSubscription`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.id,
          telegram_payment_charge_id:
            payment.telegram_payment_charge_id,
          is_canceled: true,
        }),
      },
    );

    const telegramResult = await telegramResponse.json();

    if (!telegramResponse.ok || !telegramResult.ok || telegramResult.result !== true) {
      return response({
        success: false,
        error: "Telegram не подтвердил отмену автопродления.",
        details: telegramResult.description ?? "Unknown error",
      }, 502);
    }

    // Записываем отмену автопродления
    const updateResponse = await supabaseRequest(
      `premium_subscriptions?${filter}&expires_at=eq.${encodeURIComponent(subscription.expires_at)}`,
      {
        method: "PATCH",
        headers: {
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          auto_renew: false,
        }),
      },
    );

    if (!updateResponse.ok || (await updateResponse.json())?.[0]?.auto_renew !== false) {
      return response({
        success: false,
        error: "Автопродление отменено в Telegram, но статус не обновился. Обратись в поддержку.",
      }, 500);
    }

    return response({
      success: true,
      message: "Auto-renewal canceled",
      expires_at: subscription.expires_at,
    });

  } catch (error) {
    return response({
      success: false,
      error: "Не удалось отменить автопродление. Попробуй позже.",
    }, 500);
  }
});
