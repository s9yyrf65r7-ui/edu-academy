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
  if(req.method==="OPTIONS")return new Response("ok",{headers:corsHeaders});
  if(req.method!=="POST")return reply({success:false,error:"POST required"},405);
  try{
    const contentLength=Number(req.headers.get("content-length")||0);
    if(contentLength>24000)return reply({success:false,error:"Запрос слишком большой."},413);
    const rawBody=await req.text();
    if(rawBody.length>24000)return reply({success:false,error:"Запрос слишком большой."},413);
    const body=JSON.parse(rawBody);
    const botToken=Deno.env.get("TELEGRAM_BOT_TOKEN");
    if(!botToken)return reply({success:false,error:"Telegram bot is not configured"},503);
    const user=await verifyTelegram(String(body?.initData||""),botToken);
    if(!user?.id)return reply({success:false,error:"Telegram session is invalid or expired"},401);
    const telegramId=String(user.id);
    if(!allowed(telegramId))return reply({success:false,error:"Слишком много сообщений. Подожди минуту и попробуй снова."},429);
    const message=typeof body?.message==="string"?body.message.trim():"";
    if(!message||message.length>1600)return reply({success:false,error:"Сообщение должно содержать от 1 до 1600 символов."},400);
    const apiKey=Deno.env.get("OPENAI_API_KEY");
    if(!apiKey)return reply({success:false,error:"OPENAI_API_KEY is not configured"},503);
    const quotaAllowed=await consumePersistentQuota(telegramId);
    if(!quotaAllowed)return reply({success:false,error:"Достигнут лимит AI: не более 60 сообщений в день и 12 в минуту. Попробуй позже."},429);
    const model=Deno.env.get("OPENAI_MODEL")||"gpt-6-luna";
    const context=body?.context&&typeof body.context==="object"?body.context:{};
    const language=String(context.language||"en").slice(0,8);
    const level=String(context.level||"A1").slice(0,20);
    const langNames:Record<string,string>={en:"английский",de:"немецкий",es:"испанский",fr:"французский",zh:"китайский"};
    const instructions=[
      "Ты — EDU AI, внимательный и методически сильный персональный преподаватель иностранных языков в приложении EDU Academy.",
      "Основной язык объяснений — русский. Изучаемый язык: "+(langNames[language]||"английский")+". Уровень ученика: "+level+".",
      "Объясняй доступно, последовательно и без снисходительности. Для новичка используй короткие фразы, простые слова и конкретные примеры.",
      "При исправлении ошибки: сначала покажи корректный вариант, затем кратко объясни причину, затем предложи одно короткое упражнение.",
      "Не выдавай ответ к учебному заданию без объяснения, если ученик просит помощи; сначала дай наводящий вопрос или подсказку.",
      "В разговорной практике общайся на изучаемом языке на уровне ученика, а сложные пояснения давай по-русски.",
      "Не придумывай правила и исключения. Если контекста недостаточно, задай уточняющий вопрос.",
      "Не утверждай, что видишь точную историю курса или личные данные: тебе доступны только переданные контекстные сведения.",
      "Отвечай структурированно, но кратко. Не перегружай ученика."
    ].join("\n");
    const history=cleanHistory(body?.history);
    if(history.length===0||history[history.length-1].role!=="user"||history[history.length-1].content!==message){
      history.push({role:"user",content:message});
    }
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),35_000);
    let response:Response;
    try{
      response=await fetch("https://api.openai.com/v1/responses",{
        method:"POST",
        headers:{"Authorization":"Bearer "+apiKey,"Content-Type":"application/json"},
        body:JSON.stringify({model,instructions,input:history,store:false,max_output_tokens:700}),
        signal:controller.signal
      });
    }finally{clearTimeout(timeout);}
    if(!response.ok){
      const detail=await response.text();
      console.error("OpenAI API error",response.status,detail.slice(0,500));
      return reply({success:false,error:response.status===429?"Сейчас высокая нагрузка. Попробуй немного позже.":"AI-провайдер временно недоступен. Попробуй позже."},502);
    }
    const data=await response.json();
    const text=extractText(data);
    if(!text)return reply({success:false,error:"Не удалось получить текстовый ответ. Попробуй переформулировать вопрос."},502);
    return reply({success:true,reply:text,model});
  }catch(error){
    console.error("ai-tutor error",error);
    return reply({success:false,error:error instanceof DOMException&&error.name==="AbortError"?"Репетитор отвечает слишком долго. Попробуй ещё раз.":"Внутренняя ошибка репетитора."},500);
  }
});
