import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { authoredCurriculum } from "./battle-curriculum.ts";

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

async function dbCount(path: string) {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) throw new Error("Server database configuration missing");
  const response = await fetch(url + "/rest/v1/" + path, {
    method: "HEAD",
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      Prefer: "count=exact",
      Range: "0-0",
    },
  });
  if (!response.ok) throw new Error("Не удалось получить количество завершённых батлов.");
  const contentRange = response.headers.get("content-range") || "";
  const total = Number(contentRange.split("/")[1]);
  if (!Number.isSafeInteger(total) || total < 0) throw new Error("Не удалось проверить статистику батлов.");
  return total;
}

async function isOwner(userId: string) {
  const rows = await db("learning_profiles?telegram_id=eq." + encodeURIComponent(userId) + "&select=role&limit=1");
  return rows?.[0]?.role === "owner";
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

function shuffle<T>(values: T[]): T[] {
  const result = values.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const random = new Uint32Array(1);
    crypto.getRandomValues(random);
    const j = random[0] % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function buildBattleQuestions(language: string, level: string) {
  const units = authoredCurriculum.getCourse(language, level);
  if (!Array.isArray(units)) return null;
  const pool: any[] = [];
  for (const unit of units) {
    for (const exercise of unit.exercises || []) {
      if (!["choice", "listening"].includes(exercise.type)) continue;
      if (exercise.type === "listening" && !String(exercise.audioText || "").trim()) continue;
      const answer = String(exercise.answer ?? "").trim();
      const options = Array.isArray(exercise.options)
        ? [...new Set(exercise.options.map((value: unknown) => String(value).trim()).filter(Boolean))]
        : [];
      if (!answer || options.length < 3 || !options.includes(answer)) continue;
      pool.push({
        type: exercise.type,
        prompt: String(exercise.prompt || "").slice(0, 500),
        audioText: exercise.type === "listening" ? String(exercise.audioText || "").slice(0, 300) : null,
        options: shuffle([answer, ...shuffle(options.filter((value: string) => value !== answer)).slice(0, 5)]),
        answer,
        explanation: String(exercise.explanation || "").slice(0, 700),
      });
    }
  }
  if (pool.length < 10) return null;
  return shuffle(pool).slice(0, 10);
}

function normalizeBattleAnswer(value: unknown) {
  return String(value ?? "").normalize("NFKC").trim().toLocaleLowerCase();
}

async function getBattle(id: string) {
  const rows = await db("learning_battles?id=eq." + encodeURIComponent(id) + "&select=*&limit=1");
  return rows?.[0] || null;
}

async function getBattleAnswers(id: string) {
  return await db("learning_battle_answers?battle_id=eq." + encodeURIComponent(id) + "&select=telegram_id,question_index,is_correct,points,answered_at&order=question_index.asc") || [];
}

function battleView(battle: any, answers: any[], userId: string) {
  const own = answers.filter((row: any) => row.telegram_id === userId);
  const opponentId = battle.challenger_id === userId ? battle.opponent_id : battle.challenger_id;
  const other = answers.filter((row: any) => row.telegram_id === opponentId);
  const questions = battle.status === "active" || battle.status === "completed"
    ? (battle.questions || []).map((question: any, index: number) => ({
        index, type: question.type, prompt: question.prompt, audioText: question.audioText,
        options: question.options,
        ...(battle.status === "completed" ? { correctAnswer: question.answer, explanation: question.explanation } : {}),
      }))
    : [];
  return {
    id: battle.id, status: battle.status, language: battle.language, level: battle.level,
    createdAt: battle.created_at, acceptedAt: battle.accepted_at, completedAt: battle.completed_at,
    expiresAt: battle.expires_at, questionCount: (battle.questions || []).length,
    myRewardXp: battle.challenger_id === userId ? Number(battle.challenger_reward_xp || 0) : Number(battle.opponent_reward_xp || 0),
    opponentRewardXp: battle.challenger_id === userId ? Number(battle.opponent_reward_xp || 0) : Number(battle.challenger_reward_xp || 0),
    questions,
    myAnswers: own.map((row: any) => ({ index: row.question_index, correct: row.is_correct, points: row.points })),
    myScore: own.reduce((sum: number, row: any) => sum + Number(row.points || 0), 0),
    myAnsweredCount: own.length,
    opponentAnsweredCount: other.length,
    opponentScore: other.reduce((sum: number, row: any) => sum + Number(row.points || 0), 0),
    winnerId: battle.winner_id || null,
    isDraw: battle.status === "completed" && !battle.winner_id,
    isChallenger: battle.challenger_id === userId,
  };
}

async function listBattles(userId: string) {
  const query = new URLSearchParams({
    select: "id,challenger_id,opponent_id,language,level,status,created_at,expires_at,winner_id,challenger_reward_xp,opponent_reward_xp",
    or: "(challenger_id.eq." + userId + ",opponent_id.eq." + userId + ")",
    order: "created_at.desc", limit: "30",
  });
  const completedQuery = new URLSearchParams({
    select: "id",
    or: "(challenger_id.eq." + userId + ",opponent_id.eq." + userId + ")",
    status: "eq.completed",
  });
  const [rows, completedBattleCount] = await Promise.all([
    db("learning_battles?" + query.toString()),
    dbCount("learning_battles?" + completedQuery.toString()),
  ]);
  const battles = rows || [];
  const otherIds = battles.map((row: any) => row.challenger_id === userId ? row.opponent_id : row.challenger_id);
  const profiles = await getProfiles(otherIds);
  const byId = new Map(profiles.map((profile: any) => [profile.telegram_id, profile]));
  return {
    battles: battles.map((row: any) => ({
      ...row,
      opponent: byId.get(row.challenger_id === userId ? row.opponent_id : row.challenger_id) || null,
    })),
    completedBattleCount,
  };
}

async function ensureProfile(user: any) {
  const telegramId = String(user.id);
  const displayName = [user.first_name, user.last_name].filter(Boolean).join(" ").slice(0, 100) || "Ученик EDU";
  const record: Record<string, unknown> = { telegram_id: telegramId, display_name: displayName };
  const username = safeUsername(user.username);
  record.username = username || null;
  await db("learning_profiles?on_conflict=telegram_id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify(record),
  });
  const photoUrl = typeof user.photo_url === "string" ? user.photo_url.trim() : "";
  if (photoUrl.startsWith("https://") && photoUrl.length <= 2048) {
    await db("learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId) + "&avatar_url=is.null", {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ avatar_url: photoUrl }),
    });
  }
}

async function getProfiles(ids: string[]) {
  const unique = [...new Set(ids)].filter(Boolean);
  if (!unique.length) return [];
  const query = new URLSearchParams({ select: "telegram_id,public_id,username,display_name,xp,current_streak,longest_streak,avatar_url,last_activity_date", telegram_id: "in.(" + unique.join(",") + ")" });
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
    const ownerAccess = await isOwner(userId);
    const battleActions = ["battle_create", "battle_accept", "battle_decline", "battle_cancel", "battle_state", "battle_answer", "battle_list"];
    if (battleActions.includes(action) && !ownerAccess) {
      const subscriptions = await db("premium_subscriptions?telegram_id=eq." + encodeURIComponent(userId) + "&select=expires_at&limit=1");
      const expiresAt = subscriptions?.[0]?.expires_at;
      if (!expiresAt || new Date(expiresAt).getTime() <= Date.now()) {
        return reply({ success: false, error: "Для батлов нужна активная подписка EDU Premium. Выбери тариф и продолжай играть." }, 403);
      }
    }
    if (!["list", "search", "send", "respond", "remove", "profile", "leaderboard", "weekly_leaderboard", ...battleActions].includes(action)) return reply({ success: false, error: "Unknown action" }, 400);
    if (!ownerAccess && !await consumeFriendsQuota(userId, action)) return reply({ success: false, error: "Слишком много действий. Попробуй немного позже." }, 429);
    await ensureProfile(user);

    if (body.action === "list") {
      return reply({ success: true, ...(await listSocial(userId)), myUsername: safeUsername(user.username) || null });
    }

    if (body.action === "search") {
      const rawSearch = String(body.username || "").trim().replace(/^@/, "");
      const isPublicId = /^\d{5,8}$/.test(rawSearch);
      const username = safeUsername(rawSearch);
      if (!isPublicId && username.length < 5) return reply({ success: false, error: "Введи Telegram username или публичный ID из профиля." }, 400);
      const query = new URLSearchParams({
        select: "telegram_id,public_id,username,display_name,avatar_url,xp,current_streak,longest_streak",
        ...(isPublicId ? { public_id: "eq." + Number(rawSearch) } : { username: "ilike." + username }),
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

    if (body.action === "leaderboard") {
      const users = await db("learning_profiles?select=telegram_id,public_id,display_name,username,avatar_url,xp,current_streak&order=xp.desc,created_at.asc&limit=50");
      return reply({
        success: true,
        users: (users || []).map((user: any, index: number) => ({ ...user, rank: index + 1 })),
      });
    }

    if (body.action === "weekly_leaderboard") {
      const result = await db("rpc/get_edu_weekly_leaderboard", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: userId }),
      });
      return reply(result || { success: true, users: [] });
    }

    if (body.action === "profile") {
      const targetId = String(body.targetId || "");
      if (!/^\d{3,22}$/.test(targetId)) return reply({ success: false, error: "Некорректный профиль." }, 400);
      const profiles = await db("learning_profiles?telegram_id=eq." + targetId + "&select=public_id,username,display_name,avatar_url,xp,current_streak,longest_streak,last_activity_date,created_at&limit=1");
      if (!profiles?.length) return reply({ success: false, error: "Профиль не найден." }, 404);
      const [userA, userB] = pairFor(userId, targetId);
      const friendship = await db("learning_friendships?user_a=eq." + userA + "&user_b=eq." + userB + "&select=status&limit=1");
      const isFriend = friendship?.[0]?.status === "accepted";
      const battles = await db("learning_battles?or=(challenger_id.eq." + targetId + ",opponent_id.eq." + targetId + ")&status=eq.completed&select=id,winner_id&limit=100");
      const activitySince = new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10);
      const activityRows = isFriend
        ? await db("learning_activity_days?telegram_id=eq." + targetId + "&activity_date=gte." + activitySince + "&select=activity_date,lessons_completed,xp_earned,minutes_studied&order=activity_date.desc&limit=8") || []
        : [];
      const recentActivity = isFriend ? {
        activeDays: activityRows.length,
        lessons: activityRows.reduce((sum: number, row: any) => sum + Number(row.lessons_completed || 0), 0),
        xp: activityRows.reduce((sum: number, row: any) => sum + Number(row.xp_earned || 0), 0),
        minutes: activityRows.reduce((sum: number, row: any) => sum + Number(row.minutes_studied || 0), 0),
      } : null;
      return reply({
        success: true,
        profile: profiles[0],
        isFriend,
        recentActivity,
        battlesPlayed: battles?.length || 0,
        battlesWon: (battles || []).filter((battle: any) => battle.winner_id === targetId).length,
      });
    }

    if (body.action === "remove") {
      const targetId = String(body.targetId || "");
      if (!/^\d{3,22}$/.test(targetId) || targetId === userId) return reply({ success: false, error: "Некорректный пользователь." }, 400);
      const [userA, userB] = pairFor(userId, targetId);
      const removed = await db("learning_friendships?user_a=eq." + userA + "&user_b=eq." + userB + "&status=eq.accepted", {
        method: "DELETE", headers: { Prefer: "return=representation" },
      });
      if (!removed?.length) return reply({ success: false, error: "Дружба уже удалена или не найдена." }, 404);
      return reply({ success: true, message: "Пользователь удалён из друзей." });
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
        if (row.status === "accepted") return reply({ success: true, message: "Этот человек уже у тебя в друзьях." });
        if (row.status === "pending" && row.requested_by === userId) return reply({ success: true, message: "Заявка уже отправлена." });
        if (row.status === "pending" && row.requested_by !== userId) {
          await db("learning_friendships?id=eq." + row.id, {
            method: "PATCH", headers: { Prefer: "return=minimal" },
            body: JSON.stringify({ status: "accepted", updated_at: new Date().toISOString() }),
          });
          return reply({ success: true, message: "Заявка принята. Друг добавлен." });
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
      return reply({ success: true, message: decision === "accepted" ? "Друг добавлен." : "Заявка отклонена." });
    }

    if (body.action === "battle_create") {
      const targetId = String(body.targetId || "");
      const language = String(body.language || "").toLowerCase();
      const level = String(body.level || "").toUpperCase();
      if (!/^\d{3,22}$/.test(targetId) || targetId === userId) return reply({ success: false, error: "Некорректный друг." }, 400);
      if (!["en", "de", "es", "fr", "zh"].includes(language)) return reply({ success: false, error: "Неизвестный язык." }, 400);
      const normalizedLevel = language === "zh" ? level.replace(/^HSK([1-6])$/, "HSK $1") : level;
      const questions = buildBattleQuestions(language, normalizedLevel);
      if (!questions) return reply({ success: false, error: "Для этого уровня пока недостаточно заданий для честного батла." }, 400);
      const [userA, userB] = pairFor(userId, targetId);
      const friendship = await db("learning_friendships?user_a=eq." + userA + "&user_b=eq." + userB + "&status=eq.accepted&select=id&limit=1");
      if (!friendship?.length) return reply({ success: false, error: "Батл можно начать только с подтверждённым другом." }, 403);
      const created = await db("learning_battles", {
        method: "POST", headers: { Prefer: "return=representation" },
        body: JSON.stringify({ challenger_id: userId, opponent_id: targetId, language, level: normalizedLevel, status: "pending", questions }),
      });
      return reply({ success: true, battle: created?.[0] ? battleView(created[0], [], userId) : null, message: "Вызов отправлен." });
    }

    if (body.action === "battle_accept" || body.action === "battle_decline") {
      const battleId = String(body.battleId || "");
      if (!/^[0-9a-f-]{36}$/i.test(battleId)) return reply({ success: false, error: "Некорректный батл." }, 400);
      const status = body.action === "battle_accept" ? "active" : "declined";
      const changed = await db("learning_battles?id=eq." + battleId + "&opponent_id=eq." + userId + "&status=eq.pending&expires_at=gt." + encodeURIComponent(new Date().toISOString()), {
        method: "PATCH", headers: { Prefer: "return=representation" },
        body: JSON.stringify({ status, accepted_at: status === "active" ? new Date().toISOString() : null, updated_at: new Date().toISOString() }),
      });
      if (!changed?.length) return reply({ success: false, error: "Вызов уже обработан или истёк." }, 409);
      const battle = changed[0];
      return reply({ success: true, battle: battleView(battle, [], userId), message: status === "active" ? "Батл начался!" : "Вызов отклонён." });
    }

    if (body.action === "battle_cancel") {
      const battleId = String(body.battleId || "");
      if (!/^[0-9a-f-]{36}$/i.test(battleId)) return reply({ success: false, error: "Некорректный батл." }, 400);
      // Either participant may cancel a pending invitation or an active battle.
      // Cancellation never finalizes rewards and is unavailable after completion.
      const changed = await db("learning_battles?id=eq." + battleId
        + "&or=(challenger_id.eq." + userId + ",opponent_id.eq." + userId + ")"
        + "&status=in.(pending,active)", {
        method: "PATCH", headers: { Prefer: "return=representation" },
        body: JSON.stringify({ status: "cancelled", updated_at: new Date().toISOString() }),
      });
      if (!changed?.length) return reply({ success: false, error: "Батл уже завершён или у тебя нет доступа к его отмене." }, 409);
      return reply({ success: true, message: "Батл отменён. Награды за него не начисляются." });
    }

    if (body.action === "battle_list") {
      return reply({ success: true, ...(await listBattles(userId)) });
    }

    if (body.action === "battle_state") {
      const battleId = String(body.battleId || "");
      if (!/^[0-9a-f-]{36}$/i.test(battleId)) return reply({ success: false, error: "Некорректный батл." }, 400);
      const battle = await getBattle(battleId);
      if (!battle || (battle.challenger_id !== userId && battle.opponent_id !== userId)) return reply({ success: false, error: "Батл не найден." }, 404);
      if (new Date(battle.expires_at).getTime() < Date.now() && ["pending", "active"].includes(battle.status)) {
        await db("learning_battles?id=eq." + battleId + "&status=in.(pending,active)", {
          method: "PATCH", headers: { Prefer: "return=minimal" },
          body: JSON.stringify({ status: "expired", updated_at: new Date().toISOString() }),
        });
        battle.status = "expired";
      }
      return reply({ success: true, battle: battleView(battle, await getBattleAnswers(battleId), userId) });
    }

    if (body.action === "battle_answer") {
      const battleId = String(body.battleId || "");
      const questionIndex = Number(body.questionIndex);
      const answer = String(body.answer ?? "").trim();
      if (!/^[0-9a-f-]{36}$/i.test(battleId) || !Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= 10 || !answer || answer.length > 500) {
        return reply({ success: false, error: "Некорректный ответ." }, 400);
      }
      let battle = await getBattle(battleId);
      if (!battle || (battle.challenger_id !== userId && battle.opponent_id !== userId)) return reply({ success: false, error: "Батл не найден." }, 404);
      if (battle.status !== "active" || new Date(battle.expires_at).getTime() < Date.now()) return reply({ success: false, error: "Этот батл больше не принимает ответы." }, 409);
      const question = battle.questions?.[questionIndex];
      if (!question) return reply({ success: false, error: "Задание не найдено." }, 404);
      const previous = await db("learning_battle_answers?battle_id=eq." + battleId + "&telegram_id=eq." + userId + "&question_index=eq." + questionIndex + "&select=id&limit=1");
      if (previous?.length) return reply({ success: false, error: "На этот вопрос уже отвечали." }, 409);
      const correct = normalizeBattleAnswer(answer) === normalizeBattleAnswer(question.answer);
      await db("learning_battle_answers", {
        method: "POST", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ battle_id: battleId, telegram_id: userId, question_index: questionIndex, answer, is_correct: correct, points: correct ? 100 : 0 }),
      });
      const finalized = await db("rpc/finalize_edu_battle", {
        method: "POST",
        body: JSON.stringify({ p_battle_id: battleId }),
      });
      const notReady = finalized?.error === "Both players must answer all 10 questions";
      if (!finalized?.success && !notReady) return reply({ success: false, error: finalized?.error || "Не удалось завершить батл." }, 409);
      battle = await getBattle(battleId) || battle;
      const answers = await getBattleAnswers(battleId);
      const completed = Boolean(finalized?.completed);
      return reply({ success: true, correct, points: correct ? 100 : 0, battle: battleView(battle, answers, userId), completed });
    }

    return reply({ success: false, error: "Unknown action" }, 400);
  } catch (error) {
    console.error("friends:", error);
    return reply({ success: false, error: error instanceof Error ? error.message : "Server error" }, 500);
  }
});
