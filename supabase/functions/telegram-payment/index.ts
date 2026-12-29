import { auditStatus, allowBurst, readObject } from "../_shared/guard.ts";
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
  year_v2: { amount: 3500, days: 365, title: "Premium на 365 дней" },
  test_2m: { amount: 1, days: 0, minutes: 2, title: "Тест Premium — 2 минуты" }
};

const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-setup-secret"
};

function response(data: unknown, status = 200) {
  auditStatus(status);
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
    throw new Error("Payment database request failed");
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

async function createInvoice(userId: string, planName: string, publicId="") {
  if (typeof planName!=="string"||!Object.hasOwn(plans,planName)) throw new Error("Неизвестный тариф");
  const plan = plans[planName];
  if (["week","month","week_v2","month_v2","year"].includes(planName)) {
    return {success:false,error:"Тарифы обновились. Открой приложение заново, чтобы увидеть актуальные цены."};
  }

  if (planName === "test_2m") {
    const profiles = await db("learning_profiles?telegram_id=eq." + encodeURIComponent(userId) + "&select=role&limit=1");
    if (!["owner"].includes(String(profiles?.[0]?.role || ""))) throw new Error("Тестовый тариф доступен только владельцу EDU Academy.");
  }

  if (plan.recurring && await alreadyRenews(userId)) {
    return { success: false, error: "Автопродление уже включено. Управлять подпиской можно на странице EDU Premium." };
  }

  let recipientLabel="", recipient="";
  if(planName==="gift_week"){
    const invalid={success:false,error:"Подарить Premium можно только другу."};
    if(!/^\d{1,8}$/.test(publicId)||!Number(publicId))return invalid;
    const [profile]=await db("learning_profiles?select=telegram_id,public_id&public_id=eq."+Number(publicId)+"&limit=1");
    recipient=String(profile?.telegram_id||"");
    if(!/^\d{3,22}$/.test(recipient)||recipient===userId)return invalid;
    const [a,b]=[userId,recipient].sort();
    const friends=await db("learning_friendships?select=status&user_a=eq."+a+"&user_b=eq."+b+"&status=eq.accepted");
    if(!friends?.length)return invalid;
    recipientLabel="ID "+String(profile.public_id).padStart(6,"0");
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

// Both the Mini App and the bot resolve the recipient from the stored ticket.
// The client can never supply the destination of a staff message.
const ticketPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

async function staffMember(id: string) {
  const rows = await db("learning_profiles?telegram_id=eq." + encodeURIComponent(id) + "&select=role&limit=1");
  return ["owner", "admin"].includes(rows?.[0]?.role);
}

async function supportTicket(id: string) {
  if (!ticketPattern.test(id)) return null;
  const rows = await db(`premium_support_tickets?id=eq.${id}&select=id,telegram_id,status,created_at,updated_at,started_at,sending_until&limit=1`);
  return rows?.[0] || null;
}

type Ticket = {
  id: string; telegram_id: string; status: string; created_at: string;
  updated_at: string; started_at: string | null; sending_until: string | null;
};

async function supportDetails(ticket: Ticket, before: string) {
  const user = "telegram_id=eq." + encodeURIComponent(ticket.telegram_id);
  const cursor = before ? "&id=lt." + before : "";
  const [profiles, subscriptions, payments, messages] = await Promise.all([
    db(`learning_profiles?${user}&select=public_id,display_name,role&limit=1`),
    db(`premium_subscriptions?${user}&select=plan,expires_at,auto_renew&limit=1`),
    db(`premium_payments?${user}&select=plan,amount,currency,paid_at&order=paid_at.desc&limit=10`),
    db(`premium_support_messages?ticket_id=eq.${ticket.id}&select=id,sender_role,message,created_at${cursor}&order=id.desc&limit=51`),
  ]);
  const profile = profiles?.[0];
  const sub = subscriptions?.[0];
  const active = Boolean(sub && Date.parse(sub.expires_at) > Date.now());
  const stage = ticket.status === "closed" ? "closed" : ticket.started_at ? "working" : "new";
  return {
    id: ticket.id, stage, updated_at: ticket.updated_at, created_at: ticket.created_at,
    display_name: profile?.display_name, public_id: profile?.public_id, owner: profile?.role === "owner",
    subscription: sub ? {
      plan: sub.plan, active, expires_at: sub.expires_at,
      auto_renew: active && Boolean(plans[sub.plan]?.recurring) && sub.auto_renew !== false,
    } : null,
    payments, messages: messages.slice(0, 50).reverse(), has_older: messages.length > 50,
  };
}

async function changeSupportTicket(staffId: string, ticket: Ticket, op: "reply" | "take" | "close", message: string):
  Promise<{success:boolean; warning?:string; code?:string}> {
  const stale = {success:false, code:"changed"};
  if (ticket.status !== "open" || (ticket.sending_until && Date.parse(ticket.sending_until) > Date.now())) return stale;
  const now = new Date().toISOString();
  const lease = new Date(Date.now()+60000).toISOString();
  const path = "premium_support_tickets?id=eq." + ticket.id;
  // Compare-and-set protects double taps and prevents closing over an unseen message.
  const patch = (filter:string, values:Record<string,unknown>)=>db(path+filter,{
    method:"PATCH", headers:{Prefer:"return=representation"}, body:JSON.stringify(values),
  });
  const result = await patch("&status=eq.open&updated_at=eq."+encodeURIComponent(ticket.updated_at), {
    updated_at:now,
    ...(op==="close" ? {status:"closed"} : op==="take" ? {started_at:ticket.started_at||now} : {sending_until:lease}),
  });
  if (!result?.length) return stale;
  if (op==="take") return {success:true};
  if (op==="close") {
    try {
      await telegram("sendMessage", {chat_id:ticket.telegram_id,
        text:"Заявка в поддержку EDU Academy закрыта. Если вопрос остался, отправь /paysupport ещё раз."});
      return {success:true};
    } catch {
      return {success:true, warning:"close_notice_failed"};
    }
  }

  // Persist replies as sent only after Telegram accepts the message.
  const leaseFilter = "&sending_until=eq."+encodeURIComponent(lease);
  let delivered=false;
  try {
    await telegram("sendMessage", {
      chat_id:ticket.telegram_id, text:"Поддержка EDU Academy:\n"+message,
    });
    delivered=true;
    await db("premium_support_messages", {
      method:"POST", headers:{Prefer:"return=minimal"},
      body:JSON.stringify({ticket_id:ticket.id,sender_telegram_id:staffId,sender_role:"admin",message}),
    });
    return {success:true};
  } catch {
    return delivered ? {success:true, warning:"history_failed"} : {success:false, code:"delivery_failed"};
  } finally {
    await patch(leaseFilter,{
      sending_until:null, updated_at:new Date().toISOString(),
      ...(delivered ? {started_at:ticket.started_at||now} : {}),
    }).catch(()=>console.error("Support ticket lease could not be released"));
  }
}

async function supportDashboard(body: Record<string,unknown>) {
  const staffId=await verifyInitData(typeof body.initData==="string" ? body.initData : "");
  if (!staffId) return response({success:false,code:"session"},401);
  if (!allowBurst("support:"+staffId,90)) return response({success:false,code:"busy"},429);
  if (!await staffMember(staffId)) return response({success:false,code:"forbidden"},403);
  const invalid=()=>response({success:false,code:"invalid"},400);
  const op=body.op;
  if (op==="list") {
    const filter=body.filter??"all", offset=body.offset??0;
    if (typeof filter!=="string" || !["all","new","working","closed"].includes(filter)
      || typeof offset!=="number" || !Number.isSafeInteger(offset) || offset<0 || offset>2147483647) return invalid();
    const data=await db("rpc/edu_support_queue",{
      method:"POST",body:JSON.stringify({p_staff:staffId,p_filter:filter,p_offset:offset}),
    });
    return response({success:true,...data});
  }
  if (typeof body.ticket!=="string" || !ticketPattern.test(body.ticket)) return invalid();
  const ticket=await supportTicket(body.ticket);
  if (!ticket) return response({success:false,code:"missing"},404);
  if (op==="detail") {
    const before=body.before??"";
    if (typeof before!=="string" || !/^\d{0,18}$/.test(before)) return invalid();
    return response({success:true,ticket:await supportDetails(ticket,before)});
  }
  if (op!=="take" && op!=="reply" && op!=="close") return invalid();
  const message=typeof body.message==="string" ? body.message.trim() : "";
  if (op==="reply" && (!message || message.length>3500)) return invalid();
  if (body.version!==ticket.updated_at) return response({success:false,code:"changed"});
  return response(await changeSupportTicket(staffId,ticket,op,message));
}

async function notifyPaymentSupportAdmins(ticketId: string) {
  const admins = await db("learning_profiles?role=in.(owner,admin)&select=telegram_id,display_name&limit=10") || [];
  for (const admin of admins) {
    try {
      await telegram("sendMessage", {
        chat_id: admin.telegram_id,
        text: "Запрос по оплате EDU Academy\nЗаявка: " + ticketId +
          "\n\nОтветить в приложении → Профиль → Аналитика академии → Поддержка" +
          "\n\nЧерез бота\n/support_reply " + ticketId + " текст\n/support_close " + ticketId
      });
    } catch (error) {
      console.error("Could not notify payment support admin");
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
    const welcome = telegram("sendMessage", {
      chat_id: userId,
      text: "Привет! Я Луми 👋\n\nВыбери один из пяти языков и попробуй первый урок. Начать можно бесплатно. Отдельная регистрация не нужна.",
      reply_markup: {
        inline_keyboard: [[
          {
            text: "Открыть EDU Academy",
            web_app: { url: "https://s9yyrf65r7-ui.github.io/edu-academy/" }
          }
        ]]
      }
    });
    const code=/^\/start(?:@\w+)?\s+([a-z0-9_-]{1,48})$/i.exec(text)?.[1]?.toLowerCase();
    const source=code && !/^ref_\d+$/.test(code) ? code : null;
    const record=db("rpc/edu_record_start",{method:"POST",body:JSON.stringify({p_id:userId,p_source:source})})
      .catch(()=>console.warn("Start attribution unavailable"));
    await Promise.all([welcome,record]);
    return;
  }

  const replyMatch = text.match(/^\/support_reply\s+([0-9a-f-]{36})\s+([\s\S]{1,3500})$/i);
  const closeMatch = text.match(/^\/support_close\s+([0-9a-f-]{36})$/i);
  if (replyMatch || closeMatch) {
    if (!await staffMember(userId)) return;
    const ticket=await supportTicket((replyMatch||closeMatch)![1]);
    if (!ticket || ticket.status!=="open") {
      await telegram("sendMessage", {chat_id:userId,text:"Открытая заявка не найдена."});
      return;
    }
    const result=await changeSupportTicket(userId,ticket,replyMatch?"reply":"close",replyMatch?.[2]||"");
    const note = result.warning==="close_notice_failed" ? "Заявка закрыта. Telegram не доставил уведомление." :
      result.warning==="history_failed" ? "Ответ отправлен, но не сохранён в истории." :
      result.code==="delivery_failed" ? "Telegram не подтвердил отправку. Проверь переписку." :
      !result.success ? "Заявка изменилась. Проверь её в разделе «Поддержка»." :
      replyMatch ? "Ответ отправлен пользователю." : "Заявка закрыта.";
    await telegram("sendMessage",{chat_id:userId,text:note});
    return;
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
      await notifyPaymentSupportAdmins(ticket.id);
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
  const notified = await notifyPaymentSupportAdmins(ticket.id);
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

  if (req.method !== "POST") return response({success:false,error:"POST required"},405);
  try {
    if (!BOT_TOKEN || !SUPABASE_URL ||
        !SERVICE_KEY || !WEBHOOK_SECRET) {
      throw new Error("Не настроены секреты функции");
    }

    const input = await readObject(req,262144);
    if (input.status !== 200) return response({success:false,error:"Некорректный запрос."},input.status);
    const body = input.body;

    if (body.action === "support_inbox") {
      try {
        return await supportDashboard(body);
      } catch {
        return response({success:false,code:"unavailable"},500);
      }
    }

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
      const userId = await verifyInitData(typeof body.initData==="string" ? body.initData : "");

      if (!userId) {
        return response({
          success: false,
          error: "Не удалось проверить Telegram-пользователя"
        }, 401);
      }

      if (!allowBurst("invoice:"+userId,10)) return response({success:false,error:"Подожди минуту."},429);
      return response(await createInvoice(userId, body.plan, String(body.recipientPublicId||"")));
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
    console.error("Payment request failed");
    return response({
      success: false,
      error: "Не удалось обработать запрос. Проверь статус оплаты."
    }, 500);
  }
});
