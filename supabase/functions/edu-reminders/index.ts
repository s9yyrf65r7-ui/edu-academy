import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
const BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN") || "";

const headers = { "Content-Type": "application/json" };

function reply(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers });
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function getCronSecret() {
  const response = await fetch(SUPABASE_URL + "/rest/v1/rpc/get_edu_reminder_cron_secret", {
    method: "POST",
    headers: {
      apikey: SERVICE_KEY,
      Authorization: "Bearer " + SERVICE_KEY,
      "Content-Type": "application/json"
    },
    body: "{}"
  });
  if (!response.ok) throw new Error("Unable to validate scheduler request");
  return String(await response.json() || "");
}

async function db(path: string, options: RequestInit = {}) {
  const response = await fetch(SUPABASE_URL + "/rest/v1/" + path, {
    ...options,
    headers: {
      apikey: SERVICE_KEY,
      Authorization: "Bearer " + SERVICE_KEY,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const body = await response.text();
  if (!response.ok) throw new Error("Database request failed: " + response.status + " " + body.slice(0, 500));
  return body ? JSON.parse(body) : null;
}

function localParts(timezone: string) {
  const dateParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const get = (type: string) => dateParts.find(part => part.type === type)?.value || "";
  const hourParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone, hour: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date());
  return {
    date: get("year") + "-" + get("month") + "-" + get("day"),
    hour: Number(hourParts.find(part => part.type === "hour")?.value || -1)
  };
}

async function nextStep(telegramId:string){
  const rows=await db("learning_lesson_attempts?telegram_id=eq."+encodeURIComponent(telegramId)+
    "&completed=is.true&select=lesson_key&order=completed_at.desc&limit=1");
  const parts=/^(en|de|es|fr|zh):([ABC][012]|HSK [1-6])(?:@v2)?:unit-(\d+):(learn|practice|challenge)$/.exec(rows?.[0]?.lesson_key||"");
  if(!parts)return "";
  const names:Record<string,string>={en:"Английский",fr:"Французский",es:"Испанский",de:"Немецкий",zh:"Китайский"};
  const task=parts[4]==="learn"?"Потренируй фразы из разбора.":parts[4]==="practice"?
    "Проверь, что помнишь без подсказок.":"Попробуй применить изученное в новой ситуации.";
  return names[parts[1]]+" · "+parts[2]+" · тема "+Number(parts[3])+". "+task;
}
async function sendReminder(telegramId: string, streak: number) {
  const hint=await nextStep(telegramId).catch(()=>"");
  const message = hint ? hint+(streak>0?" Серия в EDU Academy · "+streak+" дн.":" Открой EDU Academy.") : streak > 0
    ? "Сегодня ещё не было занятия. Сохрани свою серию в EDU Academy — короткий урок займёт несколько минут.\n\nТвоя серия: " + streak + " дн."
    : "Сегодня тебя ждёт новый урок в EDU Academy. Найди несколько минут для языка — даже короткое занятие помогает двигаться вперёд.";
  try {
    const response = await fetch("https://api.telegram.org/bot" + BOT_TOKEN + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: telegramId, text: message, disable_web_page_preview: true })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) {
      const error = String(result.description || "Telegram sendMessage failed");
      const blocked = response.status === 403 || /blocked|deactivated|chat not found|not enough rights/i.test(error);
      return { ok: false, blocked, error };
    }
    return { ok: true, blocked: false, error: "" };
  } catch (error) {
    return { ok: false, blocked: false, error: String(error instanceof Error ? error.message : error) };
  }
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return reply({ success: false, error: "Method not allowed" }, 405);
  try {
    if (!SUPABASE_URL || !SERVICE_KEY || !BOT_TOKEN) return reply({ success: false, error: "Reminder service is not configured" }, 503);
    const supplied = req.headers.get("x-edu-cron-secret") || "";
    const expected = await getCronSecret();
    if (!supplied || !constantTimeEqual(supplied, expected)) return reply({ success: false, error: "Unauthorized" }, 401);

    const profiles = await db("learning_profiles?reminders_enabled=eq.true&select=telegram_id,timezone,reminder_hour,last_reminder_date,last_activity_date,current_streak&order=telegram_id.asc&limit=2000") || [];
    let sent = 0, skipped = 0, failed = 0, disabled = 0;
    const processProfile = async (profile: any) => {
      try {
        let parts;
        try { parts = localParts(String(profile.timezone || "Europe/Moscow")); }
        catch { skipped++; return; }
        if (parts.hour !== Number(profile.reminder_hour)) { skipped++; return; }
        if (String(profile.last_reminder_date || "") === parts.date) { skipped++; return; }
        if (String(profile.last_activity_date || "") === parts.date) { skipped++; return; }

        const result = await sendReminder(String(profile.telegram_id), Number(profile.current_streak || 0));
        if (result.ok) {
          await db("learning_profiles?telegram_id=eq." + encodeURIComponent(String(profile.telegram_id)), {
            method: "PATCH",
            headers: { Prefer: "return=minimal" },
            body: JSON.stringify({ last_reminder_date: parts.date, updated_at: new Date().toISOString() })
          });
          sent++;
        } else {
          failed++;
          if (result.blocked) {
            await db("learning_profiles?telegram_id=eq." + encodeURIComponent(String(profile.telegram_id)), {
              method: "PATCH",
              headers: { Prefer: "return=minimal" },
              body: JSON.stringify({ reminders_enabled: false, updated_at: new Date().toISOString() })
            });
            disabled++;
          }
          console.warn("EDU reminder delivery failed", { telegramId: String(profile.telegram_id), error: result.error });
        }
      } catch (error) {
        failed++;
        console.error("EDU reminder profile failed", { telegramId: String(profile.telegram_id), error: String(error) });
      }
    };
    for (let offset = 0; offset < profiles.length; offset += 20) {
      await Promise.all(profiles.slice(offset, offset + 20).map(processProfile));
    }
    return reply({ success: true, scanned: profiles.length, sent, skipped, failed, disabled, capped: profiles.length === 2000 });
  } catch (error) {
    console.error("edu-reminders:", error);
    return reply({ success: false, error: "Reminder dispatch failed" }, 500);
  }
});
