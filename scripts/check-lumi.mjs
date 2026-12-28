// Execute the actual learning-sync handler with no credentials or network.
import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import assert from 'node:assert/strict';
const source=fs.readFileSync('supabase/functions/learning-sync/index.ts','utf8').replace(/^import .*$/gm,'');
import {guard} from './edge-fixture.mjs';
const local=stripTypeScriptTypes(guard+source);
let role='student';
let handler, call, prepared, reject=false;
const telegram=async(url,options)=>{
  if(url.endsWith('/getMe'))return Response.json({ok:true,result:{username:'ExampleBot'}});
  assert.ok(url.endsWith('/savePreparedInlineMessage'));
  prepared=JSON.parse(options.body);
  return Response.json({ok:!reject,result:{id:'saved'}});
};
const course=code=>code==='de:A1'?{units:[{},{}],code}:null;
const attempt=lesson_key=>({lesson_key,course_key:'de:A1'});
new Function('Deno','fetch','practiceCore','rpc','attempts',local+`
  verifyTelegram=async init=>init==='local'?{id:17}:null;
  ensureProfile=async()=>{};
  db=rpc;
  completedAttempts=attempts;
`)({env:{get:()=> 'local'},serve:fn=>handler=fn},telegram,{course},async(path,options)=>{
  if(path.startsWith('learning_profiles?'))return [{role}];
  call={path,body:JSON.parse(options.body)};
  return {success:true};
},async()=>['learn','challenge','practice','practice'].map(x=>attempt('de:A1:unit-1:'+x)));
const post=async(action,body={})=>handler(new Request('https://edu.test/',{method:'POST',
  body:JSON.stringify({action,initData:'local',telegramId:'34',...body})}));
const lesson='de:A1:unit-1:learn';
assert.equal((await post('feedback_get',{initData:'invalid',lesson})).status,401);
assert.equal((await post('feedback_save',{lesson,stars:0,comment:'miss'})).status,400);
assert.equal((await post('feedback_save',{lesson,stars:5,comment:'x'.repeat(401)})).status,400);
assert.ok(!call);
await post('feedback_save',{lesson,stars:4,comment:' Good '});
assert.deepEqual(call,{path:'rpc/edu_lesson_feedback',body:{
  p_id:'17',p_action:'feedback_save',p_lesson:lesson,p_stars:4,p_comment:'Good'}});
for(const action of ['admin_users','admin_feedback','admin_campaign_stats','admin_daily_stats']){
  assert.equal((await post(action,{role:'owner'})).status,403);
}
assert.equal(call.body.p_action,'feedback_save');
role='admin';
await post('admin_feedback',{p_id:'34'});
assert.equal(call.body.p_action,'admin_feedback');
assert.equal(call.body.p_id,'17');
assert.equal((await post('progress_share',{courseKey:'fake',native:true})).status,400);
assert.ok(!prepared);
const params={courseKey:'de:A1',native:true,caption:'Fake stats',photo_url:'https://example.com'};
const res=await (await post('progress_share',params)).json();
assert.equal(res.id,'saved');
assert.equal(prepared.user_id,17);
assert.ok(prepared.result.photo_url.endsWith('/edu-academy/lumi-share.jpg'));
assert.match(prepared.result.caption,/Пройдено тем · 1 из 2\nЗачтено этапов · 3 из 6/);
assert.doesNotMatch(prepared.result.caption,/Fake|17|ref_/);
reject=true;
const back=await (await post('progress_share',{...params,locale:'en'})).json();
assert.equal(back.id,null);
assert.match(back.caption,/Topics completed · 1 \/ 2/);
assert.equal(back.url,'https://t.me/ExampleBot');
console.log('Lesson feedback identity, input validation, confirmed share stats and fallback OK');
