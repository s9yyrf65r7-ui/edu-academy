
const BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN")!;
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const WEBHOOK_SECRET = Deno.env.get("TELEGRAM_WEBHOOK_SECRET")!;

const plans: Record<string, {
  amount: number;
  days: number;
  minutes?: number;
  title: string;
  recurring?: boolean;
}> = {
  // Legacy plans remain accepted for invoices and recurring subscriptions created before the price update.
  week: { amount: 60, days: 7, title: "Premium на 7 дней" },
  month: { amount: 300, days: 30, title: "Premium на 30 дней", recurring: true },
  gift_week: { amount: 99, days: 7, title: "Подарок · 7 дней EDU Premium" },
  week_v2: { amount: 99, days: 7, title: "Premium на 7 дней" },
  month_v2: { amount: 399, days: 30, title: "Premium на 30 дней", recurring: true },
  week_v3: { amount: 100, days: 7, title: "Premium на 7 дней" },
  month_v3: { amount: 350, days: 30, title: "Premium на 30 дней", recurring: true },
  year: { amount: 3000, days: 365, title: "Premium на 365 дней" },
  test_2m: { amount: 1, days: 0, minutes: 2, title: "Тест Premium — 2 минуты" }
};

const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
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

  if (parts.length !== (parts[2]==="gift_week"?5:4) || parts[0] !== "edu") return null;

  const [, userId, plan] = parts;

  if (!plans[plan]) return null;

  const recipient=parts[4];
  if(plan==="gift_week"&&(!/^\d{3,22}$/.test(recipient||"")||recipient===userId))return null;
  return { userId, plan, recipient, invoiceRef: parts[3] };
}

async function alreadyRenews(userId: string) {
  const [current] = await db(
    "premium_subscriptions?telegram_id=eq." + encodeURIComponent(userId) +
    "&select=plan,expires_at,auto_renew&limit=1"
  );
  return Boolean(current && plans[current.plan]?.recurring &&
    current.auto_renew !== false && new Date(current.expires_at).getTime() > Date.now());
}

async function createInvoice(userId: string, planName: string, recipient="") {
  if (typeof planName!=="string"||!Object.hasOwn(plans,planName)) throw new Error("Неизвестный тариф");
  const plan = plans[planName];
  if (["week","month","week_v2","month_v2"].includes(planName)) {
    return {success:false,error:"Тарифы обновились. Открой приложение заново, чтобы увидеть актуальные цены."};
  }

  if (planName === "test_2m") {
    if (userId !== "710446732") throw new Error("Тестовый тариф доступен только владельцу EDU Academy.");
    const profiles = await db("learning_profiles?telegram_id=eq." + encodeURIComponent(userId) + "&select=role&limit=1");
    if (!["owner"].includes(String(profiles?.[0]?.role || ""))) throw new Error("Тестовый тариф доступен только владельцу EDU Academy.");
  }

  if (plan.recurring && await alreadyRenews(userId)) {
    return { success: false, error: "Автопродление уже включено. Управлять подпиской можно на странице EDU Premium." };
  }

  let recipientLabel="";
  if(planName==="gift_week"){
    if(!/^\d{3,22}$/.test(recipient)||recipient===userId)return {success:false,error:"Выбери друга."};
    const [a,b]=[userId,recipient].sort();
    const [friends,profile]=await Promise.all([
      db("learning_friendships?select=status&user_a=eq."+a+"&user_b=eq."+b+"&status=eq.accepted"),
      db("learning_profiles?select=public_id&telegram_id=eq."+recipient)
    ]);
    if(!friends?.length||!profile?.[0]?.public_id)return {success:false,error:"Подарить Premium можно только другу."};
    recipientLabel="ID "+profile[0].public_id;
  }
  const invoiceRef=crypto.randomUUID();
  const payload=`edu:${userId}:${planName}:${invoiceRef}`+(recipientLabel?":"+recipient:"");

  const invoice: Record<string, unknown> = {
    title: plan.title,
    description: recipientLabel ? "Для "+recipientLabel+". Получатель активирует подарок в разделе «Друзья». Без автопродления."
      : plan.recurring ? `Подписка на EDU Premium. ${plan.amount} ⭐ каждые 30 дней. Отключить автопродление можно в профиле EDU Academy.`
      : "Разовая оплата EDU Premium. Без автопродления.",
    payload,
    currency: "XTR",
    prices: [{ label: plan.title, amount: plan.amount }]
  };

  if (plan.recurring) {
    invoice.subscription_period = 2592000;
  }

  const link = await telegram("createInvoiceLink", invoice);

  return { success: true, invoice_link: link, invoice_ref: invoiceRef };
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

  // An invoice may have been opened before the user subscribed in another tab.
  const duplicate = valid && plan?.recurring && await alreadyRenews(parsed!.userId);
  await telegram("answerPreCheckoutQuery", {
    pre_checkout_query_id: query.id,
    ok: valid && !duplicate,
    ...(valid && !duplicate ? {} : {
      error_message: duplicate ? "У тебя уже есть подписка с автопродлением." : "Не удалось проверить заказ. Создайте счёт заново."
    })
  });
}

async function notifyPaymentSupportAdmins(ticketId: string, userId: string, message: string) {
  const admins = await db("learning_profiles?role=in.(owner,admin)&select=telegram_id,display_name&limit=10") || [];
  for (const admin of admins) {
    try {
      await telegram("sendMessage", {
        chat_id: admin.telegram_id,
        text: "Запрос по оплате EDU Academy\nЗаявка: " + ticketId +
          "\nПользователь: " + userId +
          "\nСообщение: " + message.slice(0, 3000) +
          "\nОтвет: /support_reply " + ticketId + " текст\nЗакрыть: /support_close " + ticketId
      });
    } catch (error) {
      console.error("Could not notify payment support admin", error);
    }
  }
  return admins.length;
}

async function handlePaymentSupportMessage(message: any) {
  const userId = String(message.from?.id || "");
  const text = String(message.text || "").trim();
  if (!userId || !text || message.chat?.type && message.chat.type !== "private") return;

  const startCommand = text.split(" ")[0].split("@")[0];
  if (startCommand === "/start") {
    const ref=/^\/start(?:@\w+)?\s+ref_([0-9]{1,14})$/.exec(text);
    if(ref)await db("rpc/edu_invite",{method:"POST",body:JSON.stringify({p_id:userId,p_ref:Number(ref[1])})})
      .catch(()=>console.error("Invite attribution unavailable"));
    await telegram("sendMessage", {
      chat_id: userId,
      text: "Добро пожаловать в EDU Academy! 🎓\n\nИзучай языки, занимайся с ИИ-репетитором, выполняй ежедневные задания и соревнуйся с друзьями.\n\nНажми кнопку ниже, чтобы открыть приложение.",
      reply_markup: {
        inline_keyboard: [[
          {
            text: "🚀 ОТКРЫТЬ EDU ACADEMY",
            web_app: { url: "https://s9yyrf65r7-ui.github.io/edu-academy/" }
          }
        ]]
      }
    });
    return;
  }

  const profileRows = await db("learning_profiles?telegram_id=eq." + encodeURIComponent(userId) + "&select=role&limit=1") || [];
  const isAdmin = ["owner","admin"].includes(String(profileRows[0]?.role || ""));

  if (isAdmin) {
    const replyMatch = text.match(/^\/support_reply\s+([0-9a-f-]{36})\s+([\s\S]{1,3500})$/i);
    if (replyMatch) {
      const ticketId = replyMatch[1];
      const ticketRows = await db("premium_support_tickets?id=eq." + ticketId + "&status=eq.open&select=id,telegram_id&limit=1") || [];
      const ticket = ticketRows[0];
      if (!ticket) {
        await telegram("sendMessage", { chat_id: userId, text: "Открытая заявка не найдена." });
        return;
      }
      await db("premium_support_messages", {
        method: "POST", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ ticket_id: ticketId, sender_telegram_id: userId, sender_role: "admin", message: replyMatch[2].slice(0, 4000) })
      });
      await db("premium_support_tickets?id=eq." + ticketId, {
        method: "PATCH", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ updated_at: new Date().toISOString() })
      });
      await telegram("sendMessage", { chat_id: ticket.telegram_id, text: "Поддержка EDU Academy:\n" + replyMatch[2].slice(0, 3500) });
      await telegram("sendMessage", { chat_id: userId, text: "Ответ отправлен пользователю." });
      return;
    }

    const closeMatch = text.match(/^\/support_close\s+([0-9a-f-]{36})$/i);
    if (closeMatch) {
      const ticketId = closeMatch[1];
      const ticketRows = await db("premium_support_tickets?id=eq." + ticketId + "&status=eq.open&select=id,telegram_id&limit=1") || [];
      const ticket = ticketRows[0];
      if (!ticket) {
        await telegram("sendMessage", { chat_id: userId, text: "Открытая заявка не найдена." });
        return;
      }
      await db("premium_support_tickets?id=eq." + ticketId, {
        method: "PATCH", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ status: "closed", updated_at: new Date().toISOString() })
      });
      await telegram("sendMessage", { chat_id: ticket.telegram_id, text: "Заявка в поддержку EDU Academy закрыта. Если вопрос остался, отправь /paysupport ещё раз." });
      await telegram("sendMessage", { chat_id: userId, text: "Заявка закрыта." });
      return;
    }
  }

  if (/^\/paysupport(?:@\w+)?(?:\s|$)/i.test(text)) {
    let tickets = await db("premium_support_tickets?telegram_id=eq." + encodeURIComponent(userId) + "&status=eq.open&select=id&order=updated_at.desc&limit=1") || [];
    if (!tickets.length) {
      tickets = await db("premium_support_tickets", {
        method: "POST", headers: { Prefer: "return=representation" },
        body: JSON.stringify({ telegram_id: userId, status: "open" })
      }) || [];
    }
    const ticket = tickets[0];
    if (!ticket?.id) {
      await telegram("sendMessage", { chat_id: userId, text: "Не удалось создать обращение. Попробуй позже." });
      return;
    }
    const details = text.replace(/^\/paysupport(?:@\w+)?/i, "").trim();
    if (details) {
      await db("premium_support_messages", {
        method: "POST", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ ticket_id: ticket.id, sender_telegram_id: userId, sender_role: "user", message: details.slice(0, 4000) })
      });
      await db("premium_support_tickets?id=eq." + ticket.id, {
        method: "PATCH", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ updated_at: new Date().toISOString() })
      });
      await notifyPaymentSupportAdmins(ticket.id, userId, details);
    }
    await telegram("sendMessage", {
      chat_id: userId,
      text: "Обращение EDU Academy №" + ticket.id +
        " зарегистрировано. Опиши проблему следующим сообщением: укажи дату, сумму в Stars и что произошло. Не отправляй пароли, коды входа или данные банковских карт.\n\nКоманда поддержки ответит здесь."
    });
    return;
  }

  const tickets = await db("premium_support_tickets?telegram_id=eq." + encodeURIComponent(userId) + "&status=eq.open&select=id&order=updated_at.desc&limit=1") || [];
  const ticket = tickets[0];
  if (!ticket?.id || text.startsWith("/")) return;

  await db("premium_support_messages", {
    method: "POST", headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ ticket_id: ticket.id, sender_telegram_id: userId, sender_role: "user", message: text.slice(0, 4000) })
  });
  await db("premium_support_tickets?id=eq." + ticket.id, {
    method: "PATCH", headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ updated_at: new Date().toISOString() })
  });
  const notified = await notifyPaymentSupportAdmins(ticket.id, userId, text);
  await telegram("sendMessage", {
    chat_id: userId,
    text: notified
      ? "Сообщение передано поддержке EDU Academy. Номер заявки: " + ticket.id
      : "Сообщение сохранено. Команда поддержки пока не подключена к боту; повтори обращение позже."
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
    !payment.telegram_payment_charge_id ||
    (Boolean(plan.recurring) !== Boolean(payment.is_recurring)) ||
    (plan.recurring && !payment.subscription_expiration_date)
  ) {
    throw new Error("Проверка успешного платежа не пройдена");
  }

  if(parsed.plan==="gift_week"){
    const awarded=await db("rpc/edu_gift",{method:"POST",body:JSON.stringify({
      p_id:userId,p_recipient:parsed.recipient,p_charge:payment.telegram_payment_charge_id,
      p_amount:payment.total_amount,p_currency:payment.currency
    })});
    return {success:true,duplicate:awarded===false};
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
        Math.max(now, currentExpiry) + (plan.minutes ? plan.minutes * 60000 : plan.days * 86400000)
      );

  // Атомарно записываем платёж и активируем Premium.
  const activated = await db("rpc/activate_premium_invoice", {
    method: "POST",
    body: JSON.stringify({
      p_charge_id: payment.telegram_payment_charge_id,
      p_invoice_ref: parsed.invoiceRef,
      p_first_recurring: payment.is_first_recurring === true,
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

      return response(await createInvoice(userId, body.plan, String(body.recipient||"")));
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
    } else if (typeof body.message?.text === "string") {
      await handlePaymentSupportMessage(body.message);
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
