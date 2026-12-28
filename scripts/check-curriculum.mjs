import './check-study.mjs';
import './check-practice.mjs';
import './check-learning.mjs';
import {courseFiles} from './build-learning.mjs';
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const window = { EDU: {} };
const context = { window, console };
for (const filename of courseFiles) vm.runInNewContext(fs.readFileSync(filename,'utf8'), context, {filename});

const catalog = window.EDU.authoredCurriculum;
assert.ok(catalog && typeof catalog.getCourse === 'function', 'Authored curriculum registry did not initialize');
const courses = ['en','de','es','fr','zh'].flatMap(lang =>
  (lang==='zh' ? [1,2,3,4,5,6].map(n=>'HSK '+n) : lang==='en' ? ['A0','A1','A2','B1','B2','C1','C2'] : ['A1','A2','B1','B2','C1','C2']).map(level=>[lang,level]));
const normalize = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase().replace(/[^\p{L}\p{N}\s']/gu, '').replace(/\s+/g, ' ').trim();
const sortTokens = (value, language) => language === 'zh' ? [...normalize(value).replace(/\s+/g, '')].sort().join('|') : normalize(value).split(' ').filter(Boolean).sort().join('|');
let unitCount = 0, exerciseCount = 0, listeningCount = 0;
const englishA1 = catalog.getCourse('en', 'A1');
assert.equal(englishA1.length, 40, 'English A1 must contain all 40 authored units');
englishA1.forEach((unit, index) => {
  assert.ok(unit.lessonGuide && unit.lessonGuide.goal, 'English A1 unit ' + (index + 1) + ' needs a beginner lesson guide');
  assert.ok(Array.isArray(unit.lessonGuide.sections) && unit.lessonGuide.sections.length >= 2, 'English A1 unit ' + (index + 1) + ' needs structured theory sections');
  assert.ok(unit.lessonGuide.sections.every(section => section.title && section.body && Array.isArray(section.examples) && section.examples.length), 'English A1 unit ' + (index + 1) + ' needs explanations and examples');
  assert.ok(Array.isArray(unit.lessonGuide.mistakes) && unit.lessonGuide.mistakes.length, 'English A1 unit ' + (index + 1) + ' needs common mistake guidance');
});
const englishMasteryLevels = ['A1','A2','B1','B2','C1','C2'];
for (const level of englishMasteryLevels) {
  const units = catalog.getCourse('en', level);
  assert.ok(Array.isArray(units) && units.length >= 5, 'English Mastery ' + level + ' course must exist');
  units.forEach((unit, index) => {
    const plan = unit.learningStructure;
    const label = 'English ' + level + ' unit ' + (index + 1);
    assert.ok(plan && plan.why && plan.objective && plan.outcome, label + ': explain the purpose and practical outcome');
    assert.ok(Array.isArray(plan.successCriteria) && plan.successCriteria.length >= 3, label + ': add clear mastery criteria');
    assert.ok(Array.isArray(plan.sequence) && plan.sequence.map(s=>s.id).join(',') === 'learn,practice,challenge', label + ': add a complete learning sequence');
    assert.ok(plan.sequence.every((phase, phaseIndex) => phase.order === phaseIndex + 1 && phase.itemCount > 0), label + ': sequence must be ordered and backed by real content');
    assert.ok(unit.exercises.every(exercise => exercise.learningPurpose), label + ': every exercise must explain why it exists');
  });
}


for (const [language, levels] of Object.entries(catalog)) {
  if (!levels || typeof levels !== 'object') continue;
  for (const [level, units] of Object.entries(levels)) {
    if (!Array.isArray(units)) continue;
    units.forEach((unit, index) => {
      assert.ok(unit.lessonGuide && unit.lessonGuide.goal, language + ' ' + level + ' unit ' + (index + 1) + ': missing textbook guide');
      assert.ok(unit.learningStructure && unit.learningStructure.objective, language + ' ' + level + ' unit ' + (index + 1) + ': missing structured lesson objective');
      assert.ok(Array.isArray(unit.learningStructure.sequence) && unit.learningStructure.sequence.length >= 3, language + ' ' + level + ' unit ' + (index + 1) + ': lesson sequence must contain at least three real learning blocks');
      assert.ok(unit.learningStructure.sequence.every((section, sectionIndex) => section.order === sectionIndex + 1 && section.title && section.description && section.itemCount > 0), language + ' ' + level + ' unit ' + (index + 1) + ': learning blocks must be ordered and backed by content');
      assert.ok(unit.learningStructure.review && unit.learningStructure.review.itemCount === unit.exercises.length, language + ' ' + level + ' unit ' + (index + 1) + ': review must include the complete authored exercise bank');
      assert.ok(unit.writingTask && unit.writingTask.instruction && unit.writingTask.targetWords >= (level==='A0'?1:12), language + ' ' + level + ' unit ' + (index + 1) + ': missing level-appropriate writing assignment');
      assert.ok(unit.writingTask.modelAnswer && unit.writingTask.checklist.length >= (level==='A0'?2:3), language + ' ' + level + ' unit ' + (index + 1) + ': writing assignment needs a model and self-check rubric');
      assert.ok(unit.learningStructure.sequence.some(section => section.id === 'challenge') && unit.canDo===unit.writingTask.instruction, language + ' ' + level + ' unit ' + (index + 1) + ': writing must be part of the learning sequence');
      assert.ok(Array.isArray(unit.lessonGuide.sections) && unit.lessonGuide.sections.length >= 1, language + ' ' + level + ' unit ' + (index + 1) + ': missing theory sections');
      assert.ok(unit.lessonGuide.sections.every(section => section.title && section.body && Array.isArray(section.examples) && section.examples.length), language + ' ' + level + ' unit ' + (index + 1) + ': theory needs examples');
      assert.ok(Array.isArray(unit.lessonGuide.mistakes) && unit.lessonGuide.mistakes.length, language + ' ' + level + ' unit ' + (index + 1) + ': missing common mistakes');
    });
  }
}
const a2Courses = [['de','A2'],['es','A2'],['fr','A2'],['zh','HSK 2']];
for (const [language, level] of a2Courses) {
  const units = catalog.getCourse(language, level);
  assert.ok(Array.isArray(units) && units.length >= 5, language + ' ' + level + ': A2 course is missing');
}
const duplicatePrompts = [];

for (const [language, level] of courses) {
  const units = catalog.getCourse(language, level);
  assert.ok(Array.isArray(units) && units.length >= 5, language + ' ' + level + ': course is missing or too short');
  const seenAudio = new Set();
  units.forEach((unit, unitIndex) => {
    unitCount++;
    assert.ok(unit.title && Array.isArray(unit.exercises) && unit.exercises.length >= 5, language + ' unit ' + unitIndex + ': incomplete unit');
    const seenPrompts = new Set();
    for (const [exerciseIndex, exercise] of unit.exercises.entries()) {
      exerciseCount++;
      const label = language + ' ' + level + ' unit ' + (unitIndex + 1) + ' exercise ' + (exerciseIndex + 1);
      assert.ok(exercise.id && exercise.prompt && exercise.answer !== undefined && exercise.answer !== '', label + ': missing id, prompt or answer');
      const promptKey = normalize(exercise.prompt);
      if (exercise.type !== 'listening' && seenPrompts.has(promptKey)) duplicatePrompts.push(label + ': ' + exercise.prompt);
      if (exercise.type !== 'listening') seenPrompts.add(promptKey);

      if (exercise.type === 'choice' || exercise.type === 'listening') {
        assert.ok(Array.isArray(exercise.options) && exercise.options.length >= 2, label + ': insufficient options');
        assert.equal(new Set(exercise.options.map(normalize)).size, exercise.options.length, label + ': duplicate answer options');
        assert.ok(exercise.options.some(option => normalize(option) === normalize(exercise.answer)), label + ': correct answer is absent from options');
      }
      if (exercise.type === 'translate' || exercise.type === 'speaking') {
        assert.ok(Array.isArray(exercise.accept) && exercise.accept.length > 0, label + ': accepted answer variants missing');
        assert.ok(exercise.accept.some(answer => normalize(answer) === normalize(exercise.answer)), label + ': canonical answer absent from accepted variants');
      }
      if (exercise.type === 'word_order') {
        assert.ok(Array.isArray(exercise.words) && exercise.words.length >= 2, label + ': word bank missing');
        assert.equal(sortTokens(exercise.words.join(' '), language), sortTokens(exercise.answer, language), label + ': word bank does not contain exactly the answer tokens');
      }
      if (exercise.type === 'matching') {
        assert.ok(Array.isArray(exercise.pairs) && exercise.pairs.length >= 3, label + ': matching exercise needs at least three pairs');
        assert.ok(exercise.answer && typeof exercise.answer === 'object' && !Array.isArray(exercise.answer), label + ': matching answer map is missing');
        assert.equal(Object.keys(exercise.answer).length, exercise.pairs.length, label + ': matching answer map has an incorrect number of pairs');
        exercise.pairs.forEach(pair => {
          assert.ok(pair.left && pair.right, label + ': matching pair is incomplete');
          assert.equal(normalize(exercise.answer[pair.left]), normalize(pair.right), label + ': matching answer map does not match the pair bank');
        });
      }
      if (exercise.type === 'listening') {
        listeningCount++;
        const key = normalize(exercise.audioText);
        assert.ok(key, label + ': audio text missing');
        assert.ok(!seenAudio.has(key), label + ': repeated audio prompt in course');
        seenAudio.add(key);
      }

      if (unit.dialogue && exercise.dialogueComprehension) {
        assert.ok(exercise.audioText && exercise.options?.length >= 3, label + ': dialogue listening must use a real spoken turn and three or more meanings');
        assert.ok(exercise.options.some(option => normalize(option) === normalize(exercise.answer)), label + ': dialogue listening answer must be among its choices');
      }
    }
  });
}

const engineSource = fs.readFileSync('education-engine.js', 'utf8');
const syncSource = fs.readFileSync('supabase/functions/learning-sync/index.ts', 'utf8');
assert.match(engineSource, /selectStageExercises\(sample\.exercises, stage\.stageId, mastery\?6:5, stage\.unitIndex, selectionKey, true\)/, 'Client stages must consume a randomized stage selection');
assert.match(engineSource, /exerciseIds: exercises\.map\(exercise => exercise\.id\)/, 'Session summaries must preserve randomized exercise order');
assert.match(engineSource, /exerciseIds: result\.exerciseIds \|\| \[\]/, 'Client must send selected exercise IDs to the server');
assert.match(syncSource, /getStageExercises\(courseKey, unitIndex, stageId, body\.exerciseIds\)/, 'Server must grade the exact randomized exercise set');
assert.match(syncSource, /exerciseIds\.length !== exerciseCount/, 'Server must require the complete stage exercise set');
assert.match(syncSource, /new Set\(exerciseIds\)\.size !== exerciseIds\.length/, 'Server must reject duplicate exercise IDs');
const clientSelectorStart = engineSource.indexOf('  function selectStageExercises(');
const clientSelectorEnd = engineSource.indexOf('\n  // Export for the course renderer', clientSelectorStart);
assert.ok(clientSelectorStart >= 0 && clientSelectorEnd > clientSelectorStart, 'Client stage selector missing');
const history = new Map();
const localStorage = {getItem:k=>history.get(k),setItem:(k,v)=>history.set(k,v)};
const clientSelector = vm.runInNewContext('(' + engineSource.slice(clientSelectorStart, clientSelectorEnd).trim() + ')', {EDU:{},localStorage,stageExerciseSelectionCache:new Map()});
for (const [language, levels] of Object.entries(catalog)) {
  for (const [level, units] of Object.entries(levels || {})) {
    if (!Array.isArray(units)) continue;
    units.forEach((unit, unitIndex) => {
      for (const stageId of ['learn','practice','challenge']) {
        const signatures = new Set();
        for (let attempt = 0; attempt < 6; attempt++) {
          const limit = unit.masteryVersion===2 ? 6 : 5;
          const chosen = clientSelector(unit.exercises, stageId, limit, unitIndex, unit.id+'_stage_'+stageId,true);
          assert.ok(chosen.every(e=>e.masteryStages.includes(stageId)), 'wrong phase');
          if (stageId==='challenge') {
            assert.ok(chosen.some(e=>e.transfer), 'missing applied task');
            assert.ok(chosen.some(e=>e.type==='listening'), 'missing listening');
            if (level!=='A0') assert.ok(chosen.some(e=>e.skill==='reading') && chosen.some(e=>e.type==='speaking'), 'missing reading or speaking');
          }
          assert.equal(chosen.length, limit, language + ' ' + level + ' unit ' + (unitIndex + 1) + ' ' + stageId + ': wrong task count');
          assert.equal(new Set(chosen.map(item => item.id)).size, chosen.length, language + ' ' + level + ' unit ' + (unitIndex + 1) + ' ' + stageId + ': duplicate task selected');
          assert.ok(new Set(chosen.map(item => item.type)).size >= Math.min(3,new Set(unit.exercises.filter(e=>e.masteryStages.includes(stageId)).map(e=>e.type)).size), language + ' ' + level + ' unit ' + (unitIndex + 1) + ' ' + stageId + ': insufficient task variety');
          signatures.add(chosen.map(item => item.id).sort().join('|'));
        }
        const eligible = unit.exercises.filter(e=>e.masteryStages.includes(stageId));
        const optional = eligible.some(e=>eligible.some(other=>other.id!==e.id && e.type===other.type && e.skill===other.skill && !e.transfer && !other.transfer));
        if (optional && eligible.length > (unit.masteryVersion===2?6:5)) assert.ok(signatures.size > 1, language + ' ' + level + ' unit ' + (unitIndex + 1) + ' ' + stageId + ': selection is not randomized');
      }
    });
  }
}
assert.match(engineSource, /unitIndex < 3 \|\| previousCompleted/, 'First three units must be unlocked in the course map');
assert.match(engineSource, /unlocked: unlocked && previousStageCompleted/, 'Stages require the previous stage');
assert.doesNotMatch(engineSource, /freeDailyLessonStatus|dailyAllowed/, 'Lesson access must not depend on daily usage');
assert.doesNotMatch(syncSource.slice(syncSource.indexOf('if (body.action !== "complete_stage")')), /premium_subscriptions|premiumExpiry|free_units|unitIndex >= 3/, 'All ordinary stages use the same grading path');
assert.match(engineSource, /function getLessonGrammarGlossary/, 'Lessons must explain grammar terms in beginner-friendly language');
assert.match(engineSource, /const lessonGuideHTML = guide/, 'Lesson engine must render structured textbook explanations');
assert.match(engineSource, /data-writing-review/, 'Writing tasks must offer AI assessment, not only a local checklist');
assert.match(engineSource, /data-reading-review/, 'Reading must include open-ended comprehension checked against the source passage');
assert.match(engineSource, /mode:'reading_comprehension'/, 'Reading assessment must receive the course and lesson context');
assert.match(engineSource, /mode:'writing_review'/, 'AI writing assessment must send the lesson and level context');
assert.match(engineSource, /Частые ошибки/, 'Lesson engine must render common mistakes');
assert.match(engineSource, /Схема:/, 'Lesson engine must render grammar formulas');

assert.match(engineSource, /Прилагательное — слово/, 'Glossary must explain adjectives');
assert.match(engineSource, /Правильные глаголы/, 'Glossary must explain regular verbs');
assert.match(engineSource, /Неправильные глаголы/, 'Glossary must explain irregular verbs');
assert.match(engineSource, /Разберём правила простыми словами/, 'Lesson UI must show the grammar glossary before exercises');

console.log('Curriculum integrity OK: ' + courses.length + ' courses, ' + unitCount + ' units, ' + exerciseCount + ' exercises, ' + listeningCount + ' listening prompts.');
if (duplicatePrompts.length) {
  console.log('Repeated prompts within units: ' + duplicatePrompts.length);
  duplicatePrompts.slice(0, 20).forEach(item => console.log('WARNING ' + item));
}
