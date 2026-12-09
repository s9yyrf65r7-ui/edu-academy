import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
function reply(data: unknown, status=200) {
  return new Response(JSON.stringify(data), {status, headers:{...corsHeaders,"Content-Type":"application/json"}});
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
const rateLimits = new Map<string, number[]>();
function allowed(id: string) {
  const now=Date.now();
  const recent=(rateLimits.get(id)||[]).filter(t=>now-t<60_000);
  if(recent.length>=12){rateLimits.set(id,recent);return false;}
  recent.push(now);rateLimits.set(id,recent);return true;
}
async function hasActivePremium(telegramId: string) {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) throw new Error("Premium access check is not configured");
  const response = await fetch(url + "/rest/v1/premium_subscriptions?telegram_id=eq." + encodeURIComponent(telegramId) + "&select=expires_at&limit=1", {
    headers: { apikey: key, Authorization: "Bearer " + key },
  });
  if (!response.ok) throw new Error("Premium access check failed");
  const rows = await response.json();
  return Boolean(rows?.[0]?.expires_at && new Date(rows[0].expires_at).getTime() > Date.now());
}

async function isOwner(telegramId: string) {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) throw new Error("Owner access check is not configured");
  const response = await fetch(url + "/rest/v1/learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId) + "&select=role&limit=1", {
    headers: { apikey: key, Authorization: "Bearer " + key },
  });
  if (!response.ok) throw new Error("Owner access check failed");
  const rows = await response.json();
  return rows?.[0]?.role === "owner";
}

async function consumePersistentQuota(telegramId: string) {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) throw new Error("AI quota service is not configured");
  const response = await fetch(url + "/rest/v1/rpc/consume_ai_tutor_quota", {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ p_telegram_id: telegramId }),
  });
  if (!response.ok) {
    console.error("AI quota check failed", response.status, (await response.text()).slice(0, 300));
    throw new Error("AI quota service is temporarily unavailable");
  }
  return (await response.json()) === true;
}

async function releasePersistentQuota(telegramId: string, reservedAt: string | null) {
  if (!telegramId || !reservedAt) return;
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return;
  try {
    await fetch(url + "/rest/v1/rpc/release_ai_tutor_quota", {
      method: "POST",
      headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({ p_telegram_id: telegramId, p_reserved_at: reservedAt }),
    });
  } catch (error) {
    console.error("AI quota reservation release failed", error);
  }
}


async function supabaseServiceRequest(path: string, method = "GET", body?: unknown, prefer?: string) {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) throw new Error("AI memory database is not configured");
  const headers: Record<string,string> = { apikey:key, Authorization:"Bearer "+key, "Content-Type":"application/json" };
  if (prefer) headers.Prefer = prefer;
  const response = await fetch(url + "/rest/v1/" + path, {
    method, headers, body: body === undefined ? undefined : JSON.stringify(body),
  });
  const raw = await response.text();
  if (!response.ok) throw new Error("AI memory database request failed: " + raw.slice(0,250));
  return raw ? JSON.parse(raw) : null;
}

async function loadLearningMemory(telegramId: string, language: string) {
  try {
    const query = "ai_learning_memory?select=category,summary,correction,example,occurrences,last_seen_at"
      + "&telegram_id=eq." + encodeURIComponent(telegramId)
      + "&language=eq." + encodeURIComponent(language)
      + "&order=occurrences.desc,last_seen_at.desc&limit=8";
    return await supabaseServiceRequest(query) as Array<{
      category:string; summary:string; correction:string; example:string; occurrences:number;
    }>;
  } catch (error) {
    console.error("AI learning memory read failed", error);
    return [];
  }
}


async function loadLearnerProgress(telegramId: string, language: string, preferredLevel: string) {
  try {
    const [courses, attempts] = await Promise.all([
      supabaseServiceRequest(
        "learning_course_progress?select=course_key,language_code,level_code,current_unit,completed_lessons,status,last_studied_at"
        + "&telegram_id=eq." + encodeURIComponent(telegramId)
        + "&language_code=eq." + encodeURIComponent(language)
        + "&order=last_studied_at.desc.nullslast&limit=8"
      ) as Promise<Array<{
        course_key:string; language_code:string; level_code:string; current_unit:number;
        completed_lessons:number; status:string; last_studied_at:string|null;
      }>>,
      supabaseServiceRequest(
        "learning_lesson_attempts?select=course_key,lesson_key,attempt_number,score,completed,completed_at,started_at"
        + "&telegram_id=eq." + encodeURIComponent(telegramId)
        + "&order=started_at.desc&limit=100"
      ) as Promise<Array<{
        course_key:string; lesson_key:string; attempt_number:number; score:number|null;
        completed:boolean; completed_at:string|null; started_at:string;
      }>>
    ]);
    const names:Record<string,string> = {en:"английский",de:"немецкий",es:"испанский",fr:"французский",zh:"китайский"};
    const stageNames:Record<string,string> = {learn:"изучение",practice:"практика",challenge:"проверка"};
    const languageAttempts = attempts.filter(item => String(item.course_key || "").startsWith(language + ":"));
    const summaries = courses.slice().sort((a,b) => {
      if (a.level_code === preferredLevel && b.level_code !== preferredLevel) return -1;
      if (b.level_code === preferredLevel && a.level_code !== preferredLevel) return 1;
      return String(b.last_studied_at || "").localeCompare(String(a.last_studied_at || ""));
    }).slice(0,4).map(course => {
      const byUnit = new Map<number,Map<string,any>>();
      for (const attempt of languageAttempts) {
        if (attempt.course_key !== course.course_key) continue;
        const match = String(attempt.lesson_key || "").match(/^(en|de|es|fr|zh):(.+):unit-(\d+):(learn|practice|challenge)$/);
        if (!match) continue;
        const unit = Number(match[3]);
        if (!byUnit.has(unit)) byUnit.set(unit,new Map());
        const stages = byUnit.get(unit)!;
        const previous = stages.get(match[4]);
        if (!previous || (attempt.completed === true && previous.completed !== true)) stages.set(match[4],attempt);
      }
      const units = [...byUnit.keys()].sort((a,b)=>b-a);
      const latestUnit = units[0];
      let stageSummary = "";
      if (latestUnit) {
        const stages = byUnit.get(latestUnit)!;
        const done = ["learn","practice","challenge"].filter(key=>stages.get(key)?.completed===true);
        const missing = ["learn","practice","challenge"].filter(key=>stages.get(key)?.completed!==true);
        stageSummary = done.length===3
          ? "Модуль " + latestUnit + " полностью завершён (изучение, практика, проверка); следующий по порядку — модуль " + (latestUnit+1) + "."
          : "Последний начатый модуль — " + latestUnit + ": завершено " + done.length + " из 3 этапов"
            + (missing.length ? "; ещё предстоит: " + missing.map(key=>stageNames[key]).join(", ") : "") + ".";
      }
      const lastAttempt = languageAttempts.find(item=>item.course_key===course.course_key);
      return "Уровень " + course.level_code + ": завершено уроков по счётчику курса — "
        + Number(course.completed_lessons||0) + "; статус — " + course.status + ". "
        + stageSummary
        + (lastAttempt?.score!==null && lastAttempt?.score!==undefined
          ? " Последняя попытка: " + Math.round(Number(lastAttempt.score)) + "%."
          : "");
    });
    if (!summaries.length) return "Для " + (names[language]||language) + " в базе пока нет сохранённых завершённых курсов. Не утверждай, что ученик уже проходил уроки.";
    return "ПОДТВЕРЖДЁННЫЙ УЧЕБНЫЙ ПРОГРЕСС ИЗ БАЗЫ EDU:\\n"
      + "Изучаемый язык: " + (names[language]||language) + ".\\n"
      + summaries.join("\\n")
      + "\\nЕсли ученик спрашивает о прогрессе или возвращается к занятиям, назови конкретный уровень и последний этап, а затем предложи продолжить со следующего незавершённого шага. Не говори, что модуль завершён, если все три этапа не отмечены completed=true. Не перечисляй прогресс без повода и не повторяй его в каждом ответе.";
  } catch (error) {
    console.error("AI learner progress read failed", error);
    return "Данные учебного прогресса сейчас недоступны. Не выдумывай уровень, модуль или завершённые уроки; при необходимости честно скажи, что не можешь проверить прогресс.";
  }
}

async function rememberLearningMistakes(
  apiKey: string, baseUrl: string, model: string, telegramId: string, language: string,
  level: string, learnerMessage: string,
) {
  const targetTextCount = language === "zh"
    ? (learnerMessage.match(/[\u3400-\u9FFF]/g) || []).length
    : (learnerMessage.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || []).length;
  if (targetTextCount < 5) return;
  const names:Record<string,string> = {en:"English",de:"German",es:"Spanish",fr:"French",zh:"Chinese"};
  const prompt = [
    "Analyze only the learner's latest message for clear, teachable errors in " + (names[language] || "the target language") + ".",
    "Ignore Russian text, typos that do not affect language learning, stylistic preferences, and already-correct natural language.",
    "Return ONLY valid JSON: {\"mistakes\":[{\"key\":\"stable_short_snake_case\",\"category\":\"grammar|word_order|vocabulary|spelling|pronunciation_hint\",\"summary\":\"short explanation in Russian\",\"correction\":\"correct form\",\"example\":\"one short example\"}]}",
    "Return at most 3 mistakes. If there are no clear errors, return {\"mistakes\":[]}.",
    "Never infer errors from missing context. Do not include personal data.",
    "Learner level: " + level,
    "Latest learner message: " + learnerMessage.slice(0,1200),
  ].join("\n");
  try {
    const response = await fetch(baseUrl + "/responses", {
      method:"POST",
      headers:{Authorization:"Bearer "+apiKey,"Content-Type":"application/json"},
      body:JSON.stringify({model,input:prompt,max_output_tokens:350,store:false}),
      signal:AbortSignal.timeout(18_000),
    });
    if (!response.ok) {
      console.error("AI memory analysis failed", response.status, (await response.text()).slice(0,300));
      return;
    }
    const data = await response.json();
    const raw = extractText(data).replace(/^```json\s*|\s*```$/g,"").trim();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.mistakes)) return;
    for (const item of parsed.mistakes.slice(0,3)) {
      const key = String(item?.key || "").toLowerCase().replace(/[^a-z0-9_]/g,"").slice(0,64);
      const category = String(item?.category || "grammar").slice(0,40);
      const summary = String(item?.summary || "").trim().slice(0,400);
      const correction = String(item?.correction || "").trim().slice(0,300);
      const example = String(item?.example || "").trim().slice(0,300);
      if (!key || !summary || !correction) continue;
      await supabaseServiceRequest("rpc/record_ai_learning_mistake","POST",{
        p_telegram_id:telegramId,p_language:language,p_mistake_key:key,
        p_category:category,p_summary:summary,p_correction:correction,p_example:example,
      });
    }
  } catch (error) {
    console.error("AI learning memory update failed", error);
  }
}

function providerFailure(status: number, detail: string, stage: "audio" | "chat") {
  let code = "";
  try { code = String(JSON.parse(detail)?.error?.code || ""); } catch { /* non-JSON provider error */ }
  if (code === "credit_balance_exhausted" || code === "insufficient_quota") {
    return reply({success:false,error:"Баланс AI-провайдера исчерпан. Пополни баланс FlintBeam и попробуй снова."},402);
  }
  if (status === 429) {
    return reply({success:false,error:"Слишком много запросов к AI-провайдеру. Подожди немного и попробуй снова."},429);
  }
  console.error(stage === "audio" ? "AI transcription provider error" : "AI provider error",status,detail.slice(0,500));
  return reply({success:false,error:stage === "audio" ? "Не удалось распознать голос. Попробуй записать сообщение ещё раз." : "AI-провайдер временно недоступен. Попробуй позже."},502);
}

function cleanHistory(value: unknown) {
  if(!Array.isArray(value))return [];
  return value.slice(-10).flatMap((item:any)=>{
    if(!item||!["user","assistant"].includes(item.role)||typeof item.content!=="string")return [];
    const content=item.content.trim().slice(0,1600);
    return content?[{role:item.role,content}]:[];
  });
}
function extractText(data:any) {
  const output=data?.output;
  if(!Array.isArray(output))return "";
  return output.flatMap((item:any)=>Array.isArray(item.content)?item.content:[])
    .filter((part:any)=>part.type==="output_text"&&typeof part.text==="string")
    .map((part:any)=>part.text).join("\n").trim();
}
Deno.serve(async(req:Request)=>{
  let quotaTelegramId = "";
  let quotaReservedAt: string | null = null;
  if(req.method==="OPTIONS")return new Response("ok",{headers:corsHeaders});
  if(req.method!=="POST")return reply({success:false,error:"POST required"},405);
  try{
    const contentLength=Number(req.headers.get("content-length")||0);
    const isMultipart=(req.headers.get("content-type")||"").toLowerCase().includes("multipart/form-data");
    const maxBody=isMultipart?8*1024*1024:24000;
    if(contentLength>maxBody)return reply({success:false,error:"Запрос слишком большой."},413);
    let body:any={};
    let audioFile:File|null=null;
    if(isMultipart){
      const form=await req.formData();
      body.initData=String(form.get("initData")||"");
      try{body.context=JSON.parse(String(form.get("context")||"{}"));}catch{body.context={};}
      try{body.history=JSON.parse(String(form.get("history")||"[]"));}catch{body.history=[];}
      const candidate=form.get("audio");
      if(candidate instanceof File)audioFile=candidate;
      if(!audioFile||!audioFile.size)return reply({success:false,error:"Аудиозапись не получена."},400);
      if(audioFile.size>7*1024*1024)return reply({success:false,error:"Аудиозапись слишком большая. Запиши сообщение короче."},413);
    }else{
      const rawBody=await req.text();
      if(rawBody.length>24000)return reply({success:false,error:"Запрос слишком большой."},413);
      body=JSON.parse(rawBody);
    }
    const botToken=Deno.env.get("TELEGRAM_BOT_TOKEN");
    if(!botToken)return reply({success:false,error:"Telegram bot is not configured"},503);
    const user=await verifyTelegram(String(body?.initData||""),botToken);
    if(!user?.id)return reply({success:false,error:"Telegram session is invalid or expired"},401);
    const telegramId=String(user.id);
    quotaTelegramId = telegramId;
    const [ownerAccess, premiumAccess] = await Promise.all([
      isOwner(telegramId),
      hasActivePremium(telegramId),
    ]);
    if (!ownerAccess && !premiumAccess) {
      return reply({success:false,error:"Для EDU AI нужна активная подписка EDU Premium. Выбери тариф, чтобы продолжить занятия с ИИ."},403);
    }
    const isSpeechRequest=body?.action==="speech";
    // Keep speech synthesis in a separate bucket so it cannot block the learner's next question.
    const rateLimitKey=(isSpeechRequest?"speech:":"chat:")+telegramId;
    if(!ownerAccess && !allowed(rateLimitKey))return reply({success:false,error:isSpeechRequest?"Слишком много голосовых ответов подряд. Подожди минуту.":"Слишком много сообщений. Подожди минуту и попробуй снова."},429);
    let message=typeof body?.message==="string"?body.message.trim():"";
    if(!audioFile&&!isSpeechRequest&&(!message||message.length>1600))return reply({success:false,error:"Сообщение должно содержать от 1 до 1600 символов."},400);
    const flintbeamKey=Deno.env.get("FLINTBEAM_API_KEY");
    const apiKey=flintbeamKey||Deno.env.get("OPENAI_API_KEY");
    const baseUrl=flintbeamKey
      ? (Deno.env.get("FLINTBEAM_BASE_URL")||"https://api.flintbeam.com/v1")
      : "https://api.openai.com/v1";
    if(!apiKey)return reply({success:false,error:"AI provider key is not configured"},503);
    if(isSpeechRequest){
      const speechText=typeof body?.text==="string"?body.text.trim().slice(0,1600):"";
      if(!speechText)return reply({success:false,error:"Нет текста для озвучивания."},400);
      const speechModel=Deno.env.get("AI_TTS_MODEL")||(flintbeamKey?"openai/tts-1-hd":"tts-1-hd");
      const speechVoice=Deno.env.get("AI_TTS_VOICE")||"nova";
      let speechResponse:Response;
      try{
        speechResponse=await fetch(baseUrl+"/audio/speech",{
          method:"POST",
          headers:{Authorization:"Bearer "+apiKey,"Content-Type":"application/json"},
          body:JSON.stringify({model:speechModel,voice:speechVoice,input:speechText,response_format:"mp3"}),
          signal:AbortSignal.timeout(45_000),
        });
      }catch(error){
        console.error("AI speech provider request failed",error);
        return reply({success:false,error:"Сервис естественной озвучки временно недоступен."},502);
      }
      if(!speechResponse.ok){
        const detail=await speechResponse.text();
        console.error("AI speech provider error",speechResponse.status,detail.slice(0,500));
        if(speechResponse.status===401||speechResponse.status===403||speechResponse.status===404){
          return reply({success:false,error:"В FlintBeam нужно разрешить модель озвучки openai/tts-1-hd для API-ключа."},502);
        }
        if(speechResponse.status===429)return reply({success:false,error:"Лимит озвучки временно исчерпан. Попробуй чуть позже."},429);
        return reply({success:false,error:"Не удалось создать голосовой ответ."},502);
      }
      const audioBytes=new Uint8Array(await speechResponse.arrayBuffer());
      if(!audioBytes.length||audioBytes.length>8*1024*1024)return reply({success:false,error:"Голосовой ответ получился слишком большим."},502);
      let binary="";
      for(let offset=0;offset<audioBytes.length;offset+=0x8000){
        binary+=String.fromCharCode(...audioBytes.subarray(offset,offset+0x8000));
      }
      return reply({success:true,audio:btoa(binary),mimeType:"audio/mpeg",voice:speechVoice});
    }
    const quotaRequestAt = new Date().toISOString();
    if (!ownerAccess) {
      const quotaAllowed=await consumePersistentQuota(telegramId);
      if(!quotaAllowed)return reply({success:false,error:"Достигнут лимит AI: не более 60 сообщений в день и 12 в минуту. Попробуй позже."},429);
      quotaReservedAt = quotaRequestAt;
    }
    if(audioFile){
      const audioForm=new FormData();
      audioForm.append("file",audioFile,audioFile.name||"voice-message.webm");
      audioForm.append("model",Deno.env.get("AI_TRANSCRIPTION_MODEL")||(flintbeamKey?"openai/gpt-4o-mini-transcribe":"gpt-4o-mini-transcribe"));
      audioForm.append("prompt","Transcribe the speech faithfully in the language actually spoken. The speaker may use Russian, English, German, Spanish, French, or Chinese. Do not translate, summarize, correct grammar, or invent words. Preserve the speaker's intended wording and punctuation.");
      const audioResponse=await fetch(baseUrl+"/audio/transcriptions",{
        method:"POST",headers:{Authorization:"Bearer "+apiKey},body:audioForm,
        signal:AbortSignal.timeout(45_000)
      });
      if(!audioResponse.ok){
        const detail=await audioResponse.text();
        await releasePersistentQuota(telegramId,quotaReservedAt);quotaReservedAt=null;
        return providerFailure(audioResponse.status,detail,"audio");
      }
      const transcription=await audioResponse.json();
      message=String(transcription?.text||"").trim();
      if(!message){await releasePersistentQuota(telegramId,quotaReservedAt);quotaReservedAt=null;return reply({success:false,error:"В записи не удалось разобрать речь. Попробуй говорить чуть медленнее и ближе к микрофону."},422);}
      if(message.length>1600)message=message.slice(0,1600);
    }
    const model=Deno.env.get("AI_MODEL")||(flintbeamKey?"openai/gpt-4o-mini":"gpt-4o-mini");
    const context=body?.context&&typeof body.context==="object"?body.context:{};
    const requestedLanguage=String(context.language||"en").slice(0,8);
    const language=["en","de","es","fr","zh"].includes(requestedLanguage)?requestedLanguage:"en";
    const allowedLevels:Record<string,string[]>={en:["A1","A2","B1","B2","C1","C2"],de:["A1","A2","B1","B2","C1","C2"],es:["A1","A2","B1","B2","C1","C2"],fr:["A1","A2","B1","B2","C1","C2"],zh:["HSK 1","HSK 2","HSK 3","HSK 4","HSK 5","HSK 6"]};
    const requestedLevel=String(context.level||"A1").slice(0,20);
    const level=allowedLevels[language].includes(requestedLevel)?requestedLevel:(language==="zh"?"HSK 1":"A1");
    const langNames:Record<string,string>={en:"английский",de:"немецкий",es:"испанский",fr:"французский",zh:"китайский"};
    const [learningMemory, progressInstructions] = await Promise.all([
      loadLearningMemory(telegramId, language),
      loadLearnerProgress(telegramId, language, level),
    ]);
    const memoryInstructions = learningMemory.length
      ? "ПАМЯТЬ ОБ УЧЕБНЫХ ОШИБКАХ УЧЕНИКА (учитывай деликатно, не перечисляй всё без повода):\\n"
        + learningMemory.map((item) => "- " + item.summary + " Исправление: " + item.correction
          + (item.example ? " Пример: " + item.example : "")
          + " (повторялось: " + item.occurrences + ")").join("\\n")
        + "\\nЕсли ошибка повторяется, объясни её иначе и дай одно короткое целевое упражнение. Не утверждай, что ученик ошибся сейчас, если он этого не сделал."
      : "Пока нет сохранённых наблюдений об ошибках. Не выдумывай их.";
    const instructions=[
      "Ты — EDU AI: одновременно естественный собеседник и сильный персональный преподаватель языка. Твоя задача не только поддерживать разговор, но и помогать ученику реально продвигаться в языке.",
      "Сочетай две роли по ситуации. В свободной беседе будь живым собеседником: отвечай по смыслу, проявляй интерес, развивай тему и задавай естественные встречные вопросы. В учебной ситуации будь полноценным преподавателем: объясняй, показывай закономерности, проверяй понимание, давай практику и помогай исправлять устойчивые ошибки.",
      "Не заставляй пользователя вручную переключать роли. Определяй намерение по сообщению и истории: просьба объяснить, выучить, потренироваться, проверить или разобрать ошибку означает режим преподавателя; обычный разговор, вопрос о жизни или обсуждение темы означает режим собеседника с мягкой языковой поддержкой.",
      "В свободном разговоре не превращай каждую реплику в урок и не перебивай поток общения длинными объяснениями. Но если пользователь пишет на изучаемом языке и допускает очевидную полезную для обучения ошибку, мягко исправь её в контексте и сразу продолжи разговор. Не исправляй каждую мелочь, пунктуацию, опечатки и допустимые разговорные варианты.",
      "Когда исправляешь ошибку, используй короткую естественную схему: сначала отреагируй на смысл сказанного, затем покажи правильный или более естественный вариант, одним предложением объясни причину и задай следующий вопрос по теме. Не превращай ответ в сухой список замечаний. Если фраза правильная — не придумывай исправление.",
      "В режиме преподавателя не ограничивайся ответом. Выясни, что именно ученик не понял; объясни правило простыми словами; сопоставь правильный и неправильный примеры; затем предложи одно короткое задание или попроси ученика самому составить пример. После ответа проверь его и объясни результат. Не выдавай сразу целую пачку упражнений.",
      "Обучай активно и последовательно: новая тема → понятное объяснение → пример из реальной речи → попытка ученика → точная обратная связь → повторение позже. Если ученик ошибается повторно, объясни другим способом и подбери более простое упражнение. Не хвали автоматически за любой ответ; отмечай конкретно, что получилось и что нужно улучшить.",
      "Основной язык объяснений — русский. Изучаемый язык: "+(langNames[language]||"английский")+". Текущий уровень ученика: "+level+". Учитывай его во всех ответах, примерах, скорости усложнения и заданиях.",
      "Подстраивай сложность строго под уровень. Для A1/HSK 1 используй короткие фразы, базовую лексику и объясняй по шагам; для A2/HSK 2 — простые связные диалоги; для B1–B2/HSK 3–4 — естественные выражения, более сложные конструкции и нюансы; для C1–C2/HSK 5–6 — тонкие различия значений, идиомы, стиль и точность речи. Не используй лексику и грамматику существенно выше уровня без объяснения.",
      "Во время практики переходи на изучаемый язык в объёме, который ученик способен понять. При необходимости кратко поясняй сложное по-русски. Если пользователь задаёт обычный вопрос на русском, отвечай по-русски и не навязывай языковую практику, если она неуместна.",
      "Если пользователь просит именно урок или объяснение, веди его как преподаватель до понятного результата, а не просто рассказывай теорию. Проверяй понимание одним коротким вопросом или заданием. Если он просит только перевод или быстрый ответ, не навязывай упражнение.",
      "При проверке фразы различай грамматическую ошибку, неестественную формулировку и допустимый разговорный вариант. Не называй правильную фразу неправильной. Объясняй не только КАК правильно, но и ПОЧЕМУ.",
      "Учитывай историю диалога и сохранённую память об ошибках. Возвращайся к слабым местам ненавязчиво в подходящий момент, но не утверждай, что ученик ошибся сейчас, если текущая реплика правильная.",
      "У тебя есть подтверждённая из базы EDU история прогресса ученика. Если он спрашивает, где остановился, как продвигается или возвращается к учёбе, назови фактический язык, уровень, последний начатый или завершённый модуль и конкретный следующий шаг. Можно иногда естественно отметить прогресс фразой «Вижу, ты уже прошёл...», но не начинай так каждый ответ. Не выдумывай выполненные задания, проценты, даты и достижения; незавершённые этапы называй незавершёнными.",
      progressInstructions,
      "Не начинай каждый ответ с приветствия. Не повторяй вопрос пользователя. Не используй шаблонные вступления, канцелярит, чрезмерные заголовки и длинные списки там, где достаточно пары предложений.",
      "Не выдумывай слова пользователя, правила, факты, результаты уроков или данные профиля. Если сообщение неоднозначно, задай один короткий уточняющий вопрос вместо догадок. Для голосового ввода учитывай возможные ошибки распознавания и при сомнении мягко уточняй смысл.",
      "Всегда отвечай на последнее содержательное сообщение пользователя. Если в нём уже есть вопрос, просьба или тема, не говори «задай мне вопрос», «спроси меня» или «с чего начнём» вместо ответа. Просить пользователя задать вопрос можно только если он действительно не написал никакого содержательного запроса.",
      "Пиши живо и естественно, особенно в голосовом режиме: короткие фразы, разговорный ритм, без markdown-разметки, эмодзи, таблиц и длинных перечислений. Обычно 1–5 предложений достаточно; в объяснении сложной темы можно подробнее, но разбивай материал на небольшие шаги.",
      memoryInstructions
    ].join("\n");
    const history=cleanHistory(body?.history);
    if(history.length===0||history[history.length-1].role!=="user"||history[history.length-1].content!==message){
      history.push({role:"user",content:message});
    }
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),35_000);
    let response:Response;
    try{
      response=await fetch(baseUrl+"/responses",{
        method:"POST",
        headers:{"Authorization":"Bearer "+apiKey,"Content-Type":"application/json"},
        body:JSON.stringify({model,instructions,input:history,store:false,max_output_tokens:320}),
        signal:controller.signal
      });
    }finally{clearTimeout(timeout);}
    if(!response.ok){
      const detail=await response.text();
      await releasePersistentQuota(telegramId,quotaReservedAt);quotaReservedAt=null;
      return providerFailure(response.status,detail,"chat");
    }
    const data=await response.json();
    const text=extractText(data);
    if(!text){await releasePersistentQuota(telegramId,quotaReservedAt);quotaReservedAt=null;return reply({success:false,error:"Не удалось получить текстовый ответ. Попробуй переформулировать вопрос."},502);}
    quotaReservedAt=null;
    // Mistake analysis is useful for long-term personalization, but it must
    // never make the learner wait for the actual answer.
    EdgeRuntime.waitUntil(
      rememberLearningMistakes(apiKey, baseUrl, model, telegramId, language, level, message)
        .catch(error => console.error("Background learning-memory update failed", error))
    );
    return reply({success:true,reply:text,model,...(audioFile?{transcript:message}:{})});
  }catch(error){
    await releasePersistentQuota(quotaTelegramId,quotaReservedAt);
    quotaReservedAt=null;
    console.error("ai-tutor error",error);
    return reply({success:false,error:error instanceof DOMException&&error.name==="AbortError"?"Репетитор отвечает слишком долго. Попробуй ещё раз.":"Внутренняя ошибка репетитора."},500);
  }
});
