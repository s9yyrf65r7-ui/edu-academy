// Exercise the deployed handlers using only synthetic rows, a local clock and stubbed I/O.
import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import assert from 'node:assert/strict';
import {guard} from './edge-fixture.mjs';

const viewer='897121101', peer='897121102';
const profile={telegram_id:peer,public_id:52,display_name:'Private nickname',username:'private_handle',
  avatar_url:'https://test.invalid/photo',last_activity_date:'2026-01-03',created_at:'private-date',
  role:'student',xp:37,current_streak:2,longest_streak:4};
const id='123e4567-e89b-12d3-a456-426614174000';
const battle={id,challenger_id:viewer,opponent_id:peer,winner_id:peer,status:'completed',questions:[]};
let link='pending',quota,quotaAllowed=true,network=0;
const db=async(path,options={})=>{
  if(path==='rpc/consume_friends_quota'){
    const args=JSON.parse(options.body);
    assert.equal(args.p_telegram_id,viewer);
    quota=args.p_action;
    return quotaAllowed;
  }
  if(path==='rpc/get_edu_weekly_leaderboard')return {
    success:true,users:[{...profile,rank:1,weekly_xp:27}],extra:peer,
  };
  if(path.startsWith('learning_profiles?')){
    if(path.includes('public_id=eq.'))return path.includes('public_id=eq.52&')?[profile]:[];
    if(path.includes('select=role&'))return [{role:'student'}];
    if(path.includes('role=eq.student'))return [profile,{telegram_id:viewer,public_id:61}];
    if(path.includes('telegram_id=in.'))return [profile];
    if(path.includes('select=telegram_id&'))return [{telegram_id:viewer}];
  }
  if(path.startsWith('learning_friendships?')){
    if(options.method==='DELETE')return [{id}];
    return [{id,user_a:viewer,user_b:peer,requested_by:peer,status:link}];
  }
  if(path.startsWith('premium_subscriptions?'))return [{expires_at:'2099-01-01'}];
  if(path.startsWith('learning_activity_days?'))return [{lessons_completed:2}];
  if(path.startsWith('learning_battles?'))return [battle];
  if(path.startsWith('learning_battle_answers?'))return [{telegram_id:peer,points:100}];
  throw Error('Unexpected fixture table');
};
const warnings=[];
function load(slug,extra=''){
  let handler;
  const source=fs.readFileSync('supabase/functions/'+slug+'/index.ts','utf8').replace(/^import .*$/gm,'');
  new Function('Deno','query','fetch','console',stripTypeScriptTypes(guard+source)+'\n'+extra)(
    {env:{get:k=>k==='SUPABASE_SECRET_KEYS'?'{}':'local'},serve:fn=>handler=fn},db,
    ()=>{network++;throw Error('Network disabled');},{warn:line=>warnings.push(line),error:()=>{}});
  return handler;
}
const request=body=>new Request('https://edu.test/',{method:'POST',body});
const friends=load('friends','db=query; dbCount=async()=>1; verifyTelegram=async v=>v==="fixture"?{id:"'+viewer+'"}:null;');
async function social(action,fields={},status=200){
  const response=await friends(request(JSON.stringify({action,initData:'fixture',...fields})));
  assert.equal(response.status,status,action);
  assert.equal(response.headers.get('cache-control'),'no-store');
  const raw=await response.text();
  for(const field of [viewer,peer,'telegram_id','user_a','user_b','requested_by','opponent_id','challenger_id',
    'winner_id','winnerId','test.invalid','private_handle','private-date','avatar_url','username']){
    assert.ok(!raw.includes(field),action+' returned a private field');
  }
  return JSON.parse(raw);
}
await social('list',{initData:''},401);
await social('profile',{targetId:peer},400);
const target={targetPublicId:'000052'};
const pending=await social('list');
assert.equal(pending.incoming[0].user.display_name,'Ученик 000052');
assert.ok(!pending.incoming[0].user.last_activity_date);
assert.equal((await social('search',{username:'000052'})).users[0].relation,'incoming');
const stranger=await social('profile',target);
assert.equal(quota,'search');
assert.equal(stranger.profile.display_name,'Ученик 000052');
assert.ok(!stranger.profile.last_activity_date&&!stranger.recentActivity);
assert.equal((await social('leaderboard')).users[1].mine,true);
const weekly=await social('weekly_leaderboard');
assert.equal(quota,'leaderboard');
assert.equal(weekly.users[0].display_name,'Ученик 000052');
assert.equal(weekly.users[0].weekly_xp,27);
link='accepted';
assert.equal((await social('list')).friends[0].user.display_name,profile.display_name);
const friend=await social('profile',target);
assert.equal(friend.recentActivity.lessons,2);
assert.equal(friend.profile.last_activity_date,profile.last_activity_date);
const history=await social('battle_list');
assert.equal(history.battles[0].isChallenger,true);
assert.equal(history.battles[0].won,false);
assert.equal(history.battles[0].opponent.public_id,52);
const state=await social('battle_state',{battleId:id});
assert.equal(state.battle.opponentPublicId,52);
assert.equal(state.battle.won,false);
assert.equal(state.battle.opponentScore,100);
await social('remove',target);
quotaAllowed=false;
await social('weekly_leaderboard',{},429);

for(const [slug,limit] of Object.entries({'friends':12000,'smart-handler':12000,'telegram-cancel':12000,
  'edu-broadcast':32768,'telegram-payment':262144})){
  const handler=load(slug);
  for(const [input,status] of [['{',400],['[]',400],['я'.repeat(limit/2+1),413],['{}',401]]){
    const response=await handler(request(input));
    assert.equal(response.status,status,slug);
    assert.equal(response.headers.get('cache-control'),'no-store');
    assert.equal(response.headers.get('x-content-type-options'),'nosniff');
  }
}
const payment=load('telegram-payment','verifyInitData=async()=>"123456";telegram=async()=>"local-link";');
for(let i=0;i<11;i++){
  const response=await payment(request(JSON.stringify({action:'create_invoice',initData:'fixture',plan:'week_v3'})));
  assert.equal(response.status,i<10?200:429);
}
const reminders=load('edu-reminders');
assert.equal((await reminders(request('{}'))).status,401);
const broadcast=load('edu-broadcast','verifyInitData=async()=>"123456";db=query;');
const noStaff=await broadcast(request(JSON.stringify({action:'status',initData:'fixture'})));
assert.equal(noStaff.status,403);
assert.equal(network,0);
assert.ok(warnings.length>0);
for(const event of warnings)assert.deepEqual(Object.keys(JSON.parse(event)).sort(),['count','event','minute','status']);
console.log('Social privacy, battle results, request limits, billing throttle and safe logs OK.');
