import { build, files, courseFiles } from './build-learning.mjs';
import './check-lesson-audio.mjs';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('index.html', 'utf8');
const smartHandler = fs.readFileSync('supabase/functions/smart-handler/index.ts', 'utf8');
const sourceFiles = files;

sourceFiles.forEach((path) => {
  const source = fs.readFileSync(path, 'utf8');
  new vm.Script(source, { filename: path });
});

const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([, attrs]) => !/\bsrc\s*=/.test(attrs));

if (inlineScripts.length === 0) {
  throw new Error('No inline JavaScript blocks found in index.html');
}

inlineScripts.forEach(([, , code], index) => {
  new vm.Script(code, { filename: `index.html:inline-script-${index + 1}` });
});

for (const required of [
  'id="progress"',
  'id="eduSkillDashboard"',
  'edu-speaking-and-skills.js',
  'edu-quality-system.js'
]) {
  if (!html.includes(required)) throw new Error('New learning feature is missing from index.html: ' + required);
}


const sandbox = { window: {}, console };
courseFiles.forEach((path) => {
  vm.runInNewContext(fs.readFileSync(path, 'utf8'), sandbox, { filename: path });
});

const authored = sandbox.window.EDU?.authoredCurriculum;
if (!authored) throw new Error('Authored curriculum did not initialize');

const englishA1Audit = authored.getCourse('en', 'A1') || [];
englishA1Audit.forEach((unit, unitIndex) => {
  (unit.exercises || []).forEach((exercise, exerciseIndex) => {
    const location = `English A1 unit ${unitIndex + 1}, exercise ${exerciseIndex + 1}`;
    const prompt = String(exercise.prompt || '').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
    if (prompt === 'choose the correct sentence.') {
      throw new Error(`${location}: generic exercise prompt must be replaced with a topic-specific instruction`);
    }
    if (Array.isArray(exercise.accept)) {
      const accepted = exercise.accept.map(value => String(value).toLocaleLowerCase().replace(/\s+/g, ' ').trim());
      if (new Set(accepted).size !== accepted.length) {
        throw new Error(`${location}: duplicate accepted answer`);
      }
    }
  });
});

const expectedCourses = [
  ...['A0','A1','A2','B1','B2','C1','C2'].map((level,i)=>({
    language:'en',level,units:[12,40,10,15,15,15,15][i],exercises:[23,29,22,22,22,21,21][i],minWords:3
  })),
  { language: 'de', level: 'A1', units: 8, exercises: 12, minWords: 10 },
  { language: 'de', level: 'A2', units: 6, exercises: 12, minWords: 10 },
  { language: 'de', level: 'B1', units: 10, exercises: 12, minWords: 10 },
  { language: 'de', level: 'B2', units: 10, exercises: 12, minWords: 10 },
  { language: 'de', level: 'C1', units: 10, exercises: 12, minWords: 10 },
  { language: 'de', level: 'C2', units: 10, exercises: 12, minWords: 10 },
  { language: 'es', level: 'A1', units: 8, exercises: 12, minWords: 10 },
  { language: 'es', level: 'A2', units: 6, exercises: 12, minWords: 10 },
  { language: 'es', level: 'B1', units: 10, exercises: 12, minWords: 10 },
  { language: 'es', level: 'B2', units: 10, exercises: 12, minWords: 10 },
  { language: 'es', level: 'C1', units: 10, exercises: 12, minWords: 10 },
  { language: 'es', level: 'C2', units: 10, exercises: 12, minWords: 10 },
  { language: 'fr', level: 'A1', units: 8, exercises: 12, minWords: 10 },
  { language: 'fr', level: 'A2', units: 6, exercises: 12, minWords: 10 },
  { language: 'fr', level: 'B1', units: 10, exercises: 12, minWords: 10 },
  { language: 'fr', level: 'B2', units: 10, exercises: 12, minWords: 10 },
  { language: 'fr', level: 'C1', units: 10, exercises: 12, minWords: 10 },
  { language: 'fr', level: 'C2', units: 10, exercises: 12, minWords: 10 },
  { language: 'zh', level: 'HSK 1', units: 8, exercises: 12, minWords: 10 },
  { language: 'zh', level: 'HSK 2', units: 6, exercises: 12, minWords: 10 },
  { language: 'zh', level: 'HSK 3', units: 10, exercises: 12, minWords: 10 },
  { language: 'zh', level: 'HSK 4', units: 10, exercises: 12, minWords: 10 },
  { language: 'zh', level: 'HSK 5', units: 10, exercises: 12, minWords: 10 },
  { language: 'zh', level: 'HSK 6', units: 10, exercises: 12, minWords: 10 }
];

for (const expected of expectedCourses) {
  const units = authored.getCourse(expected.language, expected.level);
  const courseExerciseKeys = new Set();
  const listeningAnswerByAudio = new Map();
  const listeningPairs = new Set();
  if (!Array.isArray(units) || units.length !== expected.units) {
    throw new Error(`${expected.language} ${expected.level}: expected ${expected.units} units, got ${Array.isArray(units) ? units.length : typeof units}; available: ${Object.keys(authored[expected.language] || {}).join(', ')}`);
  }
  units.forEach((unit, index) => {
    if ((unit.exercises || []).length < expected.exercises) {
      throw new Error(`${expected.language} unit ${index + 1}: expected ${expected.exercises} exercises, got ${(unit.exercises || []).length}`);
    }
    if ((unit.vocab || []).length < expected.minWords) {
      throw new Error(`${expected.language} unit ${index + 1}: vocabulary below ${expected.minWords} items`);
    }
    const foundation = expected.level==='A0';
    if (!unit.theory || (expected.language!=='en' && !unit.dialogue) || (!foundation && !unit.reading)) {
      throw new Error(`${expected.language} unit ${index + 1}: missing theory, dialogue or reading`);
    }
    const readingExercise = (unit.exercises || []).find(exercise => exercise.skill === 'reading');
    if (!foundation && (!readingExercise || readingExercise.type !== 'choice' || !readingExercise.theory
      || !Array.isArray(readingExercise.options) || readingExercise.options.length < 3
      || !readingExercise.options.includes(readingExercise.answer))) {
      throw new Error(`${expected.language} ${expected.level} unit ${index + 1}: missing valid reading comprehension task`);
    }
    const vocabularyKeys = new Set();
    (unit.vocab || []).forEach((item, vocabIndex) => {
      const parts = String(item || '').split(/\s+[—–-]\s+/);
      if (parts.length < 2 || !parts[0].trim() || !parts.slice(1).join(' — ').trim()) {
        throw new Error(`${expected.language} ${expected.level} unit ${index + 1}: malformed vocabulary item ${vocabIndex + 1}`);
      }
      const key = parts[0].toLocaleLowerCase().replace(/\s+/g, ' ').trim();
      if (vocabularyKeys.has(key)) {
        throw new Error(`${expected.language} ${expected.level} unit ${index + 1}: duplicate vocabulary headword "${parts[0]}"`);
      }
      vocabularyKeys.add(key);
    });
    const exerciseTypes = new Set();
    const normalizedPrompts = new Set();
    unit.exercises.forEach((exercise, exerciseIndex) => {
      const location = `${expected.language} ${expected.level} unit ${index + 1}, exercise ${exerciseIndex + 1}`;
      if (!exercise.prompt || !exercise.answer || !exercise.explanation || !exercise.hint || !exercise.hint2) {
        throw new Error(`${location}: incomplete learning content`);
      }
      const promptKey = String(exercise.prompt).toLowerCase().replace(/\s+/g, ' ').trim() + (exercise.type === 'listening' ? '::' + String(exercise.audioText || '').toLowerCase().trim() : '');
      if (normalizedPrompts.has(promptKey)) throw new Error(`${location}: duplicate exercise prompt in one unit`);
      normalizedPrompts.add(promptKey);
      exerciseTypes.add(exercise.type);
      if (!['choice', 'fill', 'translate', 'word_order', 'speaking', 'listening', 'matching'].includes(exercise.type)) {
        throw new Error(`${location}: unsupported exercise type ${exercise.type}`);
      }
      if (exercise.type === 'matching') {
        if (!Array.isArray(exercise.pairs) || exercise.pairs.length < 3 || !exercise.answer || typeof exercise.answer !== 'object' || Array.isArray(exercise.answer)) {
          throw new Error(`${location}: matching task needs at least three pairs and an answer map`);
        }
        if (Object.keys(exercise.answer).length !== exercise.pairs.length || exercise.pairs.some(pair => !pair.left || !pair.right || exercise.answer[pair.left] !== pair.right)) {
          throw new Error(`${location}: matching task answer map does not match its pairs`);
        }
      }
      if (exercise.type === 'choice' && (!Array.isArray(exercise.options) || exercise.options.length < 3)) {
        throw new Error(`${location}: multiple-choice task needs at least three answer options`);
      }
      if (exercise.type === 'listening' && (!exercise.audioText || !Array.isArray(exercise.options) || exercise.options.length < 3)) {
        throw new Error(`${location}: listening task needs audioText and at least three answer options`);
      }
      if (exercise.type === 'listening') {
        const audioText = String(exercise.audioText).toLocaleLowerCase().replace(/\s+/g, ' ').trim();
        if (expected.language === 'zh' && /\([A-Za-züÜāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+\)/.test(exercise.audioText)) {
          throw new Error(`${location}: Chinese audioText must contain Hanzi only, not the pinyin reading aid`);
        }
        const vocabularyPairs = (unit.vocab || []).map(item => {
          const parts = String(item || '').split(/\s+[—–-]\s+/);
          return parts.length >= 2 ? {
            term: (expected.language === 'zh' ? parts.shift().replace(/\s*\([^)]*\)\s*$/, '') : parts.shift()).toLocaleLowerCase().replace(/\s+/g, ' ').trim(),
            translation: parts.join(' — ').toLocaleLowerCase().replace(/\s+/g, ' ').trim()
          } : null;
        }).filter(Boolean);
        const matchingPair = vocabularyPairs.find(pair => pair.term === audioText);
        if (exercise.dialogueComprehension) {
          if (!unit.dialogue.includes(exercise.audioText) || !unit.dialogue.includes(exercise.answer)) throw new Error(location + ': missing dialogue source');
        } else if (expected.language === 'en') {
          if (expected.level==='A1' && !unit.exercises.some(e=>e.type==='translate' && e.answer===exercise.audioText && e.prompt.endsWith(exercise.answer))) throw new Error(location+': incorrect phrase translation');
          if (expected.level!=='A0' && expected.level!=='A1' && !exercise.audioText.includes(exercise.answer)) throw new Error(location+': wrong audio gap');
        } else if (!matchingPair || matchingPair.translation !== String(exercise.answer).toLocaleLowerCase().replace(/\s+/g, ' ').trim()) {
          throw new Error(`${location}: listening audio does not match the authored vocabulary translation`);
        }
        const normalizedOptions = exercise.options.map(option => String(option).toLocaleLowerCase().replace(/\s+/g, ' ').trim());
        if (new Set(normalizedOptions).size !== normalizedOptions.length) {
          throw new Error(`${location}: listening task contains duplicate options after whitespace normalization`);
        }
      }
      if (exercise.type === 'speaking' && !Array.isArray(exercise.accept) && !exercise.answer) {
        throw new Error(`${location}: speaking task has no accepted answer`);
      }
      if (expected.language !== 'en' && /^(Переведите|Скажи|Составьте|Произнеси)/.test(exercise.prompt) && /[A-Za-z]{3,}/.test(exercise.prompt)) {
        throw new Error(`${expected.language} unit ${index + 1}, exercise ${exerciseIndex + 1}: mixed-language Russian prompt`);
      }
      if (exercise.options && new Set(exercise.options).size !== exercise.options.length) {
        throw new Error(`${expected.language} unit ${index + 1}, exercise ${exerciseIndex + 1}: duplicate answer options`);
      }
      const normalizedAnswer = exercise.type === 'matching'
        ? JSON.stringify(Object.entries(exercise.answer).sort(([a], [b]) => a.localeCompare(b)))
        : String(exercise.answer).toLocaleLowerCase().replace(/\s+/g, ' ').trim();
      const authoredExerciseKey = [exercise.type, String(exercise.prompt).toLocaleLowerCase().replace(/\s+/g, ' ').trim(), exercise.type === 'listening' ? String(exercise.audioText).toLocaleLowerCase().replace(/\s+/g, ' ').trim() : '', normalizedAnswer].join('::');
      if (courseExerciseKeys.has(authoredExerciseKey)) {
        throw new Error(`${location}: exact duplicate exercise appears elsewhere in ${expected.level}`);
      }
      courseExerciseKeys.add(authoredExerciseKey);
      if (exercise.type === 'listening') {
        const audioKey = String(exercise.audioText).toLocaleLowerCase().replace(/\s+/g, ' ').trim();
        const previousAnswer = listeningAnswerByAudio.get(audioKey);
        if (previousAnswer && previousAnswer !== normalizedAnswer) {
          throw new Error(`${location}: one spoken audio prompt maps to conflicting translations`);
        }
        const pairKey = audioKey + '::' + normalizedAnswer;
        if (listeningPairs.has(pairKey)) {
          throw new Error(`${location}: duplicated listening audio/answer pair in ${expected.level}`);
        }
        listeningAnswerByAudio.set(audioKey, normalizedAnswer);
        listeningPairs.add(pairKey);
      }
      if (['choice', 'listening'].includes(exercise.type) && !(exercise.options || []).includes(exercise.answer)) {
        throw new Error(`${expected.language} unit ${index + 1}, exercise ${exerciseIndex + 1}: answer missing from options`);
      }
    });
    if (exerciseTypes.size < 4) {
      throw new Error(`${expected.language} ${expected.level} unit ${index + 1}: insufficient exercise variety (${[...exerciseTypes].join(', ')})`);
    }
    if (!unit.exercises.some(exercise => exercise.type === 'listening')) {
      throw new Error(`${expected.language} ${expected.level} unit ${index + 1}: missing listening practice`);
    }
    if (!foundation && !unit.exercises.some(exercise => exercise.type === 'speaking')) {
      throw new Error(`${expected.language} ${expected.level} unit ${index + 1}: missing speaking practice`);
    }
    if (!unit.exercises.some(exercise => ['translate','word_order','writing'].includes(exercise.type))) {
      throw new Error(`${expected.language} ${expected.level} unit ${index + 1}: missing productive language task`);
    }
  });
}

const multilingualSource = fs.readFileSync('multilingual-curriculum.js', 'utf8');
if (multilingualSource.includes('replace(/\\\\\\s+/g')) {
  throw new Error('Listening vocabulary normalization uses an escaped literal instead of whitespace matching');
}

const engineSource = fs.readFileSync('education-engine.js', 'utf8');
if (!engineSource.includes('let speechStartTimer = null;') || !engineSource.includes('requestId !== speechRequestId')) {
  throw new Error('Speech playback must cancel stale requests before playing the latest exact phrase');
}
const normalizeAnswer = sandbox.window.EDU.answers.normalize;
const equivalentAnswerPairs = [
  ["I'm ready!", 'I’m ready'],
  ['Ｈｅｌｌｏ， ｗｏｒｌｄ！', 'hello world'],
  ['¿Cómo estás?', 'cómo estás'],
  ['你好。', '你好'],
  ['twenty-one', 'twenty one']
];
for (const [left, right] of equivalentAnswerPairs) {
  if (normalizeAnswer(left) !== normalizeAnswer(right)) {
    throw new Error('Answer normalization must handle Unicode width, punctuation and apostrophe variants: ' + left);
  }
}
if (normalizeAnswer('café') === normalizeAnswer('cafe')) {
  throw new Error('Answer normalization must preserve meaningful diacritics');
}
const checkExerciseSource = engineSource.slice(engineSource.indexOf('function checkExercise('), engineSource.indexOf('function shuffleWordBank('));
const answerEvaluator = new Function('EDU',checkExerciseSource + '\nreturn checkExercise;')(sandbox.window.EDU);
const evaluatorCases = [
  [{ type: 'speaking', answer: 'I am', accept: ["I'm"] }, "I'm", true],
  [{ type: 'word_order', answer:'我是学生。'}, ['我','是','学生'], true],
  [{ type: 'choice', answer: 'I am', accept: ['I am', "I'm"] }, "I'm", true],
  [{ type: 'listening', answer: 'I have gone', accept: ['I have gone', "I've gone"] }, "I've gone", true],
  [{ type: 'fill', answer: 'went', accept: ['went', 'gone'] }, 'gone', true],
  [{ type: 'word_order', answer: 'She has gone home', accept: ['She has gone home', "She's gone home"] }, "She's gone home", true],
  [{ type: 'matching', pairs: [{ left: 'cat', right: 'кошка' }, { left: 'dog', right: 'собака' }] }, { cat: 'кошка', dog: 'собака' }, true],
  [{ type: 'matching', pairs: [{ left: 'cat', right: 'кошка' }, { left: 'dog', right: 'собака' }] }, { cat: 'кошка', dog: 'ошибка', extra: 'лишнее' }, false]
];
for (const [exercise, response, expected] of evaluatorCases) {
  if (answerEvaluator(exercise, response).correct !== expected) {
    throw new Error('Answer evaluator failed accepted-variant or strict matching test: ' + exercise.type);
  }
}
const recognitionSource = engineSource.slice(engineSource.indexOf('function recognizeSpeech('), engineSource.indexOf('function buildChoiceExercise('));
for (const required of ['let settled = false;', 'recognition.onnomatch', 'recognition.onerror', 'recognition.onend', "'no-speech'", "'not-allowed'", 'recognition.start()']) {
  if (!recognitionSource.includes(required)) throw new Error('Speech recognition is missing reliable completion/error handling: ' + required);
}
if (!recognitionSource.includes('if (!receivedResult)') || !recognitionSource.includes('if (settled) return')) {
  throw new Error('Speech recognition must settle once and report silence instead of leaving a pending request');
}
const audioKeySource = engineSource.match(/const normalizeAudioKey = value => [^\n]+/)?.[0];
if (!audioKeySource) throw new Error('Listening word deduplication normalizer is missing');
const normalizeAudioKey = new Function(audioKeySource + '; return normalizeAudioKey;')();
if (normalizeAudioKey('Hello!') !== normalizeAudioKey('hello')
  || normalizeAudioKey('你好。') !== normalizeAudioKey('你好')
  || normalizeAudioKey('Ｈｅｌｌｏ') !== normalizeAudioKey('hello')) {
  throw new Error('Listening practice must deduplicate case, punctuation and full-width variants');
}
if (!engineSource.includes('const key = normalizeAudioKey(audioText)') || !engineSource.includes('normalizeAudioKey(other.audioText) !== normalizeAudioKey(item.audioText)')) {
  throw new Error('Listening questions must use normalized keys for unique prompts and distractors');
}
if (!engineSource.includes('const key = normalizeAudioKey(audioText);') || !engineSource.includes('const seenTranslations = new Set([translationKey(item.translation)])')) {
  throw new Error('Listening fallback and distractors must deduplicate normalized prompts and translations');
}
const listeningShortcutIndex = engineSource.indexOf('data-open-listening');
const dictionaryShortcutIndex = engineSource.indexOf('data-open-vocabulary');
const repetitionShortcutIndex = engineSource.indexOf('data-open-review');
if (!(listeningShortcutIndex >= 0 && listeningShortcutIndex < dictionaryShortcutIndex && dictionaryShortcutIndex < repetitionShortcutIndex)) {
  throw new Error('Course shortcuts must be ordered listening, dictionary, then repetition above the lesson list');
}
for (const locale of ["en:'en-US'", "de:'de-DE'", "es:'es-ES'", "fr:'fr-FR'", "zh:'zh-CN'"]) {
  if (!engineSource.includes(locale)) throw new Error(`Listening practice is missing language locale ${locale}`);
}

if (/ОГЭ|ЕГЭ|openExam|renderExamCourses|loadCourses/.test(html)) {
  throw new Error('Legacy exam preparation UI or loader remains in index.html');
}

// Verify the exact curriculum module imported by the server-side battle function.
const englishBattleSource = fs.readFileSync('english-a1-curriculum.js', 'utf8')
  .replace('const EDU=window.EDU=window.EDU||{};', 'const EDU = globalThis.EDU = globalThis.EDU || {};');
const multilingualBattleSource = fs.readFileSync('multilingual-curriculum.js', 'utf8')
  .replace('const EDU = window.EDU = window.EDU || {};', 'const root = globalThis as typeof globalThis & { EDU?: any };\n  const EDU = root.EDU = root.EDU || {};');
const expectedBattleModule = englishBattleSource + '\n\n/* Additional authored language courses and level expansions. */\n'
  + multilingualBattleSource + '\n\nexport const authoredCurriculum = (globalThis as typeof globalThis & { EDU: any }).EDU.authoredCurriculum;\n';
const battleModuleSource = fs.readFileSync('supabase/functions/friends/battle-curriculum.ts', 'utf8');
const learningModuleSource = fs.readFileSync('supabase/functions/learning-sync/curriculum.ts', 'utf8');
if (battleModuleSource !== expectedBattleModule || learningModuleSource !== build()['supabase/functions/learning-sync/curriculum.ts']) {
  throw new Error('Server curriculum modules are out of sync with the browser curriculum sources');
}
const executableBattleSource = battleModuleSource
  .replace('const EDU=window.EDU=window.EDU||{};', 'const EDU = globalThis.EDU = globalThis.EDU || {};')
  .replace('const root = globalThis as typeof globalThis & { EDU?: any };', 'const root = globalThis;')
  .replace(/export const authoredCurriculum = [\s\S]*?;\s*$/, '');
const battleSandbox = {};
vm.runInNewContext(executableBattleSource, battleSandbox, { filename: 'battle-curriculum.ts' });
const battleCurriculum = battleSandbox.EDU?.authoredCurriculum;
if (!battleCurriculum?.getCourse) throw new Error('Server battle curriculum did not initialize');
const learningSyncSource = fs.readFileSync('supabase/functions/learning-sync/index.ts', 'utf8');
if (!learningSyncSource.includes('record_learning_stage_v2') || !learningSyncSource.includes('getStageExercises')) {
  throw new Error('Learning sync must validate and record stages through the all-language server RPC');
}
for (const expected of expectedCourses.filter(e=>e.level!=='A0')) {
  const units = battleCurriculum.getCourse(expected.language, expected.level);
  (units || []).forEach((unit, unitIndex) => {
    const exerciseCount = (unit.exercises || []).length;
    const stageLengths = [0, 1, 2].map(stageIndex => {
      const start = Math.floor(exerciseCount * stageIndex / 3);
      const end = Math.floor(exerciseCount * (stageIndex + 1) / 3);
      return unit.exercises.slice(start, Math.max(start + 1, end)).length;
    });
    if (stageLengths.some(length => length < 1) || stageLengths.reduce((sum, length) => sum + length, 0) !== exerciseCount) {
      throw new Error(`${expected.language} ${expected.level} unit ${unitIndex + 1}: invalid three-stage exercise split`);
    }
  });
  const battleQuestions = (units || []).flatMap(unit => unit.exercises || []).filter(exercise => {
    if (!['choice', 'listening'].includes(exercise.type)) return false;
    if (exercise.type === 'listening' && !String(exercise.audioText || '').trim()) return false;
    return Array.isArray(exercise.options) && exercise.options.length >= 3
      && exercise.options.includes(exercise.answer);
  });
  if (battleQuestions.length < 10) {
    throw new Error(`Battle question bank too small for ${expected.language} ${expected.level}: ${battleQuestions.length} usable questions`);
  }
}



// Placement test: every language renders exactly five open answers and five MCQs across the difficulty range.
const placementNormalizerSource = html.match(/function normalizePlacementAnswer\(value\)\{[^\n]*\}/)?.[0];
if (!placementNormalizerSource) throw new Error('Placement answer normalization function is missing');
const normalizePlacement = vm.runInNewContext('(()=>{' + placementNormalizerSource + ';return normalizePlacementAnswer;})()');
if (normalizePlacement('无论多么困难，我都不会放弃。') !== normalizePlacement('无论多么困难我都不会放弃')
  || normalizePlacement('¿Cómo estás?') !== normalizePlacement('Como estas')) {
  throw new Error('Placement answer normalization must ignore CJK and Spanish punctuation');
}
const placementScoringSource = html.match(/function getPlacementLevelIndex\(stats\)\{[\s\S]*?\n\}/)?.[0];
if (!placementScoringSource) throw new Error('Placement scoring function is missing');
const getPlacementLevelIndex = vm.runInNewContext('(()=>{' + placementScoringSource + ';return getPlacementLevelIndex;})()');
if (getPlacementLevelIndex([{total:2,correct:2},{total:2,correct:1},{total:2,correct:2},{total:1,correct:1},{total:2,correct:2},{total:1,correct:1}]) !== 5
  || getPlacementLevelIndex([{total:2,correct:2},{total:2,correct:0},{total:2,correct:2}]) !== 0
  || getPlacementLevelIndex([{total:2,correct:1}]) !== 0) {
  throw new Error('Placement scoring must use cumulative 70% accuracy across difficulty bands');
}
const placementMatch = html.match(/const placementQuestionBank=(\{[\s\S]*?\n\})\s*;\s*const placementOpenQuestions=(\{[\s\S]*?\n\})\s*;\s*function getShortPlacementQuestions/);
if (!placementMatch) throw new Error('Placement question banks could not be inspected');
const placementMcqBank = vm.runInNewContext('(' + placementMatch[1] + ')');
const placementOpenBank = vm.runInNewContext('(' + placementMatch[2] + ')');
for (const language of ['en', 'de', 'es', 'fr', 'zh']) {
  const bank = placementMcqBank[language] || [];
  const eligibleMcq = bank.filter(question => !question.t);
  const mcq = [0, 1, 2, 4, 5].flatMap(level => eligibleMcq.filter(question => question.l === level).slice(0, 1));
  const embeddedOpen = bank.filter(question => question.t);
  const additionalOpen = (placementOpenBank[language] || []).map(question => ({ ...question, t: 1 }));
  const openPool = [...embeddedOpen, ...additionalOpen];
  const open = [0, 1, 2, 3, 4].flatMap(level => openPool.filter(question => question.l === level).slice(0, 1));
  const selected = [...open, ...mcq];
  const expectedOpen = 5;
  if (open.length !== expectedOpen || mcq.length !== 5 || selected.length !== 10) {
    throw new Error(`Placement test for ${language} must contain exactly five multiple-choice and five open-answer questions`);
  }
  if (openPool.some(question => question.t !== 1 || !Array.isArray(question.accept) || !question.accept.length) || open.some((question, index) => question.l !== index)) {
    throw new Error(`Placement test for ${language} has an open-answer question without accepted answers`);
  }
  if (mcq.some(question => !Array.isArray(question.o) || question.o.length < 3 || !Number.isInteger(question.a) || !question.o[question.a])) {
    throw new Error(`Placement test for ${language} has an invalid multiple-choice question`);
  }
  for (const level of [0, 1, 2, 3, 4, 5]) {
    if (eligibleMcq.filter(question => question.l === level).length < 5 || mcq.filter(question => question.l === level).length !== ([0, 1, 2, 4, 5].includes(level) ? 1 : 0) || (level < 5 && !openPool.some(question => question.l === level))) {
      throw new Error(`Placement test for ${language} has an invalid question distribution for difficulty band ${level}`);
    }
    if (!selected.some(question => question.l === level)) {
      throw new Error(`Placement test for ${language} does not cover difficulty band ${level}`);
    }
  }
}
if (!html.includes('id="startPlacementButton"') || !html.includes('placementButton.onclick=()=>startPlacement()') || !html.includes('window.startPlacement=startPlacement')) {
  throw new Error('Placement test start button is missing its direct click handler');
}
if (!html.includes("accept:['habría dicho','hubiera dicho']")) {
  throw new Error('Spanish C1 placement accepts an incomplete conditional answer');
}
if (!html.includes('const requiredRate=0.7') || !html.includes('openAnswerCount!==expectedOpenCount') || !html.includes('const expectedOpenCount=5;') || !html.includes('const balancedOpen=') || !html.includes('const balancedMultipleChoice=[0,1,2,4,5]')) {
  throw new Error('Placement test must use a 70% per-band threshold and the expanded question bank');
}

const streakCalendarStart = html.indexOf('function renderHomeActivityCalendar()');
const streakCalendarEnd = html.indexOf('function renderStats()', streakCalendarStart);
if (streakCalendarStart < 0 || streakCalendarEnd <= streakCalendarStart) {
  throw new Error('Home activity calendar renderer is missing');
}
const streakCalendarSource = html.slice(streakCalendarStart, streakCalendarEnd);
if (!streakCalendarSource.includes('getActivityCalendar?.(42)') || !streakCalendarSource.includes('homeActivityNote')
  || !streakCalendarSource.includes('home-calendar-grid') || !streakCalendarSource.includes('home-calendar-date')
  || !html.includes('home-calendar-weekday') || !html.includes('animation:eduFlamePulse')) {
  throw new Error('Streak UI must render a real monthly date calendar with weekdays and activity markers');
}

const calendarElements = {
  homeActivityCalendar: { innerHTML: '' },
  homeActivityNote: { textContent: '' }
};
const today = new Date();
const calendarDays = Array.from({ length: 42 }, (_, index) => {
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 41 + index);
  return { date: date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0'),
    active: index === 41 || index === 35, count: index === 41 ? 2 : index === 35 ? 1 : 0 };
});
const calendarSandbox = {
  window: { EDU: { gamification: {
    getActivityCalendar: days => calendarDays.slice(-days),
    getStats: () => ({ streak: 7 })
  } } },
  document: { getElementById: id => calendarElements[id] || null },
  Date, escapeHTML: value => String(value)
};
vm.runInNewContext(streakCalendarSource + '\nrenderHomeActivityCalendar();', calendarSandbox);
if (!calendarElements.homeActivityCalendar.innerHTML.includes('home-calendar-date active')
  || !calendarElements.homeActivityCalendar.innerHTML.includes('home-calendar-weekday')
  || !calendarElements.homeActivityCalendar.innerHTML.includes('home-calendar-month')
  || !calendarElements.homeActivityNote.textContent.includes('7 дней')) {
  throw new Error('Activity calendar must render actual date cells, weekdays, month title and current streak');
}

const battleWatcher = html.slice(html.indexOf('async function checkIncomingBattleInvites()'), html.indexOf('async function respondBattle(', html.indexOf('async function checkIncomingBattleInvites()')));
if (!battleWatcher.includes('battleInviteCheckBusy') || !battleWatcher.includes('finally{battleInviteCheckBusy=false;}') || !battleWatcher.includes('setInterval(checkIncomingBattleInvites,60000)')) {
  throw new Error('Battle invite watcher must avoid overlapping calls and use a 60-second polling interval');
}

const friendsSource = fs.readFileSync('supabase/functions/friends/index.ts', 'utf8');
if (!learningSyncSource.includes('user.photo_url') || !learningSyncSource.includes('&avatar_url=is.null')
  || !friendsSource.includes('user.photo_url') || !friendsSource.includes('&avatar_url=is.null')) {
  throw new Error('Telegram profile photos must sync to empty avatar slots without overwriting custom avatars');
}
if (!friendsSource.includes('"battle_cancel"') || !friendsSource.includes('status: "cancelled"')
  || !friendsSource.includes('opponent_id.eq." + userId')
  || !friendsSource.includes('&status=in.(pending,active)')) {
  throw new Error('Battle cancellation must be restricted to either participant and only pending or active battles');
}
if (!html.includes("friendsApi('battle_cancel',{battleId})")
  || !html.includes('Отменить вызов') || !html.includes('cancelBattle(')) {
  throw new Error('Pending battle cancellation controls are missing');
}
const battleMigration = fs.readFileSync('supabase/migrations/20261205251000_learning_battles_cancelled_status_v1.sql', 'utf8');
if (!battleMigration.includes("'cancelled'")) {
  throw new Error('Battle status constraint does not permit cancelled invitations');
}
if (!html.includes('.profile-identity.store-theme-midnight')
  || !html.includes('.edu-battle-aura .battle-game-card')
  || !html.includes("profileIdentity.classList.toggle('store-theme-midnight',Boolean(theme))")
  || !html.includes("classList.toggle('edu-battle-aura',Boolean(battleEffect))")
  || !html.includes("if(page==='learn'){loadBattles();if(!eduStoreState)loadEduStore();}")) {
  throw new Error('Equipped profile theme and battle aura must have visible effects');
}
if (!html.includes('.profile-identity.store-theme-midnight')
  || !html.includes('.edu-battle-aura .battle-game-card')
  || !html.includes("profileIdentity.classList.toggle('store-theme-midnight',Boolean(theme))")
  || !html.includes("classList.toggle('edu-battle-aura',Boolean(battleEffect))")
  || !html.includes("if(!eduStoreState)loadEduStore();")) {
  throw new Error('Equipped profile theme and battle aura must have visible effects and load with the profile');
}
const educationSource = fs.readFileSync('education-engine.js', 'utf8');
if (!educationSource.includes('edu-exercise-purpose') || !educationSource.includes('edu-lesson-why')
  || !educationSource.includes('edu-lesson-success') || !educationSource.includes('Зачем это задание')) {
  throw new Error('English lessons must explain the purpose of each exercise and the practical lesson outcome');
}
const practiceShortcuts = educationSource.slice(educationSource.indexOf('aria-label="Дополнительная практика"'), educationSource.indexOf('<div class="edu-unit-list">', educationSource.indexOf('aria-label="Дополнительная практика"')));
if (!practiceShortcuts.includes('data-open-listening') || !practiceShortcuts.includes('data-open-vocabulary') || !practiceShortcuts.includes('data-open-review')
  || educationSource.indexOf('aria-label="Дополнительная практика"') > educationSource.indexOf('<div class="edu-unit-list">')) {
  throw new Error('Listening, vocabulary and review shortcuts must appear above the unit list');
}
if (!educationSource.includes('const seenAudio = new Set()') || !educationSource.includes('EDU.lessonEngine?.stopSpeaking?.()')
  || !educationSource.includes('const key = normalizeAudioKey(audioText);')) {
  throw new Error('Listening must deduplicate prompts and stop stale audio between questions');
}
const wordBankSource = educationSource.match(/function shuffleWordBank\(items\)\s*\{[\s\S]*?\n  \}/)?.[0];
if (!wordBankSource) throw new Error('Word-order shuffle function is missing');
const shuffleWordBank = vm.runInNewContext('(()=>{' + wordBankSource + ';return shuffleWordBank;})()', {
  shuffle: values => [...values]
});
const originalWordBank = ['I', 'usually', 'study', 'English'];
const randomizedWordBank = shuffleWordBank(originalWordBank);
if (randomizedWordBank.join('|') === originalWordBank.join('|')
  || [...randomizedWordBank].sort().join('|') !== [...originalWordBank].sort().join('|')) {
  throw new Error('Word-order exercises must shuffle the word bank without losing words');
}
const speechSource = educationSource.slice(educationSource.indexOf('function speak(text'), educationSource.indexOf('function recognizeSpeech'));
if (!speechSource.includes('synth.cancel()') || !speechSource.includes('speechStartTimer = window.setTimeout')
  || !speechSource.includes('utterance.text = phrase') || speechSource.includes('synth.resume()')) {
  throw new Error('Speech playback must cancel stale queue, speak the exact current phrase and avoid reviving old iOS utterances');
}
if (!educationSource.includes('for (let i = result.length - 1; i > 0; i--)')) {
  throw new Error('Listening questions must use unbiased Fisher-Yates shuffling');
}

const achievementStatsSource = html.match(/function getAchievementStats\(\)\{[\s\S]*?\n\}/)?.[0];
if (!achievementStatsSource) throw new Error('Achievement metrics function is missing');
const achievementStatsFn = vm.runInNewContext('(()=>{' + achievementStatsSource + ';return getAchievementStats;})()', {
  window: { EDU: { gamification: { getStats: () => ({ totalLessons: 12, xp: 850, streak: 9 }) } } },
  localStorage: {
    getItem: key => ({ edu_completed: '["old-lesson"]', edu_xp: '400', edu_streak: '4', edu_friends_count: '3', edu_battles_completed: '2' })[key] ?? null
  },
  Object, Math, Number, JSON
});
const reviewSource = educationSource.slice(
  educationSource.indexOf('/* EDU ACADEMY — lightweight spaced vocabulary review */'),
  educationSource.indexOf('/* EDU ACADEMY — browser-native listening practice')
);
if (!reviewSource.includes('learnedWords: cards.filter(card => Number(card.reps) > 0).length')
  || !reviewSource.includes("EDU.achievements.updateMetrics({ words: cards.filter(item => Number(item.reps) > 0).length })")
  || !reviewSource.includes('getStats, open')) {
  throw new Error('Vocabulary achievements must count successfully reviewed unique cards');
}

if (educationSource.includes("EDU.reviewPractice?.seed(stage.unitIndex") || !educationSource.includes("captureMistakes?.(exercise, response")) {
  throw new Error('Spaced vocabulary review must capture only missed matching pairs, not preload every lesson word');
}
const stageSelectorSource = educationSource.match(/function selectStageExercises\(source, stageId, limit = 5, unitIndex = 0\) \{[\s\S]*?\n  \}/)?.[0];
if (!stageSelectorSource) throw new Error('Distinct learning/practice/challenge exercise selector is missing');
const selectStageExercises = vm.runInNewContext('(()=>{' + stageSelectorSource + ';return selectStageExercises;})()', {EDU:{}});
const stageTestBank = [
  ...Array.from({length:6},(_,i)=>({id:'v'+i,type:'matching',skill:'vocabulary'})),
  ...Array.from({length:6},(_,i)=>({id:'p'+i,type:['translate','fill','word_order'][i%3]})),
  ...Array.from({length:6},(_,i)=>({id:'c'+i,type:['listening','speaking','reading'][i%3]}))
];
const stageSelections = ['learn','practice','challenge'].map(stage=>selectStageExercises(stageTestBank,stage,5,0));
const stageIds = stageSelections.map(items=>items.map(item=>item.id));
if (stageSelections.some(items=>items.length!==5 || new Set(items.map(item=>item.id)).size!==items.length)
  || stageSelections.some(items=>new Set(items.map(item=>item.type)).size<3)) {
  throw new Error('Every learning stage must contain five unique tasks and at least three interaction types when the bank supports them');
}
const reviewStorage = new Map();
reviewStorage.set('edu_review_cards_v1', JSON.stringify([
  {id:'en-a1-u2-0',courseKey:'en:A1',prompt:'старое слово',answer:'old word',dueAt:0}
]));
const reviewSandbox = {
  window: { EDU: {} },
  localStorage: {
    getItem: key => reviewStorage.has(key) ? reviewStorage.get(key) : null,
    setItem: (key,value) => reviewStorage.set(key,String(value))
  },
  document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } },
  Date, JSON, Number, String, Math
};
vm.runInNewContext(fs.readFileSync('learning-answers.js','utf8'),reviewSandbox);
vm.runInNewContext(reviewSource, reviewSandbox, { filename: 'education-engine.js:review-regression' });
const missedCount = reviewSandbox.window.EDU.reviewPractice.captureMistakes(
  {id:'matching-regression',type:'matching',pairs:[{left:'apple',right:'яблоко'},{left:'book',right:'книга'}]},
  {apple:'груша',book:'книга'},
  {courseKey:'en:A1',unitIndex:2}
);
const missedCards = JSON.parse(reviewStorage.get('edu_review_cards_v1') || '[]');
if (missedCount!==1 || missedCards.length!==1 || missedCards[0].prompt!=='яблоко'
  || missedCards[0].answer!=='apple' || missedCards[0].courseKey!=='en:A1'
  || reviewStorage.get('edu_review_cards_v1').includes('старое слово')) {
  throw new Error('Review queue must contain only the incorrectly matched vocabulary pair and clear legacy bulk-seeded words');
}
const serverCourseMetricsSource = educationSource.slice(
  educationSource.indexOf('function applyServerLearningStats'),
  educationSource.indexOf('async function syncLearningState')
);
if (!serverCourseMetricsSource.includes('languages: languages.size')
  || !serverCourseMetricsSource.includes('finishedLanguages: finishedLanguages.size')) {
  throw new Error('Language and completed-course achievements must use server course progress');
}
const socialSyncSource = educationSource.slice(educationSource.indexOf('async function syncLearningState()'), educationSource.indexOf('async function syncLearningStage'));
for (const required of [
  "action: 'list'",
  "action: 'battle_list'",
  "edu_friends_count",
  "edu_battles_completed",
  "updateMetrics({ friends: friendsCount })",
  "edu_social_achievements_synced_at",
  "refreshAchievements()"
]) {
  if (!socialSyncSource.includes(required)) throw new Error('Social achievement sync is missing: ' + required);
}
const achievementMetrics = achievementStatsFn();
if (achievementMetrics.lessons !== 12 || achievementMetrics.xp !== 850 || achievementMetrics.streak !== 9
  || achievementMetrics.friends !== 3 || achievementMetrics.battles !== 2) {
  throw new Error('Achievements must merge live gamification totals with social counters instead of relying only on legacy storage');
}

// Adaptive learning regression: a missed item must return quickly, then expand intervals after recall.
const qualityStorage = new Map();
let reviewTime=Date.now();
const qualitySandbox = {
  window: { EDU:{} },
  Date:class extends Date {static now(){return reviewTime;}},
  localStorage: {
    getItem: key => qualityStorage.has(key) ? qualityStorage.get(key) : null,
    setItem: (key, value) => qualityStorage.set(key, String(value))
  },
  document: {
    body: null,
    head: { appendChild() {} },
    getElementById: () => null,
    createElement: () => ({})
  },
  console
};
const reviewMarker=educationSource.indexOf("const REVIEW_KEY = 'edu_spaced_review_v2'");
vm.runInNewContext(fs.readFileSync('learning-answers.js','utf8'),qualitySandbox);
vm.runInNewContext(educationSource.slice(educationSource.lastIndexOf('(function () {',reviewMarker),
  educationSource.indexOf('})();',reviewMarker)+5),qualitySandbox);
vm.runInNewContext(fs.readFileSync('edu-quality-system.js', 'utf8'), qualitySandbox, { filename: 'edu-quality-system.js:regression' });
const qualityExercise = { id: 'srs-regression-1', type: 'choice', prompt: 'Choose the correct form: She ___ ready.', answer: 'is', explanation: 'Use is with she.' };
const wrongSession = qualitySandbox.window.EDU.lessonEngine.createSession({ id: 'srs-regression', exercises: [qualityExercise] });
wrongSession.submit('wrong');
let qualityReport = qualitySandbox.window.EDU.quality.report('EN_A1');
let trackedMistake = qualityReport.mistakes[0];
if (!trackedMistake || trackedMistake.dueAt <= Date.now() || trackedMistake.dueAt > Date.now() + 11 * 60 * 1000) {
  throw new Error('A new mistake must be scheduled for a short retry interval');
}
const qualityEngine=qualitySandbox.window.EDU.lessonEngine;
const tryRecall=hint=>qualityEngine.createSession({deferXP:true,exercises:[qualityExercise]}).submit('is',hint);
tryRecall(false);
if(qualityEngine.getReviewQueue().length || qualityEngine.getReviewSchedule()[0].repetitions!==0)
  throw new Error('Immediate retries must not count as delayed recall');
reviewTime=trackedMistake.dueAt;
tryRecall(true);
if(qualityEngine.getReviewSchedule()[0].repetitions!==0 || qualityEngine.getReviewQueue().length)
  throw new Error('A hint should prompt a later retry, without advancing mastery');
const recallIntervals=[1,3,7,14,30,30];
for (const [index,expectedInterval] of recallIntervals.entries()) {
  reviewTime=qualityEngine.getReviewSchedule()[0].due;
  if(qualityEngine.getReviewQueue().length!==1 || qualitySandbox.window.EDU.quality.report('EN_A1').dueMistakes.length!==1)
    throw new Error('Lesson and skills queues must show the same due mistake');
  const correctSession = qualitySandbox.window.EDU.lessonEngine.createSession({ id: 'srs-regression', exercises: [qualityExercise] });
  correctSession.submit('is');
  qualityReport = qualitySandbox.window.EDU.quality.report('EN_A1');
  trackedMistake = qualityReport.mistakes[0];
  if (trackedMistake.dueAt !== qualityEngine.getReviewSchedule()[0].due ||
      trackedMistake.dueAt !== reviewTime+expectedInterval*86400000)throw new Error('Conflicting review times');
  if (trackedMistake.intervalDays !== expectedInterval || trackedMistake.repetitions !== index+1 ||
      trackedMistake.mastered !== (index>=2)) {
    throw new Error('Spaced repetition interval did not advance to ' + expectedInterval + ' day(s)');
  }
}
if (!trackedMistake.mastered || qualityReport.dueMistakes.length !== 0) {
  throw new Error('A repeatedly recalled item must be marked mastered and leave the due queue');
}
const lapseSession = qualitySandbox.window.EDU.lessonEngine.createSession({ id: 'srs-regression', exercises: [qualityExercise] });
lapseSession.submit('wrong');
qualityReport = qualitySandbox.window.EDU.quality.report('EN_A1');
trackedMistake = qualityReport.mistakes[0];
if (trackedMistake.mastered || trackedMistake.repetitions !== 0 || trackedMistake.dueAt > reviewTime + 11 * 60 * 1000) {
  throw new Error('A new mistake must revoke mastery and restart short-interval review');
}
// A second unit can reuse the same instruction. Only the exact missed question is due.
const skillEDU=qualitySandbox.window.EDU;
const similar={...qualityExercise,id:'srs-regression-2'};
reviewTime=trackedMistake.dueAt;
qualityEngine.createSession({deferXP:true,exercises:[similar]}).submit('wrong');
skillEDU.learningProgress={getFullCourseOverview:()=>({units:[{unlocked:true,unitIndex:0}]})};
skillEDU.authoredCurriculum={getLesson:()=>({exercises:[similar,qualityExercise]})};
let dueLesson;
skillEDU.courseUI={renderExercise:(_,session)=>{dueLesson=session.lesson;}};
skillEDU.quality.startMistakeReview({},'EN_A1');
if(dueLesson?.exercises.length!==1 || dueLesson.exercises[0].id!==qualityExercise.id ||
    skillEDU.quality.report('EN_A1').mistakes.length!==2)
  throw new Error('Two exercises with identical prompts must have separate review times');
skillEDU.quality.setContext('FR_A1');
for(let i=0;i<3;i++)qualityEngine.createSession({deferXP:true,exercises:[{...similar,id:'fr-1'}]}).submit('is',true);
const assistedSkill=skillEDU.quality.report('FR_A1').weak[0];
if(assistedSkill?.accuracy!==100 || assistedSkill.independentAccuracy!==0)
  throw new Error('Hints must inform recommendations without reducing correct answer counts');
console.log(`JavaScript syntax OK: ${sourceFiles.join(', ')} + ${inlineScripts.length} inline script(s); curriculum content OK for ${expectedCourses.length} courses with varied, typed exercises`);

if (html.includes('id="eduStreakFreezeCard"') || !html.includes('Бесплатная подписка закончилась')
  || !html.includes('Перейти к тарифам') || !html.includes('requireEduPremiumForLearning()')
  || !smartHandler.includes('trial_expired: trialExpired')) {
  throw new Error('Expired free Premium must be communicated and learning access gated with a plans CTA; streak freeze card must not appear in profile');
}
