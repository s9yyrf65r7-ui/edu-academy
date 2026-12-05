import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const ANSWER_KEY = [[[{"type":"choice","answer":"My","accept":null},{"type":"choice","answer":"are","accept":null}],[{"type":"fill","answer":"am","accept":null},{"type":"translate","answer":"My name is Alex.","accept":["My name is Alex.","I'm Alex."]}],[{"type":"word_order","answer":"Where are you from?","accept":null},{"type":"choice","answer":"She is a teacher.","accept":null}]],[[{"type":"choice","answer":"Spanish","accept":null},{"type":"fill","answer":"are","accept":null}],[{"type":"choice","answer":"Is","accept":null},{"type":"translate","answer":"We are from Japan.","accept":["We are from Japan.","We're from Japan."]}],[{"type":"word_order","answer":"She is from Canada.","accept":null},{"type":"choice","answer":"Are they from Italy?","accept":null}]],[[{"type":"choice","answer":"has","accept":null},{"type":"fill","answer":"brother","accept":null}],[{"type":"choice","answer":"Anna's","accept":null},{"type":"translate","answer":"I haven't got a sister.","accept":["I haven't got a sister.","I do not have a sister.","I don't have a sister."]}],[{"type":"word_order","answer":"He has got a big family.","accept":null},{"type":"choice","answer":"Have","accept":null}]],[[{"type":"choice","answer":"is","accept":null},{"type":"fill","answer":"are","accept":null}],[{"type":"choice","answer":"on","accept":null},{"type":"translate","answer":"There are two chairs in the kitchen.","accept":["There are two chairs in the kitchen.","There are two chairs in the kitchen."]}],[{"type":"word_order","answer":"My bedroom is next to the kitchen.","accept":null},{"type":"choice","answer":"There are two desks.","accept":null}]],[[{"type":"choice","answer":"wakes","accept":null},{"type":"fill","answer":"have","accept":null}],[{"type":"choice","answer":"Does","accept":null},{"type":"translate","answer":"I usually go to work by bus.","accept":["I usually go to work by bus.","I usually travel to work by bus."]}],[{"type":"word_order","answer":"What time do you get up?","accept":null},{"type":"choice","answer":"He doesn't like tea.","accept":null}]],[[{"type":"choice","answer":"many","accept":null},{"type":"choice","answer":"any","accept":null}],[{"type":"fill","answer":"like","accept":null},{"type":"translate","answer":"Can I have the menu, please?","accept":["Can I have the menu, please?","Could I have the menu, please?"]}],[{"type":"word_order","answer":"I'd like a salad.","accept":null},{"type":"choice","answer":"rice","accept":null}]],[[{"type":"choice","answer":"Can","accept":null},{"type":"fill","answer":"straight","accept":null}],[{"type":"choice","answer":"opposite","accept":null},{"type":"translate","answer":"Turn left at the traffic lights.","accept":["Turn left at the traffic lights.","Turn left at the traffic light."]}],[{"type":"word_order","answer":"Where is the nearest bus stop?","accept":null},{"type":"choice","answer":"Turn right.","accept":null}]],[[{"type":"choice","answer":"swim","accept":null},{"type":"fill","answer":"can","accept":null}],[{"type":"choice","answer":"an","accept":null},{"type":"translate","answer":"I can't drive a car.","accept":["I can't drive a car.","I cannot drive a car."]}],[{"type":"word_order","answer":"Can you speak English?","accept":null},{"type":"choice","answer":"She can sing.","accept":null}]],[[{"type":"choice","answer":"reading","accept":null},{"type":"fill","answer":"playing","accept":null}],[{"type":"choice","answer":"Would","accept":null},{"type":"translate","answer":"I like cycling.","accept":["I like cycling.","I like riding a bike."]}],[{"type":"word_order","answer":"They love listening to music.","accept":null},{"type":"choice","answer":"Would you like to come with us?","accept":null}]],[[{"type":"choice","answer":"is raining","accept":null},{"type":"fill","answer":"wearing","accept":null}],[{"type":"choice","answer":"wear","accept":null},{"type":"translate","answer":"They are playing in the park now.","accept":["They are playing in the park now.","They're playing in the park now."]}],[{"type":"word_order","answer":"What are you doing now?","accept":null},{"type":"choice","answer":"I go to work every day.","accept":null}]],[[{"type":"choice","answer":"a","accept":null},{"type":"fill","answer":"should","accept":null}],[{"type":"choice","answer":"mustn't","accept":null},{"type":"translate","answer":"You should rest.","accept":["You should rest.","You ought to rest."]}],[{"type":"word_order","answer":"She has got a stomach ache.","accept":null},{"type":"choice","answer":"You should see a doctor.","accept":null}]],[[{"type":"choice","answer":"went","accept":null},{"type":"fill","answer":"was","accept":null}],[{"type":"choice","answer":"Did","accept":null},{"type":"translate","answer":"I bought a new book yesterday.","accept":["I bought a new book yesterday.","Yesterday I bought a new book."]}],[{"type":"word_order","answer":"Where were you yesterday?","accept":null},{"type":"choice","answer":"I didn't go there.","accept":null}]],[[{"type":"choice","answer":"are","accept":null},{"type":"fill","answer":"study","accept":null}],[{"type":"choice","answer":"Is","accept":null},{"type":"translate","answer":"We are going to study together.","accept":["We are going to study together.","We're going to study together."]}],[{"type":"word_order","answer":"I'm going to call my mum tomorrow.","accept":null},{"type":"choice","answer":"She doesn't work on Mondays.","accept":null}]]];
const STAGES = ["learn", "practice", "challenge"];

function reply(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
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
  const receivedHash = params.get("hash");
  const authDate = Number(params.get("auth_date"));
  if (!receivedHash || !authDate || Date.now() / 1000 - authDate > 3600 ||
      authDate > Date.now() / 1000 + 60) return null;
  params.delete("hash");
  const checkString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");
  const encoder = new TextEncoder();
  const webAppKey = await crypto.subtle.importKey(
    "raw", encoder.encode("WebAppData"),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const secret = await crypto.subtle.sign("HMAC", webAppKey, encoder.encode(botToken));
  const signKey = await crypto.subtle.importKey(
    "raw", secret, { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", signKey, encoder.encode(checkString));
  const calculated = [...new Uint8Array(signature)]
    .map(b => b.toString(16).padStart(2, "0")).join("");
  if (!constantTimeEqual(calculated, receivedHash)) return null;
  try {
    const user = JSON.parse(params.get("user") || "{}");
    return user.id ? user : null;
  } catch {
    return null;
  }
}

function normalize(value: unknown) {
  const text = Array.isArray(value) ? value.join(" ") : String(value ?? "");
  return text.toLowerCase().trim().replace(/[.!?]+$/g, "").replace(/\s+/g, " ");
}

function validateTimezone(value: unknown) {
  const zone = typeof value === "string" ? value : "Europe/Moscow";
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: zone }).format(new Date());
    return zone;
  } catch {
    return "Europe/Moscow";
  }
}

async function db(path: string, options: RequestInit = {}) {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) throw new Error("Server database configuration missing");
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const body = await response.text();
  if (!response.ok) {
    console.error("Learning database error:", response.status, body);
    throw new Error("Learning database request failed");
  }
  return body ? JSON.parse(body) : null;
}

async function ensureProfile(user: any, timezone: string) {
  await db("learning_profiles?on_conflict=telegram_id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      telegram_id: String(user.id),
      display_name: [user.first_name, user.last_name].filter(Boolean).join(" ").slice(0, 100),
      timezone,
    }),
  });
}

async function getAppState(telegramId: string) {
  const id = encodeURIComponent(telegramId);
  const rows = await db(`user_app_state?telegram_id=eq.${id}&select=state,updated_at&limit=1`);
  return { success: true, state: rows?.[0]?.state || {}, updated_at: rows?.[0]?.updated_at || null };
}

async function saveAppState(telegramId: string, incoming: unknown) {
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) {
    throw new Error("Invalid app state");
  }
  const entries = Object.entries(incoming as Record<string, unknown>)
    .filter(([key]) => /^edu_[a-zA-Z0-9_]{1,90}$/.test(key));
  const safe: Record<string, unknown> = {};
  let bytes = 0;
  for (const [key, value] of entries) {
    const encoded = JSON.stringify(value);
    if (encoded === undefined || encoded.length > 16000) continue;
    bytes += key.length + encoded.length;
    if (bytes > 64000) throw new Error("App state is too large");
    safe[key] = value;
  }

  const id = encodeURIComponent(telegramId);
  const current = await db(`user_app_state?telegram_id=eq.${id}&select=state&limit=1`);
  const merged = { ...(current?.[0]?.state || {}), ...safe };
  await db("user_app_state?on_conflict=telegram_id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=representation" },
    body: JSON.stringify({
      telegram_id: telegramId,
      state: merged,
      updated_at: new Date().toISOString(),
    }),
  });
  return { success: true, state: merged };
}

async function getState(telegramId: string) {
  const id = encodeURIComponent(telegramId);
  const [profiles, progress, activity, attempts] = await Promise.all([
    db(`learning_profiles?telegram_id=eq.${id}&select=telegram_id,display_name,xp,current_streak,longest_streak,last_activity_date,timezone&limit=1`),
    db(`learning_course_progress?telegram_id=eq.${id}&select=course_key,language_code,level_code,current_unit,completed_lessons,status,last_studied_at,completed_at`),
    db(`learning_activity_days?telegram_id=eq.${id}&select=activity_date,lessons_completed,xp_earned,minutes_studied&order=activity_date.desc&limit=30`),
    db(`learning_lesson_attempts?telegram_id=eq.${id}&course_key=eq.en:A1&completed=eq.true&select=lesson_key,attempt_number,score,completed,completed_at&order=attempt_number.desc&limit=200`),
  ]);
  return { success: true, profile: profiles?.[0] || null, courses: progress || [], activity: activity || [], attempts: attempts || [] };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ success: false, error: "POST required" }, 405);

  try {
    const body = await req.json();
    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    if (!botToken) return reply({ success: false, error: "Telegram bot is not configured" }, 503);

    const user = await verifyTelegram(body?.initData || "", botToken);
    if (!user?.id) return reply({ success: false, error: "Telegram session is invalid or expired" }, 401);

    const telegramId = String(user.id);
    const timezone = validateTimezone(body?.timezone);
    await ensureProfile(user, timezone);

    if (body.action === "state") return reply(await getState(telegramId));
    if (body.action === "app_state_get") return reply(await getAppState(telegramId));
    if (body.action === "app_state_save") return reply(await saveAppState(telegramId, body.state));

    if (body.action !== "complete_stage") {
      return reply({ success: false, error: "Unknown action" }, 400);
    }

    const unitIndex = Number(body.unitIndex);
    const stageId = String(body.stageId || "");
    if (body.courseKey !== "en:A1" || !Number.isInteger(unitIndex) ||
        unitIndex < 0 || unitIndex >= ANSWER_KEY.length || !STAGES.includes(stageId)) {
      return reply({ success: false, error: "Unknown course stage" }, 400);
    }

    const stageIndex = STAGES.indexOf(stageId);
    const expected = ANSWER_KEY[unitIndex][stageIndex];
    if (!Array.isArray(body.answers) || body.answers.length !== expected.length) {
      return reply({ success: false, error: "Incomplete lesson answers" }, 400);
    }

    const results = expected.map((exercise: any, index: number) => {
      const response = body.answers[index];
      const accepted = exercise.accept?.length ? exercise.accept : [exercise.answer];
      const correct = accepted.some((answer: string) => normalize(answer) === normalize(response));
      return { index, response, correct };
    });
    const correctCount = results.filter((item: any) => item.correct).length;
    const score = Math.round(correctCount / expected.length * 100);
    const passed = score >= 70;
    const xp = passed ? 10 : 0;

    const rpc = await db("rpc/record_learning_stage", {
      method: "POST",
      body: JSON.stringify({
        p_telegram_id: telegramId,
        p_course_key: "en:A1",
        p_unit_index: unitIndex,
        p_stage_id: stageId,
        p_score: score,
        p_answers: results,
        p_xp: xp,
        p_timezone: timezone,
      }),
    });
    return reply(rpc);
  } catch (error) {
    console.error("learning-sync:", error);
    return reply({ success: false, error: error instanceof Error ? error.message : "Server error" }, 500);
  }
});
