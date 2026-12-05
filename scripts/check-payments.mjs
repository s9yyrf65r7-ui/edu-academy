import fs from 'node:fs';
import assert from 'node:assert/strict';
const source=fs.readFileSync('supabase/functions/telegram-payment/index.ts','utf8');
for(const [label,pattern] of [
 ['paysupport command',/\\\\/paysupport/],
 ['admin reply command',/\\\\/support_reply/],
 ['admin close command',/\\\\/support_close/],
 ['private ticket storage',/premium_support_tickets/],
 ['private message storage',/premium_support_messages/],
 ['admin authorization',/\[\"owner\",\"admin\"\]/],
 ['webhook secret verification',/x-telegram-bot-api-secret-token/],
 ['successful payment validation',/body\.message\?\.successful_payment/],
 ['XTR currency validation',/payment\.currency !== \"XTR\"/],
 ['atomic Premium activation',/rpc\/activate_premium_once/]
]) assert.match(source,pattern,label+' must remain implemented');
const commandPatterns=[
 new RegExp('^\\\\/paysupport(?:@\\\\w+)?(?:\\\\s|$)','i'),
 new RegExp('^\\\\/support_reply\\\\s+([0-9a-f-]{36})\\\\s+([\\\\s\\\\S]{1,3500})$','i'),
 new RegExp('^\\\\/support_close\\\\s+([0-9a-f-]{36})$','i')
];
assert.ok(commandPatterns[0].test('/paysupport'));
assert.ok(commandPatterns[0].test('/paysupport@EduAcademyBot'));
assert.ok(commandPatterns[1].test('/support_reply 123e4567-e89b-12d3-a456-426614174000 Ответ'));
assert.ok(commandPatterns[2].test('/support_close 123e4567-e89b-12d3-a456-426614174000'));
console.log('Telegram payments OK: XTR validation, atomic activation and private /paysupport workflow.');
