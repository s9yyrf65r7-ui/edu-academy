import fs from 'node:fs';
import assert from 'node:assert/strict';

const clientFiles = [
  'index.html',
  'case-studies.js',
  'study-model.js',
  'practice-core.js',
  'practice-sync.js',
  'situations.js',
  'study.js',
  'support.js',
  'dashboard.js',
  'tutor.js',
  'tutor-audio.js',
  'education-engine.js',
  'lesson-audio.js',
  'edu-quality-system.js',
  'edu-speaking-and-skills.js',
  'english-a1-curriculum.js',
  'multilingual-curriculum.js'
];
const forbidden = [
  ['Supabase service-role secret name', /SUPABASE_SERVICE_ROLE_KEY/i],
  ['Telegram bot token secret name', /TELEGRAM_BOT_TOKEN/i],
  ['Telegram webhook secret name', /TELEGRAM_WEBHOOK_SECRET/i],
  ['FlintBeam API secret name', /FLINTBEAM_API_KEY/i],
  ['FlintBeam live key value', /sk-live-[A-Za-z0-9_-]{20,}/i],
  ['OpenAI project key value', /sk-proj-[A-Za-z0-9_-]{20,}/i],
  ['Supabase secret key value', /sb_secret_[A-Za-z0-9_-]{20,}/i],
  ['Telegram bot token value', /bot\d{6,}:[A-Za-z0-9_-]{20,}/i]
];

for (const file of clientFiles) {
  const source = fs.readFileSync(file, 'utf8');
  for (const [label, pattern] of forbidden) {
    assert.equal(pattern.test(source), false, file + ' contains ' + label);
  }
}
console.log('Client secret scan OK: no server credentials or provider keys in public app files.');
