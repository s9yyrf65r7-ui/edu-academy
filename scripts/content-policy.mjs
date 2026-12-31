// Run with --write after editing the inline application script, then review the resulting policy.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';

const file='index.html', html=fs.readFileSync(file,'utf8');
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(inline.length,1);
const hash=createHash('sha256').update(inline[0][1].replace(/\r\n?/g,'\n')).digest('base64');
const sdk=html.match(/<script src="(https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@\d+\.\d+\.\d+\/dist\/umd\/supabase\.js)" integrity="sha384-[a-zA-Z0-9+/]{64}" crossorigin="anonymous">/);
assert.ok(sdk,'Use an exact Supabase SDK version and SHA-384 integrity.');
const project=html.match(/const SUPABASE_URL='(https:\/\/[a-z]+\.supabase\.co)'/)[1];
const policy=[
  "default-src 'self'", "base-uri 'none'", "object-src 'none'", "frame-src 'none'", "form-action 'none'",
  "script-src 'self' 'sha256-"+hash+"' https://telegram.org/js/telegram-web-app.js "+sdk[1],
  // Existing lesson and navigation controls use inline onclick attributes, not dynamic scripts.
  "script-src-attr 'unsafe-inline'", "style-src 'self' 'unsafe-inline'",
  "connect-src 'self' "+project+" https://commons.wikimedia.org https://en.wikipedia.org",
  "img-src 'self' data: blob: https:", "media-src 'self' blob: data: "+project+"/storage/v1/object/sign/edu-videos/", "font-src 'self' data:"
].join('; ');
const tag='<meta http-equiv="Content-Security-Policy" content="'+policy+'">';
if(process.argv.includes('--write')){
  fs.writeFileSync(file,html.replace(/<meta http-equiv="Content-Security-Policy" content="[^"]*">/,tag));
}else{
  assert.ok(html.includes(tag)&&html.indexOf(tag)<html.indexOf('<script'),'Refresh policy with node scripts/content-policy.mjs --write');
  assert.ok(html.includes('<meta name="referrer" content="no-referrer">'));
  console.log('Content policy and SDK pin OK');
}
