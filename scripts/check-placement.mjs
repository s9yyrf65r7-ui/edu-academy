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
const openLevels = [0, 1, 2, 3, 4];
for (const language of languages) {
  const open = banks.placementOpenQuestions[language];
  const bank = banks.placementQuestionBank[language];
  assert.ok(Array.isArray(open), language + ': open questions missing');
  assert.equal(open.length, 5, language + ': expected 5 additional open questions');
  assert.ok(Array.isArray(bank), language + ': placement bank missing');
  const mcq = bank.filter(q => !q.t);
  const embeddedOpen = bank.filter(q => q.t);
  const allOpen = [...embeddedOpen, ...open.map(q => ({ ...q, t: 1 }))];
  assert.ok(allOpen.length >= 5, language + ': insufficient open-answer candidates');
  assert.equal(mcq.length, 30, language + ': expected 30 multiple-choice candidates');
  const selectedOpen = openLevels.map(level => allOpen.find(q => q.l === level)).filter(Boolean);
  const selectedMcq = mcqLevels.map(level => mcq.find(q => q.l === level)).filter(Boolean);
  const all = [...selectedOpen, ...selectedMcq];
  assert.equal(selectedOpen.length, 5, language + ': expected five open questions across levels 0–4');
  assert.equal(selectedMcq.length, 5, language + ': expected five MCQs across levels 0, 1, 2, 4 and 5');
  assert.equal(all.length, 10, language + ': placement test must contain exactly ten questions');
  assert.ok(all.every(q => typeof q.q === 'string' && q.q.trim()), language + ': empty question');
  assert.ok(allOpen.every(q => Array.isArray(q.accept) && q.accept.length), language + ': open question without accepted answer');
  assert.ok(mcq.every(q => Array.isArray(q.o) && q.o.length >= 3 && Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length), language + ': invalid multiple choice');
  for (let level = 0; level < 6; level++) {
    assert.equal(mcq.filter(q => q.l === level).length, 5, language + ': each difficulty band must have 5 MCQ candidates');
    assert.ok(all.some(q => q.l === level), language + ': difficulty band ' + level + ' is not covered by the ten selected questions');
  }
}
assert.match(html, /data-action="start-placement"/, 'Placement button must expose delegated action');
assert.ok(html.includes('placementButton.onclick=()=>startPlacement()'), 'Placement button must have a direct click handler after rendering');
assert.ok(html.includes('window.startPlacement=startPlacement;'), 'Placement start function must be exposed to the page');
assert.ok(html.includes('const additionalOpen=open.map(q=>({...q,t:1}))') && html.includes('const authoredOpen=source.filter(q=>q.t)'), 'Open-answer candidate pool must include authored and supplemental questions');
assert.ok(html.includes('const balancedMultipleChoice=[0,1,2,4,5]') && html.includes('const balancedOpen=Array.from({length:5}'), 'Placement sampler must select five open and five multiple-choice questions');
assert.ok(html.includes('multipleChoiceCount!==5') && html.includes('source.length!==10'), 'Runtime must reject a placement test that is not exactly ten questions');

const scoringSource = html.slice(html.indexOf('function getPlacementLevelIndex('), html.indexOf('function finishPlacement()', html.indexOf('function getPlacementLevelIndex(')));
assert.ok(scoringSource.includes('const requiredRate=0.7') && scoringSource.includes('correct/answered'), 'Placement scoring must use cumulative 70% accuracy across difficulty bands');
const getIndex = new Function(scoringSource + '; return getPlacementLevelIndex;')();
const place = new Function(scoringSource + '; return placementLevel;')();
for(const language of languages){
  const levels=language==='zh'?['A0','HSK 1','HSK 2','HSK 3','HSK 4','HSK 5','HSK 6']:['A0','A1','A2','B1','B2','C1','C2'];
  assert.equal(place({levels},[{correct:1,total:2}]),'A0');
  for(let n=1;n<levels.length;n++)
    assert.equal(place({levels},Array.from({length:n},()=>({correct:2,total:2}))),levels[n],language);
}
assert.equal(getIndex([{total:2,correct:2},{total:2,correct:1},{total:2,correct:2},{total:1,correct:1},{total:2,correct:2},{total:1,correct:1}]), 5, 'A learner who reaches 70% cumulative accuracy should reach the highest level');
assert.equal(getIndex([{total:2,correct:2},{total:2,correct:0},{total:2,correct:2}]), 0, 'Cumulative accuracy below 70% must stop progression');
assert.equal(getIndex([{total:2,correct:1}]), 0, 'A learner below 70% in the first band must remain at the entry level');

console.log('Placement test OK: 5 languages, exactly 10 selected questions each (5 open + 5 MCQ), all six difficulty bands, cumulative 70% scoring.');
