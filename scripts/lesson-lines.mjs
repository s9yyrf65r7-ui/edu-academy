// Read the same course data used by the lesson UI and the older battle bank.
import {courseFiles} from './build-learning.mjs';
import fs from 'node:fs';
import vm from 'node:vm';
import {pathToFileURL} from 'node:url';

const read = file => fs.readFileSync(file, 'utf8');
const scope = {window:{}, console};
function run(file) { vm.runInNewContext(read(file), scope, {filename:file}); }
for (const file of courseFiles.slice(0,2)) run(file);
const EDU = scope.window.EDU;
const languages = ['en','de','es','fr','zh'];
const units = lang => Object.values(EDU.authoredCurriculum[lang]).filter(Array.isArray).flat();
const listening = unit => unit.exercises.filter(x=>x.type==='listening').map(x=>x.audioText);
const battle = languages.map(lang=>units(lang).flatMap(listening));
for (const file of courseFiles.slice(2)) run(file);
run('goal-practice.js');
run('lesson-audio.js');
const study = read('study.js');
function table(name) {
  const match=study.match(new RegExp('const '+name+'\\s*=\\s*(\\[[\\s\\S]*?\\n\\s*\\]);'));
  if (!match) throw Error('Cannot read '+name+' from study.js');
  return vm.runInNewContext(match[1]);
}
const starters=table('starters'), greetings=table('phrases');
export const lines = {};
for (const [i,lang] of languages.entries()) {
  const phrases=new Set();
  const add=phrase=>{
    const clean=phrase.replace(/\s+/g,' ').trim();
    if(clean) phrases.add(clean);
  };
  greetings.forEach(row=>add(row[i]));
  for(let n=0;n<EDU.phrases.count;n++) add(EDU.phrases.scene(n,lang).text);
  for(const entry of starters) entry[i+3].split('|').forEach(add);
  for(const unit of units(lang)) listening(unit).forEach(add);
  battle[i].forEach(add);
  for(const scene of EDU.cases[lang]) scene.lines.forEach(add);
  for(const [level,course] of Object.entries(EDU.authoredCurriculum[lang])) {
    if(!Array.isArray(course)) continue;
    course.forEach((unit,index)=>{
      for(const section of unit.lessonGuide.sections) {
        for(const example of section.examples) {
          const phrase=example.split(/\s*—\s*/)[0].replace(/^[AB]:\s*/,'').trim();
          const spoken=lang==='zh'?phrase.replace(/\s*\([^)]*\)/g,''):
            lang==='en'&&level==='A0'&&index<4?'Letter '+phrase:phrase;
          if(!/[А-Яа-яЁё]|___|→/.test(spoken)) add(spoken);
        }
      }
      for(const entry of unit.vocab||[]) {
        const [word,translation]=entry.split(/\s+[—–-]\s+/);
        if(translation) add(lang==='zh'?word.replace(/\s*\([^)]*\)\s*$/,''):word);
      }
    });
  }
  lines[lang]=[...phrases];
}
export const assets = {};
const seen = new Set();
for (const [lang, texts] of Object.entries(lines)) {
  assets[lang]=texts.map(text=>{
    const file=EDU.lessonAudio.pathFor(text,lang);
    if(!file || seen.has(file)) throw Error('Invalid or duplicate recording path for '+lang+' '+text);
    seen.add(file);
    return {text,file};
  });
}
if(import.meta.url===pathToFileURL(process.argv[1]).href) console.log(JSON.stringify(assets));
