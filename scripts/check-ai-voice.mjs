import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync('index.html','utf8');
const start=html.indexOf('function eduAiLocaleForText(');
const end=html.indexOf('function eduAiVoiceStatus',start);
assert.ok(start>=0&&end>start,'AI voice language detector missing');
const source=html.slice(start,end);
const detector=new Function('eduAiSelectedLanguage','eduAiLocale',source+'; return eduAiLocaleForText;');
const en=detector('en',()=> 'en-US');
const zh=detector('zh',()=> 'zh-CN');
assert.equal(en('Это объяснение на русском языке.'),'ru-RU');
assert.equal(en('This is an English explanation.'),'en-US');
assert.equal(zh('你好，我叫安娜。'),'zh-CN');
assert.equal(zh('Это русское объяснение.'),'ru-RU');
const engine=fs.readFileSync('education-engine.js','utf8');
assert.ok(engine.includes('recognizeSpeech(lang)'),'Lesson speaking exercises must use the browser speech recognizer');
assert.ok(engine.includes('language: speechLocale'),'Lesson engine must receive the selected course language locale');
assert.ok(engine.includes('recognition.lang = lang'),'Speech recognition must be configured for the selected language');
const segmentStart=html.indexOf('function eduAiSpeechSegments(');
const segmentEnd=html.indexOf('function eduAiSpeak(',segmentStart);
assert.ok(segmentStart>=0&&segmentEnd>segmentStart,'Mixed-language speech segmentation missing');
const segmentSource=html.slice(segmentStart,segmentEnd);
const segmenter=new Function('eduAiLocale',segmentSource+'; return eduAiSpeechSegments;');
const mixed=segmenter(()=> 'en-US')('Привет! I am happy. 你好');
assert.deepEqual(mixed.map(item=>item.locale),['ru-RU','en-US','zh-CN']);
assert.deepEqual(mixed.map(item=>item.text),['Привет!','I am happy.','你好']);
const german=segmenter(()=> 'de-DE')('Guten Morgen. Я изучаю Deutsch.');
assert.deepEqual(german.map(item=>item.locale),['de-DE','ru-RU','de-DE']);
assert.ok(html.includes('function eduAiSpeakNeural(text)') && html.includes("action:'speech'"),'Assistant voice replies must use neural TTS rather than browser speech synthesis');
assert.ok(html.includes('let eduAiSpeechRequestId=0') && html.includes('if(requestId!==eduAiSpeechRequestId)return'), 'AI speech must cancel stale responses');
assert.ok(html.includes("functions.invoke('ai-tutor',{body:{action:'speech'"), 'Voice replies must use the neural speech endpoint');
assert.ok(html.includes('eduAiAudioPlayback.onended'), 'Voice playback must handle completion and resume the conversation session');
const gateCode=html.slice(html.indexOf('function eduAiVoiceGate('),html.indexOf('async function eduAiStartContinuousCapture('));
const gate=new Function(gateCode+';return eduAiVoiceGate;')();
function listen(level,step=20){
  const next=gate(0),events=[];
  for(let now=step;now<=21000;now+=step){
    const state=next(now,level(now));
    if(state==='start')events.push(now);
    if(state==='cancel'||state==='send')return [state,now,...events];
  }
}
for(const sound of [
  ()=>0, ()=>0.04, t=>t<120?0.25:0.001, t=>t%1400<100?0.18:0.004,
  t=>0.026+Math.sin(t)*0.001
])assert.deepEqual(listen(sound),['cancel',20000]);
const voice=t=>t%120<60?0.025:0.073;
for(const fps of [10,16,33,50]){
  const [outcome,end,onset]=listen(t=>t>=4200&&t<7600&&(t<4900||t>=6200)?voice(t):0.001,fps);
  assert.equal(outcome,'send');
  assert.ok(onset>=4300&&onset<4900);
  assert.ok(end>=8450&&end<=8550,'Wait through a hesitant opening and respond within 950 ms after the final word');
}
assert.equal(listen(t=>t>2000&&t<2340?voice(t):0)[0],'send');
const shortWord=[.018,.112,.195,.207,.214,.210,.193,.163,.113,.062,.029,.008];
assert.equal(listen(t=>shortWord[t/20-50]||0)[0],'send');
assert.equal(listen(voice)[0],'send');
assert.equal(listen(t=>t<250?0.12:0.002,500)[0],'cancel');
console.log('AI voice locale OK: Russian explanations and target-language speech use the appropriate locale.');
