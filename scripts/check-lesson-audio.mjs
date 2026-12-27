// Regression check for the packaged course audio. No browser, network or speech provider.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {assets} from './lesson-lines.mjs';

const read=file=>fs.readFileSync(file,'utf8');
const timers=new Map(), played=[], spoken=[];
let nextId=0;
class Player {
  constructor(){played.push(this);}
  play(){return new Promise((resolve,reject)=>{this.reject=reject;});}
  pause(){this.paused=true;}
  removeAttribute(name){delete this[name];}
  load(){}
}
const window={
  EDU:{}, Audio:Player,
  setTimeout(fn){timers.set(++nextId,fn);return nextId;},
  clearTimeout(id){timers.delete(id);},
  speechSynthesis:{cancel(){},speak(u){spoken.push(u);}},
  SpeechSynthesisUtterance:class {}
};
const tick=()=>{
  const ready=[...timers.values()];
  timers.clear();
  ready.forEach(fn=>fn());
};
vm.runInNewContext(read('learning-answers.js'),{window});
const source=read('education-engine.js');
const starts=[...source.matchAll(/\(function \(\) \{/g)].map(m=>m.index);
vm.runInNewContext(source.slice(starts[1],starts[2]),{window,console});
vm.runInNewContext(read('lesson-audio.js'),{window});
const {lessonEngine:engine,lessonAudio:audio}=window.EDU;
assert.ok(read('index.html').includes('src="lesson-audio.js?'));
assert.equal(audio.pathFor('  Hello! ','en-US'),audio.pathFor('Hello!','en'));
assert.notEqual(audio.pathFor('Salut','fr-FR'),audio.pathFor('Salut','es-ES'));
assert.equal(audio.pathFor('你好 (nǐ hǎo)','zh-CN'),audio.pathFor('你好','zh'));
assert.equal(engine.speak('  '),false);
assert.ok(engine.speak('Hello!','en-US'));
assert.equal(played[0].src,audio.pathFor('Hello!','en'));
assert.ok(engine.speak('Bonjour!','fr-FR',true));
assert.ok(played[0].paused);
assert.equal(played[1].playbackRate,.8);
assert.equal(played[1].preservesPitch,true);
played[0].reject(Error('Superseded'));
await Promise.resolve();
played[1].onplaying();
tick();
assert.equal(spoken.length,0);
played[1].onended();
assert.equal(timers.size,0);

assert.ok(engine.speak('  Guten   Morgen  ','de-DE'));
played.at(-1).onerror();
played.at(-1).reject(Error('Same failed load'));
await Promise.resolve();
tick();
assert.equal(spoken.length,1);
assert.equal(spoken[0].text,'Guten Morgen');
assert.equal(spoken[0].lang,'de-DE');
engine.speak('你好','zh-CN');
tick(); // startup timeout queues synthesis
engine.stopSpeaking();
tick();
assert.equal(spoken.length,1);
delete window.speechSynthesis;
let failed=0;
assert.ok(engine.speak('Hallo','de-DE',false,()=>failed++));
played.at(-1).onerror();
assert.equal(failed,1);
delete window.Audio;
assert.equal(engine.speak('Hello!','en-US'),false);

let count=0;
for (const [lang,rows] of Object.entries(assets)) {
  assert.ok(rows.length>0,lang);
  for(const {text,file} of rows){
    assert.equal(audio.pathFor(text,lang),file);
    assert.ok(fs.existsSync(file),'Missing recording for '+lang+' '+text+' — '+file);
    const data=fs.readFileSync(file);
    assert.ok(data.length>1000&&data[0]===255&&(data[1]&224)===224,'Invalid MP3 '+file);
    count++;
  }
}
console.log('Lesson voice OK: '+count+' MP3 clips, slow playback, cancellation and offline fallback.');
