import { auditStatus, allowBurst, readObject } from "../_shared/guard.ts";
const BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type"
};

function reply(data: unknown, status = 200) {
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
  const now = Date.now() / 1000;
  if (!hash || !authDate || now - authDate > 3600 || authDate > now + 60) return null;
  params.delete("hash");
  const checkString = [...params.entries()].sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`).join("\n");
  const encoder = new TextEncoder();
  const webAppKey = await crypto.subtle.importKey("raw", encoder.encode("WebAppData"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const secret = await crypto.subtle.sign("HMAC", webAppKey, encoder.encode(BOT_TOKEN));
  const signKey = await crypto.subtle.importKey("raw", secret, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", signKey, encoder.encode(checkString));
  const calculated = [...new Uint8Array(signature)].map(b => b.toString(16).padStart(2, "0")).join("");
  if (!constantTimeEqual(calculated, hash)) return null;
  try {
    const user = JSON.parse(params.get("user") || "{}");
    return user.id ? String(user.id) : null;
  } catch { return null; }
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
  const body = await result.text();
  if (!result.ok) throw new Error("Broadcast database error");
  return body ? JSON.parse(body) : null;
}

async function telegramSend(chatId: string, message: string) {
  const result = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: message, disable_web_page_preview: true })
  });
  const data = await result.json();
  if (!data.ok) {
    const error = new Error(data.description || "Telegram API error") as Error & { status?: number; retryAfter?: number };
    error.status = result.status;
    error.retryAfter = Number(data.parameters?.retry_after || 0);
    throw error;
  }
}

async function requireAdmin(initData: string) {
  const telegramId = await verifyInitData(initData);
  if (!telegramId) return {status:401} as const;
  if (!allowBurst("staff:"+telegramId,90)) return {status:429} as const;
  const profiles = await db(`learning_profiles?telegram_id=eq.${encodeURIComponent(telegramId)}&select=role&limit=1`);
  if (!["owner", "admin"].includes(String(profiles?.[0]?.role || ""))) {
    return {status:403} as const;
  }
  return {status:200,telegramId} as const;
}

async function startBroadcast(adminId: string, rawMessage: unknown) {
  const message = String(rawMessage || "").trim();
  if (!message || message.length > 4000) throw new Error("Сообщение должно содержать от 1 до 4000 символов.");
  const all: string[] = [];
  for (let offset = 0; offset < 100000; offset += 1000) {
    const page = await db(`learning_profiles?select=telegram_id&telegram_id=not.is.null&order=telegram_id.asc&limit=1000&offset=${offset}`);
    if (!Array.isArray(page) || !page.length) break;
    for (const row of page) {
      const id = String(row.telegram_id || "");
      if (/^\d{1,20}$/.test(id)) all.push(id);
    }
    if (page.length < 1000) break;
  }
  const recipients = [...new Set(all)];
  if (!recipients.length) throw new Error("В базе пока нет пользователей для рассылки.");
  const created = await db("edu_broadcasts", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({
      created_by: adminId, message, total_recipients: recipients.length,
      status: "queued"
    })
  });
  const broadcast = created?.[0];
  if (!broadcast?.id) throw new Error("Не удалось создать рассылку.");
  for (let offset = 0; offset < recipients.length; offset += 500) {
    const rows = recipients.slice(offset, offset + 500).map(telegram_id => ({
      broadcast_id: broadcast.id, telegram_id, status: "pending"
    }));
    await db("edu_broadcast_recipients", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify(rows)
    });
  }
  return {
    success: true, broadcast_id: broadcast.id, total: recipients.length,
    message: "Рассылка подготовлена. Получатели зафиксированы на момент запуска."
  };
}

async function processBroadcast(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Некорректный ID рассылки.");
  const rows = await db(`edu_broadcasts?id=eq.${id}&select=id,message,status,total_recipients&limit=1`);
  const broadcast = rows?.[0];
  if (!broadcast) throw new Error("Рассылка не найдена.");
  if (["completed", "completed_with_errors"].includes(broadcast.status)) {
    return await getBroadcastStatus(id);
  }

  const staleBefore = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  await db(`edu_broadcast_recipients?broadcast_id=eq.${id}&status=eq.sending&updated_at=lt.${encodeURIComponent(staleBefore)}`, {
    method: "PATCH", headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ status: "pending", updated_at: new Date().toISOString() })
  });
  const pending = await db(`edu_broadcast_recipients?broadcast_id=eq.${id}&status=eq.pending&select=id,telegram_id&order=id.asc&limit=20`);
  let processed = 0;
  for (const recipient of pending || []) {
    const claimed = await db(`edu_broadcast_recipients?id=eq.${recipient.id}&status=eq.pending&select=id,telegram_id`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({ status: "sending", updated_at: new Date().toISOString() })
    });
    if (!claimed?.length) continue;
    try {
      await telegramSend(String(recipient.telegram_id), String(broadcast.message));
      await db(`edu_broadcast_recipients?id=eq.${recipient.id}`, {
        method: "PATCH", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ status: "sent", error: null, updated_at: new Date().toISOString() })
      });
    } catch (error) {
      const err = error as Error & { status?: number; retryAfter?: number };
      const blocked = err.status === 403 || /blocked|deactivated|chat not found/i.test(err.message);
      await db(`edu_broadcast_recipients?id=eq.${recipient.id}`, {
        method: "PATCH", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          status: blocked ? "blocked" : "failed",
          error: blocked ? "blocked" : "delivery_failed",
          updated_at: new Date().toISOString()
        })
      });
    }
    processed++;
    await new Promise(resolve => setTimeout(resolve, 55));
  }

  return { ...(await getBroadcastStatus(id)), processed };
}

async function getBroadcastStatus(id: string) {
  const [broadcastRows, countsRows] = await Promise.all([
    db(`edu_broadcasts?id=eq.${id}&select=id,status,total_recipients,created_at&limit=1`),
    db("rpc/get_edu_broadcast_counts", {
      method: "POST",
      body: JSON.stringify({ p_broadcast_id: id })
    })
  ]);
  const broadcast = broadcastRows?.[0];
  if (!broadcast) throw new Error("Рассылка не найдена.");
  const counts = {
    pending: Number(countsRows?.pending || 0),
    sending: Number(countsRows?.sending || 0),
    sent: Number(countsRows?.sent || 0),
    failed: Number(countsRows?.failed || 0),
    blocked: Number(countsRows?.blocked || 0)
  };
  const finished = counts.pending === 0 && counts.sending === 0;
  const status = finished ? (counts.failed + counts.blocked ? "completed_with_errors" : "completed") : "sending";
  await db(`edu_broadcasts?id=eq.${id}`, {
    method: "PATCH", headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      status,
      sent_count: counts.sent,
      failed_count: counts.failed,
      blocked_count: counts.blocked,
      updated_at: new Date().toISOString()
    })
  });
  return { success: true, broadcast_id: id, status, total: Number(broadcast.total_recipients), ...counts };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return reply({ success: false, error: "Method not allowed" }, 405);
  try {
    if (!BOT_TOKEN || !SUPABASE_URL || !SERVICE_KEY) throw new Error("Сервер рассылки не настроен.");
    const input = await readObject(req,32768);
    if (input.status !== 200) return reply({success:false,error:"Некорректный запрос."},input.status);
    const body = input.body;
    const staff = await requireAdmin(String(body.initData || ""));
    if (staff.status !== 200) return reply({success:false,error:staff.status===429?"Подожди минуту.":"Нет доступа."},staff.status);
    const adminId = staff.telegramId;
    if (body.action === "start" && !allowBurst("start:"+adminId,3)) return reply({success:false,error:"Подожди минуту."},429);
    if (body.action === "start") return reply(await startBroadcast(adminId, body.message));
    if (body.action === "process") return reply(await processBroadcast(String(body.broadcastId || "")));
    if (body.action === "status") return reply(await getBroadcastStatus(String(body.broadcastId || "")));
    return reply({ success: false, error: "Неизвестное действие." }, 400);
  } catch (error) {
    return reply({ success: false, error: "Ошибка рассылки. Проверь статус перед повтором." }, 500);
  }
});
