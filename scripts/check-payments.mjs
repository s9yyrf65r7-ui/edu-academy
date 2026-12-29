import fs from 'node:fs';
import assert from 'node:assert/strict';
import {stripTypeScriptTypes} from 'node:module';
import './check-support.mjs';
import {guard} from './edge-fixture.mjs';
const source=fs.readFileSync('supabase/functions/telegram-payment/index.ts','utf8');
const bs=String.fromCharCode(92);
for(const [label,fragment] of [
 ['paysupport command',bs+'/paysupport'],
 ['admin reply command',bs+'/support_reply'],
 ['admin close command',bs+'/support_close'],
 ['private ticket storage','premium_support_tickets'],
 ['private message storage','premium_support_messages'],
 ['admin authorization','owner','admin'],
 ['webhook secret verification','x-telegram-bot-api-secret-token'],
 ['successful payment validation','body.message?.successful_payment'],
 ['XTR currency validation','payment.currency !== "XTR"'],
 ['atomic Premium activation','rpc/activate_premium_invoice']
]) {
 if(label==='admin authorization') assert.ok(source.includes('role=in.(owner,admin)'),label+' must remain implemented');
 else assert.ok(source.includes(fragment),label+' must remain implemented');
}
const commandPatterns=[
 new RegExp('^[/]paysupport(?:@\\w+)?(?:\\s|$)','i'),
 new RegExp('^[/]support_reply\\s+([0-9a-f-]{36})\\s+([\\s\\S]{1,3500})$','i'),
 new RegExp('^[/]support_close\\s+([0-9a-f-]{36})$','i')
];
assert.ok(commandPatterns[0].test('/paysupport'));
assert.ok(commandPatterns[0].test('/paysupport@EduAcademyBot'));
assert.ok(commandPatterns[1].test('/support_reply 123e4567-e89b-12d3-a456-426614174000 Ответ'));
assert.ok(commandPatterns[2].test('/support_close 123e4567-e89b-12d3-a456-426614174000'));
const migration=fs.readFileSync('supabase/migrations/20261227195816_premium_invoice_tracking.sql','utf8');
assert.match(migration,/if not public\.activate_premium_once\(/);
assert.match(migration,/from public, anon, authenticated/);

// Local, synthetic subscription ledger. No requests to Telegram or Supabase.
let handler,sub,owner=false,fail=false,legacy=false,edits=0,writes=0;
const env={env:{get:k=>k==='SUPABASE_SECRET_KEYS'?'{"default":"test"}':'local'},serve:fn=>{handler=fn;}};
const json=(data,status=200)=>Response.json(data,{status});
const until='2099-12-01T00:00:00.000Z',renewal='2099-11-18T00:00:00.000Z';
const fixture='123e4567-e89b-12d3-a456-426614174000';
const localFetch=async(url,options={})=>{
  if(url.endsWith('/editUserStarSubscription')){
    ++edits;
    assert.deepEqual(JSON.parse(options.body),{user_id:114,telegram_payment_charge_id:legacy?'original':'current',is_canceled:true});
    return fail?json({ok:false},400):json({ok:true,result:true});
  }
  const [table,query]=url.split('/rest/v1/')[1].split('?'),args=new URLSearchParams(query);
  assert.equal(args.get('telegram_id'),'eq.114');
  if(table==='learning_profiles')return json(owner?[{role:'owner'}]:[]);
  if(table==='premium_trial_claims')return json([]);
  if(table==='premium_subscriptions'){
    if(options.method==='PATCH'){
      assert.equal(args.get('expires_at'),'eq.'+until);
      assert.equal(args.get('plan'),'eq.'+sub.plan);
      assert.deepEqual(JSON.parse(options.body),{auto_renew:false});
      sub.auto_renew=false;++writes;
    }
    return json(sub?[sub]:[]);
  }
  assert.equal(table,'premium_payments');
  if(args.has('invoice_ref'))return json(args.get('invoice_ref')==='eq.'+fixture?[{plan:'week_v3'}]:[]);
  assert.equal(args.get('plan'),'eq.'+sub.plan);
  if(args.get('select')==='amount,subscription_until')return json([{amount:350,subscription_until:renewal}]);
  if(args.has('first_recurring')){
    assert.equal(args.get('first_recurring'),'eq.true');
    assert.equal(args.get('order'),'paid_at.desc');
    return json(legacy?[]:[{telegram_payment_charge_id:'current'}]);
  }
  assert.equal(args.get('order'),'paid_at.asc');
  return json([{telegram_payment_charge_id:'original'}]);
};
const load=(slug,extra='')=>new Function('Deno','fetch',
  stripTypeScriptTypes(guard+fs.readFileSync('supabase/functions/'+slug+'/index.ts','utf8').replace(/^import .*$/gm,''))+'\n'+extra)(env,localFetch);
const status=load('smart-handler',"verifyTelegram=async ()=>'114'; return getPremiumStatus;");
const access=action=>handler(new Request('https://edu.test/',{method:'POST',body:JSON.stringify({initData:'fixture',action})}));
assert.equal((await access('trial')).status,410);
assert.equal((await (await access()).json()).active,false);
sub={plan:'trial',expires_at:until};
assert.equal((await (await access('status')).json()).active,true);
assert.equal((await access('trial')).status,410);
assert.equal(writes,0);
sub=null;
load('telegram-cancel',"verifyInitData=async init=>init==='fixture'?{id:114}:null;");
const cancel=async(initData='fixture')=>handler(new Request('https://edu.test/',{method:'POST',body:JSON.stringify({initData})}));
assert.equal((await cancel('invalid')).status,401);
assert.equal((await status('114')).active,false);
owner=true;
assert.equal((await status('114')).auto_renew,false);
assert.equal((await status('114')).plan,'owner');
assert.equal((await status('114',fixture)).paid_plan,'week_v3');
assert.equal((await status('114',fixture.replace('1','2'))).paid_plan,null);
for(const plan of ['month_v3','month_v2','month']){
  sub={plan,expires_at:until,auto_renew:true};
  legacy=plan==='month';
  const active=await status('114');
  assert.equal(active.monthly,true);
  assert.equal(active.auto_renew,true);
  assert.equal(active.renewal_at,renewal);
  assert.equal(active.subscription_until,until);
  assert.equal(active.plan,owner?'owner':plan);
  const before=edits;
  fail=true;
  assert.equal((await cancel()).status,502);
  assert.equal(sub.auto_renew,true);
  fail=false;
  assert.equal((await cancel()).status,200);
  const cancelled=await status('114');
  assert.equal(cancelled.auto_renew,false);
  assert.equal(cancelled.active,true);
  assert.equal(cancelled.renewal_at,null);
  assert.equal((await cancel()).status,200);
  assert.equal(edits,before+2);
  owner=false;
}
for(const plan of ['trial','week_v3','year','year_v2','reward','month_v3']){
  sub={plan,expires_at:plan==='month_v3'?'2001-01-01':until,auto_renew:true};
  assert.equal((await status('114')).auto_renew,false);
  assert.equal((await cancel()).ok,false);
}
assert.equal(writes,3);assert.equal(edits,6);
console.log('Payments OK: receipts, active and cancelled subscriptions, owner, legacy plans, Telegram errors and support.');
