import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync('education-engine.js', 'utf8');
const index = source.indexOf('function applyServerLearningStats(data)');
const end = source.indexOf('async function syncLearningState()', index);
assert.ok(index >= 0 && end > index, 'Server learning stats synchronizer missing');
const syncSource = source.slice(index, end);
const storage = new Map([
  ['edu_xp', '40'],
  ['edu_streak', '9'],
  ['edu_last_visit', '2026-12-04'],
  ['edu_completed', '[]']
]);
const applied = [];
const sandbox = {
  localStorage: {
    getItem: key => storage.has(key) ? storage.get(key) : null,
    setItem: (key, value) => storage.set(key, String(value)),
    removeItem: key => storage.delete(key)
  },
  EDU: { gamification: { applyServerState: state => applied.push(state) } }
};
const applyServerLearningStats = vm.runInNewContext(syncSource + '\napplyServerLearningStats;', sandbox);
applyServerLearningStats({ profile: { xp: 10, current_streak: 2 }, completed_stages: 1 });
assert.equal(storage.get('edu_xp'), '10', 'Client-side XP must not override the authoritative server balance');
assert.equal(storage.get('edu_streak'), '2', 'Server streak must replace stale local streak');
assert.equal(applied[0].xp, 10, 'Gamification state must receive authoritative XP');

const marker = "const GAME_KEY = 'edu_gamification_v2';";
const gameStart = source.lastIndexOf('(function () {', source.indexOf(marker));
const gameEnd = source.indexOf('})();', source.indexOf(marker)) + 5;
assert.ok(gameStart >= 0 && gameEnd > gameStart, 'Gamification module missing');
const gameStorage = new Map([['edu_gamification_v2', JSON.stringify({ xp: 40, totalLessons: 2, streak: 9, bestStreak: 9, lastActiveDate: '2026-12-04', goal: 20, activity: {}, awarded: {}, level: 1 })]]);
const gameSandbox = { window: { EDU: {} }, localStorage: {
  getItem: key => gameStorage.has(key) ? gameStorage.get(key) : null,
  setItem: (key, value) => gameStorage.set(key, String(value))
}, Date };
vm.runInNewContext(source.slice(gameStart, gameEnd), gameSandbox);
gameSandbox.window.EDU.gamification.applyServerState({ xp: 10, streak: 2, totalLessons: 1 });
assert.equal(gameSandbox.window.EDU.gamification.getStats().xp, 10, 'Gamification must not max-merge stale client XP');

const trackStart = source.indexOf('function trackLesson(id, accuracy, serverResult)');
const trackEnd = source.indexOf('function renderProgressHub()', trackStart);
assert.ok(trackStart >= 0 && trackEnd > trackStart, 'Server-aware lesson tracker missing');
const trackSource = source.slice(trackStart, trackEnd);
assert.ok(trackSource.includes('const result = serverResult') && trackSource.includes('recordLessonCompletion'), 'Server result must bypass client-side lesson XP');
assert.match(trackSource, /recordLessonCompletion/);
const stageHandler = source.slice(source.indexOf('function openEngineStage'), source.indexOf('function install()', source.indexOf('function openEngineStage')));
assert.ok(stageHandler.includes('serverResult.xp_awarded'), 'Server-awarded XP must drive quest rewards');
assert.ok(stageHandler.includes('await syncLearningState()'), 'Server activity and streak must refresh after a completed stage');
console.log('Progress sync OK: server XP/streak are authoritative; client does not award duplicate XP for server stages.');
