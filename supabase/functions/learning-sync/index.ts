import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { authoredCurriculum, legacyEnglish, answers, practiceCore } from "./curriculum.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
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

async function verifyTelegram(initData: string, botToken: string, maxAgeSeconds = 3600) {
  if (!initData || !botToken) return null;
  const params = new URLSearchParams(initData);
  const receivedHash = params.get("hash");
  const authDate = Number(params.get("auth_date"));
  if (!receivedHash || !authDate || Date.now() / 1000 - authDate > maxAgeSeconds ||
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

function selectStageExercises(source, stageId, limit = 5, unitIndex = 0) {
  const items = (Array.isArray(source) ? source : []).filter(Boolean);
  const typeOf = item => String(item.type || "").toLowerCase();
  const skillOf = item => String(item.skill || "").toLowerCase();
  const isChallenge = item => {
    const type = typeOf(item), skill = skillOf(item);
    return ["listening","speaking","reading","writing","comprehension"].includes(type)
      || ["listening","speaking","reading","writing"].includes(skill);
  };
  const isVocabulary = item => ["vocabulary","matching"].includes(typeOf(item))
    || skillOf(item) === "vocabulary";
  const isGuided = item => ["translate","word_order","fill"].includes(typeOf(item))
    || ["grammar","language-use","writing"].includes(skillOf(item));
  const isFoundation = item => isVocabulary(item)
    || ["choice","fill"].includes(typeOf(item))
    || skillOf(item) === "grammar";
  const rotate = list => {
    if (list.length < 2) return list.slice();
    const offset = (Math.max(0, Number(unitIndex) || 0) * 2) % list.length;
    return list.slice(offset).concat(list.slice(0, offset));
  };
  const priority = stageId === "learn"
    ? [items.filter(item => isVocabulary(item)), items.filter(item => isFoundation(item) && !isChallenge(item)), items.filter(item => isGuided(item) && !isChallenge(item)), items.filter(item => isChallenge(item))]
    : stageId === "practice"
      ? [items.filter(item => isGuided(item) && !isChallenge(item)), items.filter(item => isFoundation(item) && !isVocabulary(item) && !isChallenge(item)), items.filter(item => isVocabulary(item)), items.filter(item => isChallenge(item))]
      : stageId === "challenge"
        ? [items.filter(item => isChallenge(item)), items.filter(item => isGuided(item) && !isChallenge(item)), items.filter(item => isFoundation(item)), items.filter(item => isVocabulary(item))]
        : [];
  const selected = [];
  const seen = new Set();
  const typeCounts = new Map();
  priority.forEach(group => {
    rotate(group).forEach(exercise => {
      const key = String(exercise.id || exercise.prompt || "");
      const type = typeOf(exercise);
      if (selected.length < limit && !seen.has(key) && (typeCounts.get(type) || 0) === 0) {
        selected.push(exercise);
        seen.add(key);
        typeCounts.set(type, 1);
      }
    });
  });
  priority.forEach(group => {
    rotate(group).forEach(exercise => {
      const key = String(exercise.id || exercise.prompt || "");
      const type = typeOf(exercise);
      if (selected.length < limit && !seen.has(key)) {
        selected.push(exercise);
        seen.add(key);
        typeCounts.set(type, (typeCounts.get(type) || 0) + 1);
      }
    });
  });
  return selected.slice(0, limit);
}
function getStageExercises(courseKey: string, unitIndex: number, stageId: string, requestedIds: unknown) {
  const match = String(courseKey || "").match(/^(en|de|es|fr|zh):(.+)$/);
  if (!match) return null;
  const language = match[1];
  const rawLevel = match[2];
  const versioned = language === "en" && /^(A0|A1|A2|B1|B2|C1|C2)@v2$/.test(rawLevel);
  const level = versioned ? rawLevel.slice(0,-3) : rawLevel;
  const units = language === "en" && !versioned ? legacyEnglish[level] : authoredCurriculum.getCourse(language, level);
  if (!Array.isArray(units) || !Number.isInteger(unitIndex) || unitIndex < 0 || unitIndex >= units.length) return null;
  const unit = units[unitIndex];
  if (!STAGES.includes(stageId) || !Array.isArray(unit?.exercises) || !unit.exercises.length) return null;
  if (versioned && unit.masteryVersion !== 2) return null;
  const exerciseCount = Math.min(versioned ? 6 : 5, Math.max(1, unit.exercises.length));
  const exerciseIds = Array.isArray(requestedIds) ? requestedIds.map(id => String(id || "")) : [];
  if (exerciseIds.length !== exerciseCount || exerciseIds.some(id => !id)
    || new Set(exerciseIds).size !== exerciseIds.length) return null;
  const exerciseById = new Map(unit.exercises.map((exercise: any) => [String(exercise.id || ""), exercise]));
  const exercises = exerciseIds.map(id => exerciseById.get(id)).filter(Boolean);
  if (exercises.length !== exerciseCount || (versioned && exercises.some((e: any) => !e.masteryStages?.includes(stageId)))) return null;
  return { language, level, unitCount: units.length, exercises };
}

async function ensureProfile(user: any, timezone: string) {
  const telegramId = String(user.id);
  const existing = await db("learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId) + "&select=telegram_id&limit=1");
  if (!existing?.length) {
    await db("learning_profiles", {
      method: "POST", headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify({ telegram_id: telegramId, display_name: "Студент EDU", timezone }),
    });
  } else {
    await db("learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId), {
      method: "PATCH", headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ timezone }),
    });
  }
  const photoUrl = typeof user.photo_url === "string" ? user.photo_url.trim() : "";
  if (photoUrl.startsWith("https://") && photoUrl.length <= 2048) {
    await db("learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId) + "&avatar_url=is.null", {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ avatar_url: photoUrl }),
    });
  }
}

async function isOwner(telegramId: string) {
  const rows = await db("learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId) + "&select=role&limit=1");
  return rows?.[0]?.role === "owner";
}

// Same signed Telegram identity, day boundary and unit keys as record_learning_stage_v2.
async function freeLessonStatus(telegramId: string, timezone: string) {
  const id=encodeURIComponent(telegramId);
  const [owner,subscriptions,completed]=await Promise.all([
    isOwner(telegramId),
    db("premium_subscriptions?telegram_id=eq."+id+"&select=expires_at&limit=1"),
    db("learning_lesson_attempts?telegram_id=eq."+id+"&completed=is.true&completed_at=not.is.null"+
      "&lesson_key=like.*%3Achallenge&select=course_key,lesson_key,completed_at&order=completed_at.desc&limit=1")
  ]);
  const premium=owner||Date.parse(subscriptions?.[0]?.expires_at||"")>Date.now();
  const day=new Intl.DateTimeFormat("sv-SE",{timeZone:timezone});
  const today=day.format(new Date());
  const last=completed?.[0];
  const unit=last?.lesson_key?.match(/:unit-(\d+):challenge$/);
  const used=Boolean(!premium&&unit&&day.format(new Date(last.completed_at))===today);
  return {success:true,premium_active:premium,used,day:today,free_units:3,
    course_key:used?last.course_key:null,unit_index:used?Number(unit[1])-1:null};
}

async function getAppState(telegramId: string) {
  const id = encodeURIComponent(telegramId);
  const [rows, profiles] = await Promise.all([
    db(`user_app_state?telegram_id=eq.${id}&select=state,updated_at&limit=1`),
    db(`learning_profiles?telegram_id=eq.${id}&select=public_id,display_name,role,xp,store_xp_balance&limit=1`),
  ]);
  return { success: true, state: rows?.[0]?.state || {}, updated_at: rows?.[0]?.updated_at || null, profile: profiles?.[0] || null };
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

// One pass through the catalogue already exceeds PostgREST's default page size.
// Page by identity so that subsequent attempts cannot shift the earlier pages.
async function completedAttempts(encodedId: string) {
  const size = 1000;
  const attempts = [];
  let cursor = 0;
  while (true) {
    const rows = await db(`learning_lesson_attempts?telegram_id=eq.${encodedId}&completed=eq.true&id=gt.${cursor}&select=id,course_key,lesson_key,attempt_number,score,completed,completed_at&order=id.asc&limit=${size}`);
    for (const { id, ...attempt } of rows) {
      cursor = Number(id);
      attempts.push(attempt);
    }
    if (rows.length < size) return attempts;
    if (!Number.isSafeInteger(cursor) || cursor <= 0) throw new Error("Invalid attempt cursor");
  }
}

async function getState(telegramId: string) {
  const id = encodeURIComponent(telegramId);
  const [profiles, progress, activity, attempts] = await Promise.all([
    db(`learning_profiles?telegram_id=eq.${id}&select=telegram_id,public_id,display_name,xp,store_xp_balance,current_streak,longest_streak,last_activity_date,timezone&limit=1`),
    db(`learning_course_progress?telegram_id=eq.${id}&select=course_key,language_code,level_code,current_unit,completed_lessons,status,last_studied_at,completed_at`),
    db(`learning_activity_days?telegram_id=eq.${id}&select=activity_date,lessons_completed,xp_earned,minutes_studied&order=activity_date.desc&limit=30`),
    completedAttempts(id),
  ]);
  return { success: true, profile: profiles?.[0] || null, courses: progress || [], activity: activity || [], attempts: attempts || [] };
}

// Server-only record of the first attempt in each time window. Client practice
// summaries are merged separately and can never change a graded result or XP.
async function practiceRequest(telegramId: string, body: any) {
  const course = typeof body.courseKey === "string" && practiceCore.course(body.courseKey);
  if (!course) return reply({success:false,error:"Неизвестный курс."},400);
  const id = encodeURIComponent(telegramId), code = encodeURIComponent(course.code);
  const table = "learning_practice_v1";
  const filter = table+"?telegram_id=eq."+id+"&course_key=eq."+code;
  const grade = body.action === "knowledge_submit";
  const index = body.unitIndex;
  if (grade) {
    if (!Number.isInteger(index) || !course.units[index]) return reply({success:false,error:"Неизвестная тема."},400);
    const lesson = encodeURIComponent(course.code+":unit-"+(index+1)+":challenge");
    const rows = await db("learning_lesson_attempts?telegram_id=eq."+id+"&course_key=eq."+code+
      "&lesson_key=eq."+lesson+"&completed=eq.true&select=id&limit=1");
    if (!rows.length) return reply({success:false,error:"Сначала заверши тему."},403);
  }
  for (let attempt=0;attempt<4;attempt++) {
    const [existing] = await db(filter+"&select=revision,progress,checks&limit=1");
    const checks=existing?.checks||{};
    const now=Date.now();
    const progress=practiceCore.merge(course,existing?.progress,body.progress,now);
    let accepted=true;
    const result=()=>reply({success:true,accepted,progress,checks,now,courseKey:course.code});
    if (grade) {
      const unit=course.units[index], history=checks[unit.id]||[];
      const last=history.at(-1);
      // A retry can carry newer practice, but cannot change a committed score.
      if ((last && body.round<=last.round) || practiceCore.due(last)>now) accepted=false;
      else {
        const mark=practiceCore.grade(unit,history,body.round,body.answers,now);
        if (!mark) return reply({success:false,error:"Не удалось проверить ответы. Открой задание заново."},400);
        checks[unit.id]=[...history.slice(-7),mark];
      }
    }
    if ((!grade || !accepted) && (!body.progress ||
        JSON.stringify(progress)===JSON.stringify(practiceCore.merge(course,existing?.progress,null,now)))) return result();
    const change={progress,checks,revision:(existing?.revision||0)+1,updated_at:new Date(now).toISOString()};
    // A competing device may have advanced the revision after this read.
    const written=existing ? await db(filter+"&revision=eq."+existing.revision+"&select=revision",{
      method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify(change)
    }) : await db(table+"?on_conflict=telegram_id,course_key&select=revision",{
      method:"POST",headers:{Prefer:"resolution=ignore-duplicates,return=representation"},
      body:JSON.stringify({...change,telegram_id:telegramId,course_key:course.code})
    });
    if (written?.length) return result();
  }
  return reply({success:false,error:"Данные изменились на другом устройстве. Повтори отправку."},409);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ success: false, error: "Запрос должен быть отправлен методом POST." }, 405);

  try {
    const contentLength = Number(req.headers.get("content-length") || 0);
    if (contentLength > 80000) return reply({ success: false, error: "Запрос слишком большой." }, 413);
    const rawBody = await req.text();
    if (rawBody.length > 80000) return reply({ success: false, error: "Request too large" }, 413);
    const body = JSON.parse(rawBody);
    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    if (!botToken) return reply({ success: false, error: "Сервис временно недоступен. Попробуй позже." }, 503);

    const user = await verifyTelegram(body?.initData || "", botToken, body?.action === "track_session" ? 86400 : 3600);
    if (!user?.id) return reply({ success: false, error: "Сессия Telegram истекла. Перезапусти приложение через Telegram." }, 401);

    const telegramId = String(user.id);
    const timezone = validateTimezone(body?.timezone);
    await ensureProfile(user, timezone);

    const call=(name:string,params:object)=>db("rpc/"+name,{method:"POST",body:JSON.stringify(params)});
    if(["feedback_get","feedback_save","feedback_delete","admin_feedback"].includes(body.action)){
      const lesson=typeof body.lesson==="string"&&body.lesson.length<=80?body.lesson:"";
      if(body.action!=="admin_feedback"&&!lesson)return reply({success:false},400);
      if(body.action==="feedback_save"&&(!Number.isInteger(body.stars)||body.stars<1||body.stars>5||
          typeof body.comment!=="string"||body.comment.length>400))return reply({success:false},400);
      return reply(await call("edu_lesson_feedback",{
        p_id:telegramId,p_action:body.action,p_lesson:lesson,
        p_stars:body.action==="feedback_save"?body.stars:null,
        p_comment:body.action==="feedback_save"?body.comment.trim():""
      }));
    }
    if(body.action==="progress_share"){
      const course=typeof body.courseKey==="string"&&practiceCore.course(body.courseKey);
      if(!course)return reply({success:false},400);
      const english=body.locale==="en", [language,level]=course.code.replace("@v2","").split(":");
      const labels:Record<string,string[]>={
        en:["Английский","English"],de:["Немецкий","German"],es:["Испанский","Spanish"],
        fr:["Французский","French"],zh:["Китайский","Chinese"]
      };
      // Only server-confirmed results and fixed artwork, never arbitrary client text or URLs.
      const attempts=await completedAttempts(encodeURIComponent(telegramId));
      const passed=new Set(attempts.filter(a=>a.course_key===course.code).map(a=>a.lesson_key));
      let stages=0,topics=0;
      for(let i=1;i<=course.units.length;i++){
        const count=STAGES.filter(phase=>passed.has(course.code+":unit-"+i+":"+phase)).length;
        stages+=count;
        if(count===STAGES.length)topics++;
      }
      const total=course.units.length;
      const stats=english?`Topics completed · ${topics} / ${total}\nStages passed · ${stages} / ${total*3}`:
        `Пройдено тем · ${topics} из ${total}\nЗачтено этапов · ${stages} из ${total*3}`;
      const caption=`EDU Academy  •  ${labels[language][english?1:0]} ${level}\n${stats}`;
      const api="https://api.telegram.org/bot"+botToken+"/";
      const bot=await fetch(api+"getMe",{signal:AbortSignal.timeout(4500)}).then(r=>r.json()).catch(()=>null);
      if(!bot?.ok||!/^\w+$/.test(bot.result?.username||""))return reply({success:false});
      const url="https://t.me/"+bot.result.username;
      let id=null;
      if(body.native===true){
        const art="https://s9yyrf65r7-ui.github.io/edu-academy/lumi-share.jpg";
        const prepared=await fetch(api+"savePreparedInlineMessage",{
          method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(6000),
          body:JSON.stringify({user_id:Number(telegramId),allow_user_chats:true,allow_group_chats:true,allow_channel_chats:true,
            result:{type:"photo",id:crypto.randomUUID(),photo_url:art,thumbnail_url:art,caption:caption+"\n"+url}})
        }).then(r=>r.json()).catch(()=>null);
        if(prepared?.ok)id=prepared.result?.id||null;
      }
      return reply({success:true,caption,url,id});
    }
    if(body.action==="preview_status"){
      const left=await call("edu_preview",{p_id:telegramId});
      return reply({success:true,remaining:Math.max(0,Number(left))});
    }
    if(body.action==="rewards"||body.action==="redeem"){
      return reply(await call("edu_rewards",{p_id:telegramId,p_action:body.action}));
    }
    if(body.action==="invite_link"){
      const [profile,bot]=await Promise.all([
        db("learning_profiles?select=public_id&telegram_id=eq."+encodeURIComponent(telegramId)),
        fetch("https://api.telegram.org/bot"+botToken+"/getMe",{signal:AbortSignal.timeout(6000)})
          .then(r=>r.json()).catch(()=>null)
      ]);
      if(!profile?.[0]?.public_id||!bot?.ok||!/^\w+$/.test(bot.result?.username||""))return reply({success:false,error:"Ссылка пока недоступна."});
      return reply({success:true,url:"https://t.me/"+bot.result.username+"?start=ref_"+profile[0].public_id});
    }
    if(body.action==="finance"||body.action==="save_costs"){
      if(!await isOwner(telegramId))return reply({success:false,error:"Только для владельца."},403);
      const inputs=body.action==="save_costs"?body.inputs:null;
      if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(String(body.period))|| (body.action==="save_costs"&&
          (!inputs||!["per_star","ai","ads","other"].every(k=>Number.isFinite(inputs[k])&&inputs[k]>=0&&inputs[k]<=100000000)
            ||inputs.per_star<0.00001||inputs.per_star>100000)))return reply({success:false,error:"Проверь период и суммы."});
      return reply(await call("edu_finance",{p_id:telegramId,period:body.period,inputs}));
    }
    if(body.action==="certificate"||body.action==="certificate_get"){
      const code=String(body.courseKey),i=body.block;
      if(!/^(?:en:(?:A0|[ABC][12])@v2|(?:de|es|fr):[ABC][12]|zh:HSK [1-6])$/.test(code))
        return reply({success:false,error:"Нет такого курса."});
      const [lang,level]=code.replace("@v2","").split(":");
      const units=authoredCurriculum.getCourse(lang,level);
      const n=Math.max(1,Math.round(units.length/5));
      if(!Number.isInteger(i)||i<0||i>=n)return reply({success:false,error:"Нет такого блока."});
      const cert=(score:number|null)=>call("edu_certificate",{p_id:telegramId,p_course:code,p_block:i,p_score:score});
      if(body.action==="certificate_get")return reply(await cert(null));
      if(!Array.isArray(body.ids)||!Array.isArray(body.answers)||
          body.ids.length!==10||new Set(body.ids).size!==10||body.answers.length!==10)
        return reply({success:false,error:"Проверь состав экзамена."});
      const start=Math.round(i*units.length/n), end=Math.round((i+1)*units.length/n);
      const completed=await db("learning_xp_events?select=source_id&source=eq.lesson_stage&telegram_id=eq."+
        encodeURIComponent(telegramId)+"&source_id=like."+encodeURIComponent(code+":unit-*:challenge"));
      let score=0,questions=0;
      for(let j=start;j<end;j++){
        if(!completed.some((r:any)=>r.source_id===code+":unit-"+(j+1)+":challenge"))
          return reply({success:false,error:"Сначала зачти все темы блока."});
        let covered=false;
        for(const e of units[j].exercises){
          const k=body.ids.indexOf(e.id);
          if(k<0||e.type==="speaking")continue;
          covered=true;questions++;
          if(answers.matches(e,body.answers[k]))score+=10;
        }
        if(!covered)return reply({success:false,error:"Экзамен должен охватывать весь блок."});
      }
      if(questions!==10||score<80)return reply({success:false,error:"Для сертификата нужно набрать минимум 80%."});
      return reply(await cert(score));
    }
    if (body.action === "practice_sync" || body.action === "knowledge_submit") return await practiceRequest(telegramId,body);
    if (body.action === "profile_name") {
      const displayName = String(body.displayName || "").normalize("NFKC").trim().replace(/\\s+/g, " ");
      if (displayName.length < 2 || displayName.length > 24 || /[<>]/.test(displayName)) {
        return reply({ success: false, error: "Ник должен содержать от 2 до 24 символов." }, 400);
      }
      const updated = await db("learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId), {
        method: "PATCH", headers: { Prefer: "return=representation" },
        body: JSON.stringify({ display_name: displayName, updated_at: new Date().toISOString() }),
      });
      if (!updated?.length) return reply({ success: false, error: "Не удалось сохранить ник." }, 500);
      return reply({ success: true, display_name: updated[0].display_name });
    }

    if (body.action === "claim_creator") {
      const result = await db("rpc/claim_edu_creator", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: telegramId }),
      });
      return reply(result);
    }

    if (body.action === "track_session") {
      // Admin/owner sessions are intentionally excluded from product analytics.
      const profile = await db("learning_profiles?select=role&telegram_id=eq." + encodeURIComponent(telegramId));
      const role = Array.isArray(profile) ? String(profile[0]?.role || "") : "";
      if (role === "owner" || role === "admin") {
        return reply({ success: true, ignored: true });
      }
      const sessionId = String(body.sessionId || "");
      const event = String(body.event || "");
      if (!/^[0-9a-f-]{36}$/i.test(sessionId) || !["start","heartbeat","pause","resume","end"].includes(event)) {
        return reply({ success: false, error: "Некорректное событие активности." }, 400);
      }
      const result = await db("rpc/track_edu_user_session", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: telegramId, p_session_id: sessionId, p_event: event }),
      });
      return reply(result);
    }

    if (body.action === "track_campaign") {
      // Owner/admin visits must never contaminate advertising acquisition metrics.
      const campaignProfile = await db("learning_profiles?select=role&telegram_id=eq." + encodeURIComponent(telegramId));
      const campaignRole = Array.isArray(campaignProfile) ? String(campaignProfile[0]?.role || "") : "";
      if (campaignRole === "owner" || campaignRole === "admin") {
        return reply({ success: true, ignored: true });
      }
      const campaignCode = String(body.campaignCode || "").trim().toLowerCase();
      if (!/^[a-z0-9_-]{1,48}$/.test(campaignCode)) {
        return reply({ success: false, error: "Некорректная рекламная метка." }, 400);
      }
      const result = await db("rpc/track_edu_campaign_attribution", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: telegramId, p_campaign_code: campaignCode }),
      });
      return reply(result);
    }

    if (body.action === "admin_campaign_stats") {
      const result = await db("rpc/get_edu_campaign_stats", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: telegramId }),
      });
      return reply(result);
    }

    if (body.action === "admin_users") {
      const result = await db("rpc/get_edu_admin_users", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: telegramId }),
      });
      return reply(result);
    }

    if (body.action === "admin_daily_stats") {
      const days = Math.max(1, Math.min(90, Number(body.days) || 30));
      const result = await db("rpc/get_edu_admin_daily_stats", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: telegramId, p_timezone: timezone, p_days: days }),
      });
      return reply(result);
    }

    if (body.action === "reminder_settings") {
      const patch: Record<string, unknown> = {};
      if (typeof body.enabled === "boolean") patch.reminders_enabled = body.enabled;
      if (body.hour !== undefined) {
        const hour = Number(body.hour);
        if (!Number.isInteger(hour) || hour < 7 || hour > 23) {
          return reply({ success: false, error: "Выбери время от 07:00 до 23:00." }, 400);
        }
        patch.reminder_hour = hour;
      }
      if (typeof body.timezone === "string" && body.timezone.length <= 80) {
        try {
          new Intl.DateTimeFormat("en-US", { timeZone: body.timezone }).format(new Date());
          patch.timezone = body.timezone;
        } catch {
          return reply({ success: false, error: "Не удалось определить часовой пояс устройства." }, 400);
        }
      }
      if (Object.keys(patch).length) {
        patch.updated_at = new Date().toISOString();
        await db("learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId), {
          method: "PATCH",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify(patch),
        });
      }
      const rows = await db("learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId) +
        "&select=reminders_enabled,reminder_hour,timezone&limit=1");
      const settings = rows?.[0] || { reminders_enabled: false, reminder_hour: 19, timezone: "Europe/Moscow" };
      return reply({ success: true, enabled: settings.reminders_enabled === true, hour: Number(settings.reminder_hour) || 19, timezone: settings.timezone });
    }

    if (body.action === "streak_freeze_state") {
      const result = await db("rpc/get_edu_streak_freeze_state", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: telegramId }),
      });
      return reply(result);
    }

    if (body.action === "claim_quest_reward") {
      const questType = String(body.questType || "");
      const questId = String(body.questId || "");
      const period = String(body.period || "");
      if (!["daily", "weekly", "task"].includes(questType) ||
          !/^[a-z0-9_]{1,64}$/.test(questId) ||
          !/^(?:\d{4}-\d{2}-\d{2}|\d{4}-W\d{2})$/.test(period)) {
        return reply({ success: false, error: "Некорректные параметры награды." }, 400);
      }
      const result = await db("rpc/claim_edu_quest_reward", {
        method: "POST",
        body: JSON.stringify({
          p_telegram_id: telegramId,
          p_quest_type: questType,
          p_quest_id: questId,
          p_period: period
        }),
      });
      return reply(result);
    }

    if (body.action === "quest_state") {
      const result = await db("rpc/get_edu_quest_state", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: telegramId }),
      });
      return reply(result);
    }

    if (body.action === "free_lesson_status") return reply(await freeLessonStatus(telegramId,timezone));
    if (body.action === "state") return reply(await getState(telegramId));
    if (body.action === "app_state_get") return reply(await getAppState(telegramId));
    if (body.action === "app_state_save") return reply(await saveAppState(telegramId, body.state));

    if (body.action !== "complete_stage") {
      return reply({ success: false, error: "Неизвестное действие." }, 400);
    }

    const ownerAccess = await isOwner(telegramId);
    const subscriptions = ownerAccess ? [] : await db("premium_subscriptions?telegram_id=eq." + encodeURIComponent(telegramId) + "&select=expires_at&limit=1");
    const premiumExpiry = subscriptions?.[0]?.expires_at;
    const unitIndex = Number(body.unitIndex);
    // The first three course units are free to explore in any order.
    if (!ownerAccess && unitIndex >= 3 && (!premiumExpiry || new Date(premiumExpiry).getTime() <= Date.now())) {
      return reply({ success: false, error: "Бесплатно доступны первые три темы уровня, по одной в день. Для продолжения курса выбери тариф EDU Premium." }, 403);
    }


    const stageId = String(body.stageId || "");
    const courseKey = String(body.courseKey || "");
    const stage = getStageExercises(courseKey, unitIndex, stageId, body.exerciseIds);
    if (!stage) return reply({ success: false, error: "Неизвестный этап курса." }, 400);
    const expected = stage.exercises;
    if (!Array.isArray(body.answers) || body.answers.length !== expected.length) {
      return reply({ success: false, error: "Ответь на все задания перед завершением этапа." }, 400);
    }

    const results = expected.map((exercise: any, index: number) => {
      const response = body.answers[index];
      const correct = answers.matches(exercise, response);
      return { index, exerciseId: exercise.id, response, correct };
    });
    const correctCount = results.filter((item: any) => item.correct).length;
    const score = Math.round(correctCount / expected.length * 100);
    const passed = score >= 70;
    const xp = passed ? 10 : 0;

    const stageParams = {
        p_telegram_id: telegramId,
        p_course_key: courseKey,
        p_language_code: stage.language,
        p_level_code: stage.level,
        p_unit_index: unitIndex,
        p_unit_count: stage.unitCount,
        p_stage_id: stageId,
        p_score: score,
        p_answers: results,
        p_xp: xp,
        p_timezone: timezone,
    };
    const token=String(body.submissionId||"");
    const rpc=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(token)?
      await call("edu_record_once",{p_id:telegramId,p_token:token,p:stageParams}):
      await call("record_learning_stage_v2",stageParams);
    return reply(rpc);
  } catch (error) {
    console.error("learning-sync:", error);
    return reply({ success: false, error: "Не удалось сохранить прогресс. Попробуй ещё раз." }, 500);
  }
});
