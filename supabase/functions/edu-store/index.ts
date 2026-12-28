import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { auditStatus, boundedBody, allowBurst, validAvatar } from "../_shared/guard.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function reply(data: unknown, status = 200) {
  auditStatus(status);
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
  const hash = params.get("hash");
  const authDate = Number(params.get("auth_date"));
  const now = Date.now() / 1000;
  if (!hash || !authDate || now - authDate > 3600 || authDate > now + 60) return null;
  params.delete("hash");
  const check = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => key + "=" + value)
    .join("\n");
  const encoder = new TextEncoder();
  const webKey = await crypto.subtle.importKey(
    "raw", encoder.encode("WebAppData"),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const secret = await crypto.subtle.sign("HMAC", webKey, encoder.encode(botToken));
  const signKey = await crypto.subtle.importKey(
    "raw", secret, { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", signKey, encoder.encode(check));
  const calculated = [...new Uint8Array(signature)]
    .map(byte => byte.toString(16).padStart(2, "0")).join("");
  if (!constantTimeEqual(calculated, hash)) return null;
  try {
    const user = JSON.parse(params.get("user") || "{}");
    return user.id ? user : null;
  } catch {
    return null;
  }
}

async function db(path: string, options: RequestInit = {}) {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) throw new Error("Server database configuration missing");
  const response = await fetch(url + "/rest/v1/" + path, {
    ...options,
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const body = await response.text();
  if (!response.ok) {
    console.error("EDU Store database error:", response.status);
    throw new Error("Не удалось связаться с магазином. Попробуй ещё раз.");
  }
  return body ? JSON.parse(body) : null;
}

// Use only the verified caller's path. Never sign a URL supplied by the app or a profile row.
async function privateAvatar(telegramId: string) {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return null;
  const path = "/edu-avatars/" + encodeURIComponent(telegramId) + "/avatar.jpg";
  try {
    const res = await fetch(url + "/storage/v1/object/sign" + path, {
      method: "POST",
      headers: { apikey:key, Authorization:"Bearer "+key, "Content-Type":"application/json" },
      body: JSON.stringify({expiresIn:3600}),
    });
    if (!res.ok) return null;
    const link = (await res.json()).signedURL;
    return typeof link === "string" && link.startsWith("/object/sign"+path+"?token=")
      ? url + "/storage/v1" + link : null;
  } catch { return null; }
}

async function storeState(telegramId: string, withAvatar = false) {
  const id = encodeURIComponent(telegramId);
  const [profiles, catalog, inventory] = await Promise.all([
    db("learning_profiles?telegram_id=eq." + id + "&select=store_xp_balance,avatar_url&limit=1"),
    db("edu_store_catalog?active=eq.true&select=item_id,name,description,category,slot,rarity,price_xp,preview,sort_order,season_name,available_until&order=sort_order.asc"),
    db("edu_store_inventory?telegram_id=eq." + id + "&select=item_id,purchased_at,equipped&order=purchased_at.desc"),
  ]);
  const ref = profiles?.[0]?.avatar_url;
  const custom = ref === "private:avatar" || String(ref || "").includes("/edu-avatars/" + id + "/avatar.jpg");
  return {
    success: true,
    ...(withAvatar ? {avatarUrl: custom ? await privateAvatar(telegramId) : null} : {}),
    balance: Number(profiles?.[0]?.store_xp_balance || 0),
    catalog: catalog || [],
    inventory: inventory || [],
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ success: false, error: "Используй POST." }, 405);

  try {
    const contentLength = Number(req.headers.get("content-length") || 0);
    if (contentLength > 2200000) return reply({ success: false, error: "Запрос слишком большой." }, 413);
    const input = await boundedBody(req, 2200000);
    if (!input) return reply({ success:false, error:"Request too large" },413);
    let body;
    try { body = JSON.parse(new TextDecoder().decode(input)); }
    catch { return reply({success:false,error:"Invalid JSON"},400); }
    if (!body || typeof body !== "object" || typeof body.initData !== "string") return reply({success:false,error:"Telegram session required"},401);
    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    if (!botToken) return reply({ success: false, error: "Сервис магазина временно недоступен." }, 503);
    const user = await verifyTelegram(String(body?.initData || ""), botToken);
    if (!user?.id) return reply({ success: false, error: "Сессия Telegram истекла. Перезапусти приложение." }, 401);

    const telegramId = String(user.id);
    if (!allowBurst("store:"+telegramId,60) ||
        (body.action === "avatar_upload" && !allowBurst("avatar:"+telegramId,10))) {
      return reply({success:false,error:"Слишком частые запросы. Подожди минуту."},429);
    }
    await db("learning_profiles?on_conflict=telegram_id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ telegram_id: telegramId }),
    });

    const action = String(body.action || "catalog");
    if (action === "catalog") return reply(await storeState(telegramId,true));

    if (action === "avatar_upload") {
      const image = String(body.image || "");
      const match = image.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
      if (!match || match[1].length > 2100000) return reply({ success: false, error: "Некорректное или слишком большое изображение." }, 400);
      let bytes: Uint8Array<ArrayBuffer>;
      try {
        const binary = atob(match[1]);
        bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      } catch {
        return reply({ success: false, error: "Не удалось прочитать изображение." }, 400);
      }
      if (!validAvatar(bytes)) {
        return reply({ success: false, error: "Некорректное изображение или превышен лимит 1.5 МБ." }, 400);
      }
      const storageUrl = Deno.env.get("SUPABASE_URL");
      const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
      if (!storageUrl || !serviceKey) return reply({ success: false, error: "Хранилище временно недоступно." }, 503);
      const objectPath = encodeURIComponent(telegramId) + "/avatar.jpg";
      const upload = await fetch(storageUrl + "/storage/v1/object/edu-avatars/" + objectPath, {
        method: "POST",
        headers: {
          apikey: serviceKey,
          Authorization: "Bearer " + serviceKey,
          "Content-Type": "image/jpeg",
          "Cache-Control": "private, no-store",
          "x-upsert": "true",
        },
        body: bytes,
      });
      if (!upload.ok) {
        console.error("EDU avatar upload failed:", upload.status);
        return reply({ success: false, error: "Не удалось сохранить изображение. Попробуй ещё раз." }, 502);
      }
      const avatarUrl = await privateAvatar(telegramId);
      if (!avatarUrl) return reply({success:false,error:"Не удалось открыть фото. Повтори загрузку."},502);
      await db("learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId), {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ avatar_url: "private:avatar" }),
      });
      return reply({ success: true, avatarUrl });
    }

    if (action === "avatar_remove") {
      const storageUrl = Deno.env.get("SUPABASE_URL");
      const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
      if (!storageUrl || !serviceKey) return reply({success:false,error:"Хранилище временно недоступно."},503);
      const objectPath = encodeURIComponent(telegramId) + "/avatar.jpg";
      const removal = await fetch(storageUrl + "/storage/v1/object/edu-avatars/" + objectPath, {
        method: "DELETE",
        headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey },
      });
      if (!removal.ok && removal.status !== 404) return reply({success:false,error:"Не удалось удалить фото."},502);
      await db("learning_profiles?telegram_id=eq." + encodeURIComponent(telegramId), {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ avatar_url: null }),
      });
      return reply({ success: true });
    }

    const itemId = String(body.itemId || "");
    if (!/^[a-z0-9_]{3,80}$/.test(itemId)) {
      return reply({ success: false, error: "Некорректный предмет." }, 400);
    }

    if (action === "buy") {
      const result = await db("rpc/purchase_edu_store_item", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: telegramId, p_item_id: itemId }),
      });
      if (!result?.success) return reply(result || { success: false, error: "Покупка не выполнена." });
      return reply({ ...result, ...(await storeState(telegramId)) });
    }

    if (action === "equip") {
      const result = await db("rpc/equip_edu_store_item", {
        method: "POST",
        body: JSON.stringify({ p_telegram_id: telegramId, p_item_id: itemId }),
      });
      if (!result?.success) return reply(result || { success: false, error: "Не удалось применить предмет." });
      return reply({ ...result, ...(await storeState(telegramId)) });
    }

    return reply({ success: false, error: "Неизвестное действие." }, 400);
  } catch (error) {
    console.error("edu-store:", error instanceof Error ? error.name : "failure");
    return reply({
      success: false,
      error: "Ошибка магазина. Попробуй позже.",
    }, 500);
  }
});
