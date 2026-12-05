
const BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN")!;
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const WEBHOOK_SECRET = Deno.env.get("TELEGRAM_WEBHOOK_SECRET")!;

const plans: Record<string, {
  amount: number;
  days: number;
  title: string;
  recurring?: boolean;
}> = {
  // Legacy plans remain accepted for invoices and recurring subscriptions created before the price update.
  week: { amount: 60, days: 7, title: "Premium на 7 дней" },
  month: { amount: 300, days: 30, title: "Premium на 30 дней", recurring: true },
  week_v2: { amount: 99, days: 7, title: "Premium на 7 дней" },
  month_v2: { amount: 399, days: 30, title: "Premium на 30 дней", recurring: true },
  year: { amount: 3000, days: 365, title: "Premium на 365 дней" }
};

const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-setup-secret"
};

function response(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers });
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifyInitData(initData: string): Promise<string | null> {
  if (!BOT_TOKEN || !initData) return null;

  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  const authDate = Number(params.get("auth_date"));

  if (!hash || !authDate ||
      Date.now() / 1000 - authDate > 3600 ||
      authDate > Date.now() / 1000 + 60) return null;

  params.delete("hash");

  const checkString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const encoder = new TextEncoder();

  const webAppKey = await crypto.subtle.importKey(
    "raw",
    encoder.encode("WebAppData"),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const secret = await crypto.subtle.sign(
    "HMAC",
    webAppKey,
    encoder.encode(BOT_TOKEN)
  );

  const signKey = await crypto.subtle.importKey(
    "raw",
    secret,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    signKey,
    encoder.encode(checkString)
  );

  const calculated = [...new Uint8Array(signature)]
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");

  if (!constantTimeEqual(calculated, hash)) return null;

  try {
    const user = JSON.parse(params.get("user") || "{}");
    return user.id ? String(user.id) : null;
  } catch {
    return null;
  }
}

async function telegram(method: string, body: unknown) {
  const result = await fetch(
    `https://api.telegram.org/bot${BOT_TOKEN}/${method}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }
  );

  const data = await result.json();

  if (!data.ok) {
    throw new Error(data.description || "Telegram API error");
  }

  return data.result;
}

async function db(path: string, options: RequestInit = {}) {
  const result = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const text = await result.text();

  if (!result.ok) {
    throw new Error(`Supabase error ${result.status}: ${text}`);
  }

  return text ? JSON.parse(text) : null;
}

function parsePayload(payload: string) {
  const parts = payload.split(":");

  if (parts.length !== 4 || parts[0] !== "edu") return null;

  const [, userId, plan] = parts;

  if (!plans[plan]) return null;

  return { userId, plan };
}

async function createInvoice(userId: string, planName: string) {
  const plan = plans[planName];

  if (!plan) throw new Error("Неизвестный тариф");

  const payload =
    `edu:${userId}:${planName}:${crypto.randomUUID()}`;

  const invoice: Record<string, unknown> = {
    title: plan.title,
    description: "Доступ ко всем возможностям EDU Academy Premium",
    payload,
    currency: "XTR",
    prices: [{ label: plan.title, amount: plan.amount }]
  };

  if (plan.recurring) {
    invoice.subscription_period = 2592000;
  }

  const link = await telegram("createInvoiceLink", invoice);

  return { success: true, invoice_link: link };
}

async function handlePreCheckout(query: any) {
  const parsed = parsePayload(query.invoice_payload || "");
  const plan = parsed && plans[parsed.plan];

  const valid = !!(
    parsed &&
    plan &&
    parsed.userId === String(query.from?.id) &&
    query.currency === "XTR" &&
    query.total_amount === plan.amount
  );

  await telegram("answerPreCheckoutQuery", {
    pre_checkout_query_id: query.id,
    ok: valid,
    ...(valid ? {} : {
      error_message: "Не удалось проверить заказ. Создайте счёт заново."
    })
  });
}

async function handleSuccessfulPayment(message: any) {
  const payment = message.successful_payment;
  const parsed = parsePayload(payment.invoice_payload || "");
  const plan = parsed && plans[parsed.plan];
  const userId = String(message.from?.id || "");

  if (
    !parsed ||
    !plan ||
    parsed.userId !== userId ||
    payment.currency !== "XTR" ||
    payment.total_amount !== plan.amount ||
    !payment.telegram_payment_charge_id
  ) {
    throw new Error("Проверка успешного платежа не пройдена");
  }

  // Определяем дату окончания доступа.
  const currentRows = await db(
    `premium_subscriptions?telegram_id=eq.${encodeURIComponent(userId)}&select=expires_at&limit=1`
  );

  const now = Date.now();

  const currentExpiry = currentRows?.[0]?.expires_at
    ? new Date(currentRows[0].expires_at).getTime()
    : 0;

  const expiry = payment.subscription_expiration_date
    ? new Date(payment.subscription_expiration_date * 1000)
    : new Date(
        Math.max(now, currentExpiry) + plan.days * 86400000
      );

  // Атомарно записываем платёж и активируем Premium.
  const activated = await db("rpc/activate_premium_once", {
    method: "POST",
    body: JSON.stringify({
      p_charge_id: payment.telegram_payment_charge_id,
      p_telegram_id: userId,
      p_plan: parsed.plan,
      p_amount: payment.total_amount,
      p_currency: payment.currency,
      p_expires_at: expiry.toISOString()
    })
  });

  return {
    success: true,
    duplicate: activated === false
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers });
  }

  try {
    if (!BOT_TOKEN || !SUPABASE_URL ||
        !SERVICE_KEY || !WEBHOOK_SECRET) {
      throw new Error("Не настроены секреты функции");
    }

    const body = await req.json();

    // Настройка webhook Telegram
    if (body.action === "setup_webhook") {
      if (!constantTimeEqual(req.headers.get("x-setup-secret") || "", WEBHOOK_SECRET)) {
        return response({ success: false, error: "Unauthorized" }, 401);
      }

      const result = await telegram("setWebhook", {
        url: `${SUPABASE_URL}/functions/v1/telegram-payment`,
        secret_token: WEBHOOK_SECRET,
        allowed_updates: ["message", "pre_checkout_query"],
        drop_pending_updates: false
      });

      return response({ success: true, telegram: result });
    }

    // Создание счёта
    if (body.action === "create_invoice") {
      const userId = await verifyInitData(body.initData || "");

      if (!userId) {
        return response({
          success: false,
          error: "Не удалось проверить Telegram-пользователя"
        }, 401);
      }

      return response(await createInvoice(userId, body.plan));
    }

    // Проверка подлинности webhook
    const suppliedSecret =
      req.headers.get("x-telegram-bot-api-secret-token");

    if (!constantTimeEqual(suppliedSecret || "", WEBHOOK_SECRET)) {
      return response({ success: false, error: "Unauthorized webhook" }, 401);
    }

    if (body.pre_checkout_query) {
      await handlePreCheckout(body.pre_checkout_query);
    }

    if (body.message?.successful_payment) {
      await handleSuccessfulPayment(body.message);
    }

    return response({ ok: true });

  } catch (error) {
    console.error(error);
    return response({
      success: false,
      error: String(error)
    }, 500);
  }
});
