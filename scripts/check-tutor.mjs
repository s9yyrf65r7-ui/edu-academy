// Exercise the deployed handler in isolation. Nothing leaves this process.
import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import assert from 'node:assert/strict';
const read=file=>fs.readFileSync('supabase/functions/ai-tutor/'+file+'.ts','utf8');
const code=['topics','stream','index'].map(read).join('\n').replace(/^import .*$/gm,'').replace(/^export /gm,'');
const js=stripTypeScriptTypes(code);
let free=false,previews=3;
let handler,provider,refunds=0,mode='stream',output,attempts=[],requests=[];
const Deno={serve:fn=>{handler=fn;},env:{get:key=>({SUPABASE_URL:'https://test.invalid',SUPABASE_SERVICE_ROLE_KEY:'fake',TELEGRAM_BOT_TOKEN:'fake',OPENAI_API_KEY:'fake'})[key]}};
const json=Response.json.bind(Response);
const fetch=async(url,options)=>{
  const u=new URL(url),table=u.pathname.split('/').at(-1);
  requests.push(u);
  if(table==='edu_preview'){
    const call=JSON.parse(options.body);assert.ok(call.p_token);
    if(call.p_release)return json(++previews);
    if(previews<=0)return json(-1);
    return json(--previews);
  }
  if(table==='premium_subscriptions')return json(free?[]:[{expires_at:'2100-01-01'}]);
  if(table==='learning_profiles')return json([{role:'student'}]);
  if(table==='consume_ai_tutor_quota')return json(true);
  if(table==='release_ai_tutor_quota'){refunds++;return json(true);}
  if(table==='ai_learning_memory')return json([]);
  if(table==='learning_course_progress')return json([{completed_lessons:attempts.filter(a=>a.completed).length}]);
  if(table==='learning_lesson_attempts')return json(attempts);
  if(mode==='busy-'+table){
    if(table==='responses')assert.match(JSON.parse(options.body).instructions,/В голосовом чате/);
    return json({error:{message:'Too many requests for this API key. Wait 25 s.'}},{status:429});
  }
  if(table==='speech'){
    const body=JSON.parse(options.body);
    assert.equal(body.voice,'nova');
    assert.equal(body.model,'tts-1-hd');
    assert.equal(body.response_format,mode==='live'?'pcm':'mp3');
    if(mode!=='live')return new Response(new Uint8Array([1,2]),{headers:{'Content-Type':'audio/mpeg'}});
    return new Response(new ReadableStream({start(controller){output=controller;}}),{headers:{'Content-Type':'application/octet-stream'}});
  }
  if(table==='transcriptions'){
    if(mode==='busy-responses')return json({text:'Когда урок?'});
    assert.equal(options.body.get('language'),'fr');
    assert.ok(!options.body.get('prompt').includes('gare'));
    return json({text:'Où est la gare ?'});
  }
  if(table==='responses'){
    provider=JSON.parse(options.body);
    if(mode==='reject'&&provider.stream)return json({error:'stream not supported'},{status:400});
    if(!provider.stream||mode==='json')return json({output:[{content:[{type:'output_text',text:'Пример'}]}]});
    return new Response(new ReadableStream({start(controller){output=controller;}}),{headers:{'Content-Type':'text/event-stream; charset=utf-8'}});
  }
  throw Error('Unexpected request');
};
// Isolate the authenticated post-login handler. Never use a real session, key or payment.
const {topics,describeProgress}=new Function('Deno','fetch',js+
  '\nverifyTelegram=async id=>({id});return {topics,describeProgress}')(Deno,fetch);
const send=(ctx,stream=true,id='41')=>handler(new Request('https://test.invalid',{
  method:'POST',body:JSON.stringify({message:'Продолжим',initData:id,stream,context:ctx})}));
const event=data=>{
  const bytes=new TextEncoder().encode('data: '+JSON.stringify(data)+'\r\n\r\n');
  for(const byte of bytes)output.enqueue(Uint8Array.of(byte));
};
assert.equal(Object.keys(topics).length,31);
for(const [key,names] of Object.entries(topics)){
  assert.ok(names.every(Boolean),key);
  assert.ok(describeProgress(key,0,[],{}).includes(names[0]));
}
const pass=(unit,phase)=>({lesson_key:'en:A1@v2:unit-'+unit+':'+phase,score:95,completed:true});
attempts=[pass(3,'learn'),pass(1,'learn')];
const context={language:'en',level:'A1',lesson:{unit:1,stage:'practice',answered:2,total:6}};
const response=await send(context);
assert.equal(response.status,200);
assert.match(response.headers.get('content-type'),/event-stream/);
assert.match(provider.instructions,/Следующий шаг: тема 1 .*тренировка/);
assert.match(provider.instructions,/с задания 3/);
assert.ok(provider.stream);
assert.ok(!provider.store);
for(const u of requests.filter(u=>u.pathname.includes('learning_'))){
  assert.equal(u.searchParams.get('telegram_id'),'eq.41');
  if(!u.pathname.includes('memory')&&!u.pathname.endsWith('profiles'))assert.equal(u.searchParams.get('course_key'),'eq.en:A1@v2');
}
const reader=response.body.getReader(),decode=r=>new TextDecoder().decode(r.value);
event({type:'response.reasoning.delta',delta:'PRIVATE'});
event({type:'response.output_text.delta',delta:'При'});
assert.equal(decode(await reader.read()),'data: {"delta":"При"}\n\n');
event({type:'response.output_text.delta',delta:'вет!'});
event({type:'response.completed'});
assert.match(decode(await reader.read()),/вет!/);
assert.match(decode(await reader.read()),/"reply":"Привет!"/);
assert.equal((await reader.read()).done,true);
assert.equal(refunds,0);
const interrupted=await send(context);
event({type:'response.output_text.delta',delta:'part'});
output.close();
assert.match(await interrupted.text(),/"success":false/);
assert.equal(refunds,1);
requests=[];attempts=[];mode='reject';
const fallback=await send({language:'zh',level:'HSK 1',lesson:{unit:8,stage:'challenge',answered:5,total:6}},true,'42');
assert.equal((await fallback.json()).reply,'Пример');
assert.match(provider.instructions,/Следующий шаг: тема 1 /);
assert.doesNotMatch(provider.instructions,/с задания 6/);
assert.equal(requests.filter(u=>u.pathname.includes('consume_ai')).length,1);
assert.ok(requests.some(u=>u.searchParams.get('telegram_id')==='eq.42'&&u.searchParams.get('course_key')==='eq.zh:HSK 1'));
mode='json';
for(const stream of [false,true])assert.equal((await (await send(context,stream)).json()).reply,'Пример');
assert.equal((await (await send({...context,mode:'writing_review'})).json()).reply,'Пример');
assert.ok(!provider.stream);
assert.equal(provider.max_output_tokens,900);
assert.equal(refunds,1);
attempts=[{...pass(1,'learn'),completed:false}];
await send({...context,plan:{goal:0,minutes:10,last:0}},false);
assert.match(provider.instructions,/путешествия, 10 минут/);
assert.match(provider.instructions,/Где вокзал/);
assert.match(provider.instructions,/незачтённые этапы/);
attempts.unshift(pass(1,'learn'));
await send({...context,plan:{goal:'invalidGoal',minutes:10}},false);
assert.doesNotMatch(provider.instructions,/незачтённые этапы|invalidGoal/);
requests=[];
const form=new FormData();
form.append('context',JSON.stringify({language:'fr',mode:'pronunciation'}));
form.append('initData','41');
form.append('audio',new Blob(['sample'],{type:'audio/webm'}),'voice.webm');
const voice=await handler(new Request('https://test.invalid',{method:'POST',body:form}));
assert.deepEqual(await voice.json(),{success:true,transcript:'Où est la gare ?'});
assert.ok(!requests.some(r=>r.pathname.endsWith('responses')||r.pathname.includes('learning_lesson_attempts')));
assert.ok(requests.some(r=>r.pathname.endsWith('consume_ai_tutor_quota')));
form.set('context',JSON.stringify({language:'en',level:'A1'}));
form.set('initData','63');
for(const endpoint of ['transcriptions','responses','speech']){
  mode='busy-'+endpoint;requests=[];
  const before=refunds;
  const body=endpoint==='speech'?JSON.stringify({action:'speech',text:'Hi',initData:'63'}):form;
  const busy=await handler(new Request('https://test.invalid',{method:'POST',body}));
  assert.equal(busy.status,429);
  const result=await busy.json();
  assert.equal(result.shared,true);
  assert.equal(result.retry_after,25);
  assert.equal(result.transcript,endpoint==='responses'?'Когда урок?':undefined);
  assert.equal(requests.filter(u=>u.pathname.endsWith('/'+endpoint)).length,1);
  assert.equal(requests.filter(u=>u.pathname.endsWith('/responses')).length,endpoint==='responses'?1:0);
  assert.equal(refunds-before,endpoint==='speech'?0:1);
}
const speak=live=>handler(new Request('https://test.invalid',{method:'POST',
  body:JSON.stringify({action:'speech',text:'Hi',initData:'65',live})}));
requests=[];mode='live';
const live=await speak(true);
assert.match(live.headers.get('content-type'),/^audio\/pcm/);
const chunks=live.body.getReader();
output.enqueue(new Uint8Array([1,2,3]));
assert.deepEqual((await chunks.read()).value,new Uint8Array([1,2,3]));
output.enqueue(new Uint8Array([4]));
output.close();
assert.deepEqual((await chunks.read()).value,new Uint8Array([4]));
assert.equal((await chunks.read()).done,true);
assert.equal(requests.filter(u=>u.pathname.endsWith('/speech')).length,1);
mode='json';
assert.equal((await (await speak(false)).json()).audio,'AQI=');
console.log('Tutor OK: progress, text and audio streaming, interrupted stream refund, replay and JSON fallback.');

free=true;
mode='stream';
assert.equal((await speak(true)).status,403);
const demo=await send(context,true,"78");
output.close();
assert.match(await demo.text(),/success.*false/);
assert.equal(previews,3);
for(let i=0;i<3;i++)assert.equal((await send(context,false,"78")).status,200);
assert.equal((await send(context,true,"78")).status,403);
assert.equal((await send({...context,mode:'writing_review'})).status,403);
assert.equal(previews,0);
