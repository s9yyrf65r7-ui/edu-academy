// Short bursts per verified Telegram account and warm worker. Persistent quotas remain in Postgres.
const buckets = new Map<string, { until: number; count: number }>();
export function allowBurst(key: string, limit: number, now = Date.now()) {
  let slot = buckets.get(key);
  if (!slot || slot.until <= now) {
    if (buckets.size >= 4096) {
      for (const [k,v] of buckets) if (v.until <= now) buckets.delete(k);
      if (buckets.size >= 4096) buckets.delete(buckets.keys().next().value!);
    }
    slot = { until: now + 60_000, count: 0 };
    buckets.set(key, slot);
  }
  return ++slot.count <= limit;
}

// No body, URL, IP, Telegram identifier, initData or user-provided strings go into these events.
const denials = new Map<number, { minute: number; count: number }>();
export function auditStatus(status: number) {
  if (![401,403,413,415,429].includes(status)) return;
  const minute = Math.floor(Date.now()/60_000);
  let slot = denials.get(status);
  if (!slot || slot.minute !== minute) {
    slot = {minute,count:0};
    denials.set(status,slot);
  }
  const count = ++slot.count;
  if (count === 1 || count === 5 || count % 50 === 0) {
    console.warn(JSON.stringify({event:"edu_access_denied",status,minute,count}));
  }
}

// Bound actual bytes before parsing, including requests without Content-Length.
export async function boundedBody(req: Request, limit: number) {
  const reader = req.body?.getReader();
  if (!reader) return new Uint8Array(0);
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const {value,done} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel().catch(()=>{});
        return null;
      }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const out = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { out.set(chunk,offset); offset += chunk.byteLength; }
  return out;
}

// Enforce a byte budget on both fixed-length and streaming JSON requests.
export async function readObject(req: Request, limit: number) {
  if (Number(req.headers.get("content-length")) > limit) return {status:413} as const;
  const bytes = await boundedBody(req,limit);
  if (!bytes) return {status:413} as const;
  try {
    const body = JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
    if (body && typeof body === "object" && !Array.isArray(body)) return {status:200,body} as const;
  } catch { /* Do not include parse errors or input in the response. */ }
  return {status:400} as const;
}

// Only accept browser recording containers. Pick a server filename, ignoring any client filename.
export async function voiceExtension(file: File) {
  const mime = file.type.split(";")[0].trim().toLowerCase();
  const b = new Uint8Array(await file.slice(0, 64).arrayBuffer());
  const tag = (offset: number, value: string) => value.split("").every((ch,i)=>b[offset+i]===ch.charCodeAt(0));
  if (b.length < 16) return null;
  if (mime === "audio/webm" && b[0]===0x1a && b[1]===0x45 && b[2]===0xdf && b[3]===0xa3 &&
      new TextDecoder().decode(b).includes("webm")) return "webm";
  if (["audio/mp4","audio/x-m4a","audio/m4a"].includes(mime) && tag(4,"ftyp")) return "m4a";
  if (["audio/wav","audio/x-wav"].includes(mime) && file.size>44 && tag(0,"RIFF") && tag(8,"WAVE")) return "wav";
  if (mime==="audio/ogg" && tag(0,"OggS")) return "ogg";
  return null;
}

// Canvas emits a baseline JPEG, usually with JFIF metadata. Verify the frame size before storage.
export function validAvatar(b: Uint8Array) {
  const u16 = (i: number)=>b[i]*256+b[i+1];
  if (b.length<32 || b.length>1572864 || u16(0)!==0xffd8 || u16(b.length-2)!==0xffd9) return false;
  let frame = false;
  for (let i=2; i+4<b.length-2;) {
    if (b[i++]!==0xff) return false;
    while(b[i]===0xff) i++;
    const marker=b[i++], len=u16(i);
    if (!Number.isInteger(len) || len<2 || i+len>b.length-2) return false;
    if (marker===0xda) return frame && len>=6 && i+len<b.length-2;
    if (marker===0xc0 || marker===0xc2) {
      if (frame || len<11 || b[i+2]!==8) return false;
      const h=u16(i+3),w=u16(i+5);
      if (!w || !h || w>512 || h>512) return false;
      frame=true;
    } else if (!(marker>=0xe0 && marker<=0xef) && ![0xfe,0xc4,0xdb,0xdd].includes(marker)) return false;
    i+=len;
  }
  return false;
}
