import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync('index.html', 'utf8');
const start = html.indexOf('const placementQuestionBank={');
const end = html.indexOf('let placementQuestions=[]', start);
assert.ok(start >= 0 && end > start, 'Placement question banks must exist');
const source = html.slice(start, end);
const banks = new Function(source + '; return { placementQuestionBank, placementOpenQuestions };')();
const languages = ['en', 'de', 'es', 'fr', 'zh'];
assert.ok(!banks.placementQuestionBank.es.some(q => /\\b(?:je|il|elle|nous|vous|j['’])/i.test(q.q)), 'Spanish placement bank contains French questions');
assert.ok(!banks.placementQuestionBank.fr.some(q => /\\b(?:yo|nosotros|ella|usted|tuviera|de ahí que|no bien)/i.test(q.q)), 'French placement bank contains Spanish questions');
const mcqLevels = [0, 1, 2, 4, 5];
for (const language of languages) {
  const open = banks.placementOpenQuestions[language];
  const mcq = banks.placementQuestionBank[language];
  assert.ok(Array.isArray(open), language + ': open questions missing');
  assert.equal(open.length, 5, language + ': expected exactly 5 open questions');
  assert.ok(Array.isArray(mcq), language + ': MCQ bank missing');
  const selected = mcqLevels.map(level => mcq.find(q => q.l === level && !q.t)).filter(Boolean);
  assert.equal(selected.length, 5, language + ': expected 5 MCQ levels');
  const all = [...open, ...selected];
  assert.equal(all.length, 10, language + ': expected exactly 10 questions');
  assert.ok(all.every(q => typeof q.q === 'string' && q.q.trim()), language + ': empty question');
  assert.ok(open.every(q => Array.isArray(q.accept) && q.accept.length), language + ': open question without accepted answer');
  assert.ok(selected.every(q => Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length), language + ': invalid multiple choice');
}
assert.match(html, /data-action="start-placement"/, 'Placement button must expose delegated action');
assert.ok(html.includes('placementButton.onclick=()=>startPlacement()'), 'Placement button must have a direct click handler after rendering');
assert.ok(html.includes('window.startPlacement=startPlacement;'), 'Placement start function must be exposed to the page');
assert.ok(html.includes('const chosenOpen=open.map(q=>({...q,t:1}))'), 'Open-answer questions must render text inputs');

const scoringSource = html.slice(html.indexOf('function getPlacementLevelIndex('), html.indexOf('function finishPlacement()', html.indexOf('function getPlacementLevelIndex(')));
assert.ok(scoringSource.includes('const requiredRate=block.total===1?1:0.5'), 'Placement scoring must account for the small number of questions per band');
const getIndex = new Function(scoringSource + '; return getPlacementLevelIndex;')();
assert.equal(getIndex([{total:2,rate:0.5},{total:2,rate:0.5},{total:2,rate:0.5},{total:1,rate:1},{total:2,rate:0.5},{total:1,rate:1}]), 5, 'A learner who passes every band should reach the highest level');
assert.equal(getIndex([{total:2,rate:0.5},{total:2,rate:0.5},{total:2,rate:0},{total:1,rate:0},{total:2,rate:0},{total:1,rate:0}]), 1, 'A failed band must stop progression');

console.log('Placement test OK: 5 languages, 10 questions each, 5 open + 5 multiple-choice.');
