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
  const bank = banks.placementQuestionBank[language];
  assert.ok(Array.isArray(open), language + ': open questions missing');
  assert.equal(open.length, 5, language + ': expected 5 additional open questions');
  assert.ok(Array.isArray(bank), language + ': placement bank missing');
  const mcq = bank.filter(q => !q.t);
  const embeddedOpen = bank.filter(q => q.t);
  const allOpen = [...embeddedOpen, ...open.map(q => ({ ...q, t: 1 }))];
  const expectedOpen = language === 'en' ? 18 : 5;
  assert.equal(mcq.length, 30, language + ': expected 30 multiple-choice questions');
  assert.equal(allOpen.length, expectedOpen, language + ': unexpected open-answer question count');
  const all = [...allOpen, ...mcq];
  assert.equal(all.length, 30 + expectedOpen, language + ': incorrect total placement question count');
  assert.ok(all.every(q => typeof q.q === 'string' && q.q.trim()), language + ': empty question');
  assert.ok(allOpen.every(q => Array.isArray(q.accept) && q.accept.length), language + ': open question without accepted answer');
  assert.ok(mcq.every(q => Array.isArray(q.o) && q.o.length >= 3 && Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length), language + ': invalid multiple choice');
  for (let level = 0; level < 6; level++) {
    assert.equal(mcq.filter(q => q.l === level).length, 5, language + ': each difficulty band must have 5 MCQs');
    assert.ok(all.some(q => q.l === level), language + ': difficulty band ' + level + ' is not covered');
  }
}
assert.match(html, /data-action="start-placement"/, 'Placement button must expose delegated action');
assert.ok(html.includes('placementButton.onclick=()=>startPlacement()'), 'Placement button must have a direct click handler after rendering');
assert.ok(html.includes('window.startPlacement=startPlacement;'), 'Placement start function must be exposed to the page');
assert.ok(html.includes('const additionalOpen=open.map(q=>({...q,t:1}))') && html.includes('const authoredOpen=source.filter(q=>q.t)'), 'All authored open-answer questions must be included as text inputs');

const scoringSource = html.slice(html.indexOf('function getPlacementLevelIndex('), html.indexOf('function finishPlacement()', html.indexOf('function getPlacementLevelIndex(')));
assert.ok(scoringSource.includes('const requiredRate=0.7'), 'Placement scoring must require at least 70% in every difficulty band');
const getIndex = new Function(scoringSource + '; return getPlacementLevelIndex;')();
assert.equal(getIndex([{total:6,rate:5/6},{total:8,rate:6/8},{total:8,rate:6/8},{total:8,rate:6/8},{total:8,rate:6/8},{total:5,rate:4/5}]), 5, 'A learner who reaches 70% in every band should reach the highest level');
assert.equal(getIndex([{total:6,rate:5/6},{total:8,rate:5/8},{total:8,rate:8/8},{total:8,rate:8/8},{total:8,rate:8/8},{total:5,rate:5/5}]), 0, 'A failed band must stop progression');
assert.equal(getIndex([{total:6,rate:4/6},{total:8,rate:8/8},{total:8,rate:8/8},{total:8,rate:8/8},{total:8,rate:8/8},{total:5,rate:5/5}]), 0, 'A learner below 70% in the first band must remain at the entry level');

console.log('Placement test OK: 5 languages, 35–48 questions each, all six difficulty bands, 30 MCQs and open answers.');
