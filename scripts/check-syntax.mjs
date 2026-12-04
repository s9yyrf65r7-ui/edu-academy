import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('index.html', 'utf8');
const sourceFiles = ['english-a1-curriculum.js', 'multilingual-curriculum.js', 'education-engine.js'];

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

const sandbox = { window: {}, console };
sourceFiles.slice(0, 2).forEach((path) => {
  vm.runInNewContext(fs.readFileSync(path, 'utf8'), sandbox, { filename: path });
});

const authored = sandbox.window.EDU?.authoredCurriculum;
if (!authored) throw new Error('Authored curriculum did not initialize');

const expectedCourses = [
  { language: 'en', level: 'A1', units: 13, exercises: 8, minWords: 10 },
  { language: 'en', level: 'A2', units: 8, exercises: 8, minWords: 10 },
  { language: 'en', level: 'B1', units: 6, exercises: 8, minWords: 10 },
  { language: 'en', level: 'B2', units: 6, exercises: 8, minWords: 10 },
  { language: 'en', level: 'C1', units: 6, exercises: 8, minWords: 10 },
  { language: 'en', level: 'C2', units: 6, exercises: 8, minWords: 10 },
  { language: 'de', level: 'A1', units: 8, exercises: 8, minWords: 10 },
  { language: 'de', level: 'A2', units: 6, exercises: 8, minWords: 10 },
  { language: 'de', level: 'B1', units: 5, exercises: 8, minWords: 10 },
  { language: 'de', level: 'B2', units: 5, exercises: 8, minWords: 10 },
  { language: 'de', level: 'C1', units: 5, exercises: 8, minWords: 10 },
  { language: 'de', level: 'C2', units: 5, exercises: 8, minWords: 10 },
  { language: 'es', level: 'A1', units: 8, exercises: 8, minWords: 10 },
  { language: 'es', level: 'A2', units: 6, exercises: 8, minWords: 10 },
  { language: 'es', level: 'B1', units: 5, exercises: 8, minWords: 10 },
  { language: 'es', level: 'B2', units: 5, exercises: 8, minWords: 10 },
  { language: 'es', level: 'C1', units: 5, exercises: 8, minWords: 10 },
  { language: 'es', level: 'C2', units: 5, exercises: 8, minWords: 10 },
  { language: 'fr', level: 'A1', units: 8, exercises: 8, minWords: 10 },
  { language: 'fr', level: 'A2', units: 6, exercises: 8, minWords: 10 },
  { language: 'fr', level: 'B1', units: 5, exercises: 8, minWords: 10 },
  { language: 'fr', level: 'B2', units: 5, exercises: 8, minWords: 10 },
  { language: 'fr', level: 'C1', units: 5, exercises: 8, minWords: 10 },
  { language: 'fr', level: 'C2', units: 5, exercises: 8, minWords: 10 },
  { language: 'zh', level: 'HSK 1', units: 8, exercises: 8, minWords: 10 },
  { language: 'zh', level: 'HSK 2', units: 6, exercises: 8, minWords: 10 },
  { language: 'zh', level: 'HSK 3', units: 5, exercises: 8, minWords: 10 },
  { language: 'zh', level: 'HSK 4', units: 5, exercises: 8, minWords: 10 },
  { language: 'zh', level: 'HSK 5', units: 5, exercises: 8, minWords: 10 },
  { language: 'zh', level: 'HSK 6', units: 5, exercises: 8, minWords: 10 }
];

for (const expected of expectedCourses) {
  const units = authored.getCourse(expected.language, expected.level);
  if (!Array.isArray(units) || units.length !== expected.units) {
    throw new Error(`${expected.language} ${expected.level}: expected ${expected.units} units, got ${Array.isArray(units) ? units.length : typeof units}; available: ${Object.keys(authored[expected.language] || {}).join(', ')}`);
  }
  units.forEach((unit, index) => {
    if ((unit.exercises || []).length !== expected.exercises) {
      throw new Error(`${expected.language} unit ${index + 1}: expected ${expected.exercises} exercises`);
    }
    if ((unit.vocab || []).length < expected.minWords) {
      throw new Error(`${expected.language} unit ${index + 1}: vocabulary below ${expected.minWords} items`);
    }
    if (!unit.theory || !unit.dialogue || !unit.reading) {
      throw new Error(`${expected.language} unit ${index + 1}: missing theory, dialogue or reading`);
    }
    unit.exercises.forEach((exercise, exerciseIndex) => {
      if (!exercise.prompt || !exercise.answer || !exercise.explanation || !exercise.hint || !exercise.hint2) {
        throw new Error(`${expected.language} unit ${index + 1}, exercise ${exerciseIndex + 1}: incomplete learning content`);
      }
      if (expected.language !== 'en' && /^(Переведите|Скажи|Составьте|Произнеси)/.test(exercise.prompt) && /[A-Za-z]{3,}/.test(exercise.prompt)) {
        throw new Error(`${expected.language} unit ${index + 1}, exercise ${exerciseIndex + 1}: mixed-language Russian prompt`);
      }
      if (exercise.options && new Set(exercise.options).size !== exercise.options.length) {
        throw new Error(`${expected.language} unit ${index + 1}, exercise ${exerciseIndex + 1}: duplicate answer options`);
      }
      if (['choice', 'listening'].includes(exercise.type) && !(exercise.options || []).includes(exercise.answer)) {
        throw new Error(`${expected.language} unit ${index + 1}, exercise ${exerciseIndex + 1}: answer missing from options`);
      }
    });
  });
}

console.log(`JavaScript syntax OK: ${sourceFiles.join(', ')} + ${inlineScripts.length} inline script(s); curriculum content OK for ${expectedCourses.length} courses`);
