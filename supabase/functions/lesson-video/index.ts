import { auditStatus, readObject } from "../_shared/guard.ts";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function response(data: unknown, status = 200) {
  auditStatus(status);
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

// No paid media in the public site. Only sign a file from this server-side catalogue.
const catalogue = new Map<number,string>([[2, "en/lesson-02"], [3, "en/lesson-03"], [4, "en/lesson-04"], [5, "en/lesson-05"]]);

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, {headers:corsHeaders});
  if (req.method !== "POST") return response({},405);
  try {
    const input = await readObject(req,12000);
    if (input.status !== 200) return response({},input.status);
    const {initData,lesson} = input.body;
    if (typeof initData !== "string" || !initData.trim()) return response({},401);
    const file = catalogue.get(lesson);
    if (!file) return response({},404);
    const base = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!base || !key) return response({},503);

    // Reuse the app's Telegram signature, session expiry, rate and plan checks.
    const check = await fetch(base+"/functions/v1/smart-handler",{
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({action:"status",initData}),
      signal:AbortSignal.timeout(10000),
    });
    if (!check.ok) return response({},[401,403,429].includes(check.status)?check.status:503);
    const plan = await check.json();
    if (plan?.success !== true) return response({},401);
    const remaining = plan.owner === true ? 3600 : Math.floor((Date.parse(plan.expires_at)-Date.now())/1000);
    if (plan.active !== true || !(remaining>0)) return response({premiumRequired:true});
    const expiresIn = Math.min(3600,remaining);
    async function sign(ext: "mp4" | "vtt"){
      const path = "/object/sign/edu-videos/"+file+"."+ext;
      const res = await fetch(base+"/storage/v1"+path,{
        method:"POST", headers:{apikey:key!,Authorization:"Bearer "+key,"Content-Type":"application/json"},
        body:JSON.stringify({expiresIn}),signal:AbortSignal.timeout(10000),
      });
      if(!res.ok) return null;
      const link = (await res.json()).signedURL;
      return typeof link==="string" && link.startsWith(path+"?token=") ? base+"/storage/v1"+link : null;
    }
    const [url,captions]=await Promise.all([sign("mp4"), sign("vtt").catch(()=>null)]);
    if(!url)return response({},503);
    return response({url,captions});
  } catch {
    return response({},503);
  }
});
