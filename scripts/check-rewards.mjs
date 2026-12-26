// Run the actual payment, reminder and exam logic with local fixtures only.
import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import assert from 'node:assert/strict';
const read=n=>fs.readFileSync('supabase/functions/'+n+'/index.ts','utf8').replace(/^import .*$/gm,'');
const env={env:{get:()=> 'local'},serve:()=>{}};
const mock=()=>{throw Error('Network calls forbidden');};
const payments=[],orders=[];
const api=new Function('Deno','fetch','query','call',stripTypeScriptTypes(read('telegram-payment'))+
  '\ndb=query;telegram=call;return {createInvoice,handleSuccessfulPayment,handlePreCheckout,handlePaymentSupportMessage,parsePayload}')(env,mock,
  async (path,options)=>{
    if(path.startsWith('learning_friendships?'))return [{status:'accepted'}];
    if(path.startsWith('learning_profiles?'))return [{public_id:52}];
    if(path.startsWith('premium_subscriptions?'))return [];
    payments.push([path,JSON.parse(options.body)]);return true;
  },
  async (method,params)=>{orders.push([method,params]);return 'invoice';});
await api.createInvoice('114','gift_week','314');
const gift=orders[0][1];
assert.equal(gift.prices[0].amount,99);
assert.equal(gift.subscription_period,undefined);
assert.equal(api.parsePayload(gift.payload).recipient,'314');
assert.equal((await api.createInvoice('114','gift_week','114')).success,false);
const p={invoice_payload:gift.payload,currency:'XTR',total_amount:99,telegram_payment_charge_id:'fixture'};
const from={id:114};
await api.handlePreCheckout({...p,from});
assert.equal(orders.at(-1)[1].ok,true);
await api.handlePreCheckout({...p,from:{id:123}});
assert.equal(orders.at(-1)[1].ok,false);
await assert.rejects(api.handleSuccessfulPayment({from,successful_payment:{...p,total_amount:1}}));
await api.handleSuccessfulPayment({from,successful_payment:p});
assert.deepEqual(payments.shift(),['rpc/edu_gift',{p_id:'114',p_recipient:'314',p_amount:99,p_currency:'XTR',p_charge:'fixture'}]);
await api.createInvoice('114','week_v2');
await api.handleSuccessfulPayment({from,successful_payment:{...p,invoice_payload:orders.at(-1)[1].payload}});
assert.equal(payments.shift()[0],'rpc/activate_premium_once');
await api.handlePaymentSupportMessage({from,text:'/start ref_123'});
assert.deepEqual(payments.shift(),['rpc/edu_invite',{p_id:'114',p_ref:123}]);
const reminder=new Function('Deno','fetch','query',stripTypeScriptTypes(read('edu-reminders'))+
  '\ndb=query;return nextStep;')(env,mock,async()=>[{lesson_key:'zh:HSK 2:unit-3:practice'}]);
assert.match(await reminder('114'),/Китайский.*HSK 2.*3.*подсказок/);

const curriculum=fs.readFileSync('supabase/functions/learning-sync/curriculum.ts','utf8').replace(/^export /gm,'');
let handler,awards=0,passed=true;
const edu=new Function('Deno','fetch','query',stripTypeScriptTypes(curriculum+'\n'+read('learning-sync'))+
  '\nverifyTelegram=async()=>({id:114});db=query;return authoredCurriculum;')({...env,serve:h=>{handler=h;}},mock,
  async (path,options)=>{
    if(path.startsWith('learning_profiles?'))return [{telegram_id:'114'}];
    if(path.startsWith('learning_xp_events?'))return passed?Array.from({length:4},(_,j)=>({source_id:'de:A1:unit-'+(j+1)+':challenge'})):[];
    if(path==='rpc/edu_certificate'){
      const args=JSON.parse(options.body);
      assert.equal(args.p_id,'114');awards++;
      return {success:true,score:args.p_score};
    }
    throw Error('Unexpected request '+path);
  });
const units=edu.getCourse('de','A1').slice(0,4);
const questions=units.flatMap((u,i)=>u.exercises.slice(0,i<2?3:2));
const check=async k=> (await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({
  action:'certificate',initData:'fixture',courseKey:'de:A1',block:0,ids:questions.map(q=>q.id),
  answers:questions.map((q,i)=>i<k?q.answer:'___')
})}))).json();
assert.equal((await check(7)).success,false);
assert.equal((await check(8)).score,80);
passed=false;
assert.equal((await check(10)).success,false);
assert.equal(awards,1);
console.log('Gift invoice, payment routing, referral, reminder, exam threshold and verified completions OK');
