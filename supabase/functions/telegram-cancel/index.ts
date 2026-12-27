
const BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN")!;
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;

const secretKeys = JSON.parse(
  Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}"
);

const SERVICE_KEY = secretKeys.default;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function response(data: unknown, status = 200) {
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

    const body = await req.json();
    const initData = body.initData;

    if (!initData) {
      return response({
        success: false,
        error: "Открой приложение через Telegram.",
      }, 400);
    }

    const user = await verifyInitData(initData);

    if (!user?.id) {
      return response({
        success: false,
        error: "Сессия Telegram истекла. Перезапусти приложение.",
      }, 401);
    }

    const telegramId = String(user.id);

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

    // Находим самый первый платёж месячной подписки
    const paymentResponse = await supabaseRequest(
      `premium_payments?select=telegram_payment_charge_id,paid_at&telegram_id=eq.${encodeURIComponent(telegramId)}&plan=eq.${encodeURIComponent(subscription.plan)}&order=paid_at.asc&limit=1`,
    );

    if (!paymentResponse.ok) {
      return response({
        success: false,
        error: "Не удалось найти исходный платёж. Обратись в поддержку.",
      }, 500);
    }

    const payments = await paymentResponse.json();
    const payment = payments[0];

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

    if (!telegramResponse.ok || !telegramResult.ok) {
      return response({
        success: false,
        error: "Telegram не подтвердил отмену автопродления.",
        details: telegramResult.description ?? "Unknown error",
      }, 502);
    }

    // Записываем отмену автопродления
    const updateResponse = await supabaseRequest(
      `premium_subscriptions?telegram_id=eq.${encodeURIComponent(telegramId)}`,
      {
        method: "PATCH",
        headers: {
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          auto_renew: false,
        }),
      },
    );

    if (!updateResponse.ok) {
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
