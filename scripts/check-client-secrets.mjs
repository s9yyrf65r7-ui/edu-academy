import fs from 'node:fs';
import assert from 'node:assert/strict';

import {execFileSync} from 'node:child_process';
const tracked=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const clientFiles=tracked.filter(f=>!f.startsWith('supabase/')&& !f.startsWith('scripts/')&&/\.(?:html?|js|mjs|css|svg|json)$/i.test(f));
assert.ok(clientFiles.includes('index.html'));
for(const f of tracked){
  assert.ok(!/(^|\/)\.env(?:$|\.(?!example$))|\.(pem|key|p12|pfx)$|(^|\/)\.npmrc$/i.test(f),'Private configuration may not be tracked');
}
const forbidden = [
  ['Supabase service-role secret name', /SUPABASE_SERVICE_ROLE_KEY/i],
  ['Telegram bot token secret name', /TELEGRAM_BOT_TOKEN/i],
  ['Telegram webhook secret name', /TELEGRAM_WEBHOOK_SECRET/i],
  ['FlintBeam API secret name', /FLINTBEAM_API_KEY/i],
  ['FlintBeam live key value', /sk-live-[A-Za-z0-9_-]{20,}/i],
  ['OpenAI project key value', /sk-proj-[A-Za-z0-9_-]{20,}/i],
  ['Supabase secret key value', /sb_secret_[A-Za-z0-9_-]{20,}/i],
  ['Telegram bot token value', /\b(?:bot)?\d{6,}:[A-Za-z0-9_-]{20,}/i],
  ['Private key material',/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ['GitHub token',/\b(?:gh[pousr]_|github_pat_)[a-zA-Z0-9_]{30,}/],
  ['Database connection string',/postgres(?:ql)?:\/\/[^\s/]+:[^\s/]+@/i]
];

for (const file of clientFiles) {
  const source = fs.readFileSync(file, 'utf8');
  for (const [label, pattern] of forbidden) {
    assert.equal(pattern.test(source), false, file + ' contains ' + label);
  }
}
console.log('Client secret scan OK: no server credentials or provider keys in public app files.');
