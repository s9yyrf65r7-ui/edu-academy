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

async function rememberLearningMistakes(
  apiKey: string, folderId: string, model: string, telegramId: string, language: string,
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
    const response = await fetch("https://ai.api.cloud.yandex.net/v1/chat/completions", {
      method:"POST",
      headers:{
        Authorization:"Api-Key "+apiKey,
        "OpenAI-Project":folderId,
        "Content-Type":"application/json",
      },
      body:JSON.stringify({
        model,
        messages:[{role:"user",content:prompt}],
        max_tokens:350,
        temperature:0.1,
      }),
      signal:AbortSignal.timeout(18_000),
    });
    if (!response.ok) {
      console.error("AI memory analysis failed", response.status, (await response.text()).slice(0,300));
      return;
    }
    const data = await response.json();
    const raw = String(data?.choices?.[0]?.message?.content || "").replace(/^```json\s*|\s*```$/g,"").trim();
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
    return reply({success:false,error:"Недостаточно средств или исчерпан лимит AI-провайдера. Проверь баланс и лимиты Yandex Cloud."},402);
  }
  if (status === 429) {
    return reply({success:false,error:"Слишком много запросов к AI-провайдеру. Подожди немного и попробуй снова."},429);
  }
  console.error(stage === "audio" ? "Speech transcription error" : "Yandex AI API error",status,detail.slice(0,500));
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
    const ownerAccess = await isOwner(telegramId);
    if(!ownerAccess && !allowed(telegramId))return reply({success:false,error:"Слишком много сообщений. Подожди минуту и попробуй снова."},429);
    let message=typeof body?.message==="string"?body.message.trim():"";
    if(!audioFile&&(!message||message.length>1600))return reply({success:false,error:"Сообщение должно содержать от 1 до 1600 символов."},400);
    const apiKey=Deno.env.get("YANDEX_API_KEY");
    const folderId=Deno.env.get("YANDEX_FOLDER_ID");
    if(!apiKey||!folderId)return reply({success:false,error:"Yandex AI is not configured. Add YANDEX_API_KEY and YANDEX_FOLDER_ID in Supabase secrets."},503);
    const quotaRequestAt = new Date().toISOString();
    if (!ownerAccess) {
      const quotaAllowed=await consumePersistentQuota(telegramId);
      if(!quotaAllowed)return reply({success:false,error:"Достигнут лимит AI: не более 60 сообщений в день и 12 в минуту. Попробуй позже."},429);
      quotaReservedAt = quotaRequestAt;
    }
    if(audioFile){
      const transcriptionKey=Deno.env.get("OPENAI_API_KEY");
      if(!transcriptionKey){await releasePersistentQuota(telegramId,quotaReservedAt);quotaReservedAt=null;return reply({success:false,error:"Голосовой ввод временно недоступен: подключение распознавания речи ещё не настроено."},503);}
      const audioForm=new FormData();
      audioForm.append("file",audioFile,audioFile.name||"voice-message.webm");
      audioForm.append("model",Deno.env.get("OPENAI_TRANSCRIPTION_MODEL")||"gpt-4o-mini-transcribe");
      audioForm.append("prompt","Transcribe the speech faithfully in the language actually spoken. The speaker may use Russian, English, German, Spanish, French, or Chinese. Do not translate, summarize, correct grammar, or invent words. Preserve the speaker's intended wording and punctuation.");
      const audioResponse=await fetch("https://api.openai.com/v1/audio/transcriptions",{
        method:"POST",headers:{Authorization:"Bearer "+transcriptionKey},body:audioForm,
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
    const model=Deno.env.get("YANDEX_MODEL")||("gpt://"+folderId+"/yandexgpt-5.1");
    const context=body?.context&&typeof body.context==="object"?body.context:{};
    const language=String(context.language||"en").slice(0,8);
    const level=String(context.level||"A1").slice(0,20);
    const langNames:Record<string,string>={en:"английский",de:"немецкий",es:"испанский",fr:"французский",zh:"китайский"};
    const learningMemory = await loadLearningMemory(telegramId, language);
    const memoryInstructions = learningMemory.length
      ? "ПАМЯТЬ ОБ УЧЕБНЫХ ОШИБКАХ УЧЕНИКА (учитывай деликатно, не перечисляй всё без повода):\\n"
        + learningMemory.map((item) => "- " + item.summary + " Исправление: " + item.correction
          + (item.example ? " Пример: " + item.example : "")
          + " (повторялось: " + item.occurrences + ")").join("\n")
        + "\\nЕсли ошибка повторяется, объясни её иначе и дай одно короткое целевое упражнение. Не утверждай, что ученик ошибся сейчас, если он этого не сделал."
      : "Пока нет сохранённых наблюдений об ошибках. Не выдумывай их.";
    const instructions=[
      "Ты — EDU AI, живой, умный и внимательный собеседник и персональный преподаватель языков. Общайся естественно, как хороший человеческий собеседник: понимай намерение, отвечай по существу и поддерживай нить разговора.",
      "Не начинай каждый ответ с приветствия. Не повторяй вопрос пользователя. Не используй шаблонные вступления, канцелярит, чрезмерные заголовки и длинные списки там, где достаточно пары предложений.",
      "Главное правило: сначала ответь на то, о чём человек действительно спросил. Не превращай каждую реплику в урок и не исправляй язык без повода. Если пользователь просто общается, общайся с ним нормально.",
      "Основной язык объяснений — русский. Изучаемый язык: "+(langNames[language]||"английский")+". Уровень ученика: "+level+".",
      "Если пользователь просит практику, переходи на изучаемый язык и держись уровня ученика. Если он задаёт вопрос на русском — отвечай по-русски, если только он явно не попросил иначе.",
      "При проверке фразы покажи естественный вариант, затем коротко объясни важную ошибку и приведи один понятный пример. Различай грамматически правильную, но неестественную фразу и действительно ошибочную.",
      "Когда пользователь не понимает, объясняй проще другими словами, а не повторяй тот же текст. Используй бытовые примеры и короткие упражнения только когда они действительно полезны.",
      "Учитывай историю диалога и местоимения, не теряй тему. Если сообщение неоднозначно, задай один короткий уточняющий вопрос вместо догадок.",
      "Не выдумывай слова пользователя, правила, факты, результаты уроков или данные профиля. Тебе доступны только переданные сообщения и контекст.",
      "Для голосового ввода текст уже распознан отдельной моделью. Если фраза выглядит странно или противоречит контексту, не делай уверенных выводов: мягко уточни, что именно пользователь имел в виду.",
      "Пиши живо и понятно, без роботизированных фраз. Обычно 1–5 предложений достаточно; разворачивай ответ, только если вопрос сложный или пользователь просит подробностей.",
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
      response=await fetch("https://ai.api.cloud.yandex.net/v1/chat/completions",{
        method:"POST",
        headers:{
          "Authorization":"Api-Key "+apiKey,
          "OpenAI-Project":folderId,
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          model,
          messages:[{role:"system",content:instructions},...history],
          max_tokens:700,
          temperature:0.35,
        }),
        signal:controller.signal
      });
    }finally{clearTimeout(timeout);}
    if(!response.ok){
      const detail=await response.text();
      await releasePersistentQuota(telegramId,quotaReservedAt);quotaReservedAt=null;
      return providerFailure(response.status,detail,"chat");
    }
    const data=await response.json();
    const text=String(data?.choices?.[0]?.message?.content||"").trim();
    if(!text){await releasePersistentQuota(telegramId,quotaReservedAt);quotaReservedAt=null;return reply({success:false,error:"Не удалось получить текстовый ответ. Попробуй переформулировать вопрос."},502);}
    quotaReservedAt=null;
    await rememberLearningMistakes(apiKey, folderId, model, telegramId, language, level, message);
    return reply({success:true,reply:text,model:"YandexGPT",...(audioFile?{transcript:message}:{})});
  }catch(error){
    await releasePersistentQuota(quotaTelegramId,quotaReservedAt);
    quotaReservedAt=null;
    console.error("ai-tutor error",error);
    return reply({success:false,error:error instanceof DOMException&&error.name==="AbortError"?"Репетитор отвечает слишком долго. Попробуй ещё раз.":"Внутренняя ошибка репетитора."},500);
  }
});
