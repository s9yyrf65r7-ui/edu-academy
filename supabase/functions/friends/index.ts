import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function reply(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifyTelegram(initData: string, botToken: string) {
  if (!initData || !botToken) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  const authDate = Number(params.get("auth_date"));
  if (!hash || !authDate || Date.now() / 1000 - authDate > 3600 || authDate > Date.now() / 1000 + 60) return null;
  params.delete("hash");
  const check = [...params.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => k + "=" + v).join("\n");
  const encoder = new TextEncoder();
  const webKey = await crypto.subtle.importKey("raw", encoder.encode("WebAppData"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const secret = await crypto.subtle.sign("HMAC", webKey, encoder.encode(botToken));
  const signKey = await crypto.subtle.importKey("raw", secret, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", signKey, encoder.encode(check));
  const calculated = [...new Uint8Array(signature)].map(b => b.toString(16).padStart(2, "0")).join("");
  if (!constantTimeEqual(calculated, hash)) return null;
  try { const user = JSON.parse(params.get("user") || "{}"); return user.id ? user : null; } catch { return null; }
}

async function db(path: string, options: RequestInit = {}) {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) throw new Error("Server database configuration missing");
  const response = await fetch(url + "/rest/v1/" + path, {
    ...options,
    headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json", ...(options.headers || {}) },
  });
  const body = await response.text();
  if (!response.ok) {
    console.error("Friends database error:", response.status, body);
    throw new Error("Не удалось выполнить запрос к базе друзей.");
  }
  return body ? JSON.parse(body) : null;
}

async function consumeFriendsQuota(userId: string, action: string) {
  const result = await db("rpc/consume_friends_quota", {
    method: "POST",
    body: JSON.stringify({ p_telegram_id: userId, p_action: action }),
  });
  return result === true;
}

function safeUsername(value: unknown) {
  const username = String(value || "").replace(/^@/, "").trim().toLowerCase();
  return /^[a-z0-9_]{5,32}$/.test(username) ? username : "";
}
function pairFor(a: string, b: string) { return a < b ? [a, b] : [b, a]; }

async function ensureProfile(user: any) {
  const displayName = [user.first_name, user.last_name].filter(Boolean).join(" ").slice(0, 100) || "Ученик EDU";
  const record: Record<string, unknown> = { telegram_id: String(user.id), display_name: displayName };
  const username = safeUsername(user.username);
  record.username = username || null;
  await db("learning_profiles?on_conflict=telegram_id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify(record),
  });
}

async function getProfiles(ids: string[]) {
  const unique = [...new Set(ids)].filter(Boolean);
  if (!unique.length) return [];
  const query = new URLSearchParams({ select: "telegram_id,username,display_name,xp,current_streak", telegram_id: "in.(" + unique.join(",") + ")" });
  return await db("learning_profiles?" + query.toString()) || [];
}

async function listSocial(userId: string) {
  const query = new URLSearchParams({
    select: "id,user_a,user_b,requested_by,status,created_at",
    or: "(user_a.eq." + userId + ",user_b.eq." + userId + ")",
    order: "updated_at.desc",
    limit: "100",
  });
  const rows = await db("learning_friendships?" + query.toString()) || [];
  const profiles = await getProfiles(rows.map((row: any) => row.user_a === userId ? row.user_b : row.user_a));
  const byId = new Map(profiles.map((profile: any) => [profile.telegram_id, profile]));
  const decorate = (row: any) => ({
    id: row.id,
    status: row.status,
    created_at: row.created_at,
    user: byId.get(row.user_a === userId ? row.user_b : row.user_a) || null,
  });
  return {
    friends: rows.filter((row: any) => row.status === "accepted").map(decorate),
    incoming: rows.filter((row: any) => row.status === "pending" && row.requested_by !== userId).map(decorate),
    outgoing: rows.filter((row: any) => row.status === "pending" && row.requested_by === userId).map(decorate),
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ success: false, error: "POST required" }, 405);
  try {
    const contentLength = Number(req.headers.get("content-length") || 0);
    if (contentLength > 12000) return reply({ success: false, error: "Запрос слишком большой." }, 413);
    const rawBody = await req.text();
    if (rawBody.length > 12000) return reply({ success: false, error: "Запрос слишком большой." }, 413);
    const body = JSON.parse(rawBody);
    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    if (!botToken) return reply({ success: false, error: "Telegram bot is not configured" }, 503);
    const user = await verifyTelegram(body?.initData || "", botToken);
    if (!user?.id) return reply({ success: false, error: "Открой EDU Academy через Telegram и повтори." }, 401);
    const userId = String(user.id);
    const action = String(body.action || "");
    if (!["list", "search", "send", "respond"].includes(action)) return reply({ success: false, error: "Unknown action" }, 400);
    if (!await consumeFriendsQuota(userId, action)) return reply({ success: false, error: "Слишком много действий. Попробуй немного позже." }, 429);
    await ensureProfile(user);

    if (body.action === "list") {
      return reply({ success: true, ...(await listSocial(userId)), myUsername: safeUsername(user.username) || null });
    }

    if (body.action === "search") {
      const username = safeUsername(body.username);
      if (username.length < 5) return reply({ success: false, error: "Введи полный Telegram username (не менее 5 символов)." }, 400);
      const query = new URLSearchParams({
        select: "telegram_id,username,display_name",
        username: "ilike." + username,
        telegram_id: "neq." + userId,
        limit: "10",
      });
      const profiles = await db("learning_profiles?" + query.toString()) || [];
      const current = await listSocial(userId);
      const relationById = new Map<string, string>();
      current.friends.forEach((x: any) => { if (x.user?.telegram_id) relationById.set(x.user.telegram_id, "friend"); });
      current.incoming.forEach((x: any) => { if (x.user?.telegram_id) relationById.set(x.user.telegram_id, "incoming"); });
      current.outgoing.forEach((x: any) => { if (x.user?.telegram_id) relationById.set(x.user.telegram_id, "outgoing"); });
      return reply({ success: true, users: profiles.map((profile: any) => ({ ...profile, relation: relationById.get(profile.telegram_id) || "none" })) });
    }

    if (body.action === "send") {
      const targetId = String(body.targetId || "");
      if (!/^\d{3,22}$/.test(targetId) || targetId === userId) return reply({ success: false, error: "Некорректный пользователь." }, 400);
      const target = await db("learning_profiles?telegram_id=eq." + targetId + "&select=telegram_id&limit=1");
      if (!target?.length) return reply({ success: false, error: "Пользователь ещё не зарегистрирован в EDU Academy." }, 404);
      const [userA, userB] = pairFor(userId, targetId);
      const existing = await db("learning_friendships?user_a=eq." + userA + "&user_b=eq." + userB + "&select=id,requested_by,status&limit=1");
      if (existing?.length) {
        const row = existing[0];
        if (row.status === "accepted") return reply({ success: true, message: "Вы уже друзья." });
        if (row.status === "pending" && row.requested_by === userId) return reply({ success: true, message: "Заявка уже отправлена." });
        if (row.status === "pending" && row.requested_by !== userId) {
          await db("learning_friendships?id=eq." + row.id, {
            method: "PATCH", headers: { Prefer: "return=minimal" },
            body: JSON.stringify({ status: "accepted", updated_at: new Date().toISOString() }),
          });
          return reply({ success: true, message: "Заявка принята. Теперь вы друзья." });
        }
        await db("learning_friendships?id=eq." + row.id, {
          method: "PATCH", headers: { Prefer: "return=minimal" },
          body: JSON.stringify({ requested_by: userId, status: "pending", updated_at: new Date().toISOString() }),
        });
      } else {
        await db("learning_friendships", {
          method: "POST", headers: { Prefer: "return=minimal" },
          body: JSON.stringify({ user_a: userA, user_b: userB, requested_by: userId, status: "pending" }),
        });
      }
      return reply({ success: true, message: "Заявка отправлена." });
    }

    if (body.action === "respond") {
      const requestId = String(body.requestId || "");
      const decision = body.decision === "accept" ? "accepted" : body.decision === "decline" ? "declined" : "";
      if (!/^[0-9a-f-]{36}$/i.test(requestId) || !decision) return reply({ success: false, error: "Некорректная заявка." }, 400);
      const filter = "id=eq." + requestId + "&status=eq.pending&requested_by=neq." + userId + "&or=(user_a.eq." + userId + ",user_b.eq." + userId + ")";
      const changed = await db("learning_friendships?" + filter, {
        method: "PATCH", headers: { Prefer: "return=representation" },
        body: JSON.stringify({ status: decision, updated_at: new Date().toISOString() }),
      });
      if (!changed?.length) return reply({ success: false, error: "Заявка уже обработана или недоступна." }, 409);
      return reply({ success: true, message: decision === "accepted" ? "Теперь вы друзья." : "Заявка отклонена." });
    }

    return reply({ success: false, error: "Unknown action" }, 400);
  } catch (error) {
    console.error("friends:", error);
    return reply({ success: false, error: error instanceof Error ? error.message : "Server error" }, 500);
  }
});
