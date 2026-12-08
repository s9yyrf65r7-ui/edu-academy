import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync('index.html', 'utf8');
const catalog = html.match(/const EDU_ACHIEVEMENTS=\[([\s\S]*?)\n\];/);
assert.ok(catalog, 'Achievement catalog missing');
const ids = [...catalog[1].matchAll(/id:'([^']+)'/g)].map(m => m[1]);
assert.equal(ids.length, 20, 'Expected 20 collectible achievement milestones');
assert.equal(new Set(ids).size, ids.length, 'Achievement IDs must be unique');
for (const fragment of [
  'id="achievements" class="edu-achievements-grid"',
  'function renderAchievementCards()',
  'function refreshAchievements()',
  "edu_achievements_initialized_v1",
  "edu_friends_count",
  "edu_battles_completed",
  "streak_100",
  "five_battles",
]) assert.ok(html.includes(fragment), 'Missing achievement feature: ' + fragment);
assert.ok(html.includes("if(typeof refreshAchievements==='function')refreshAchievements();"), 'Achievements must refresh after account state hydration');
assert.ok(html.includes("window.addEventListener('load',()=>{renderStats();renderLanguageCourses();if(typeof refreshAchievements==='function')refreshAchievements();},{once:true});"), 'Achievements must refresh after the learning engine has loaded');
console.log('Achievements OK: 20 collectible milestones connected to lessons, XP, streaks, friends and battles.');
