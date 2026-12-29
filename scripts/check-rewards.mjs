// Run the actual payment, reminder and exam logic with local fixtures only.
import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import assert from 'node:assert/strict';
import {guard} from './edge-fixture.mjs';
const read=n=>guard+fs.readFileSync('supabase/functions/'+n+'/index.ts','utf8').replace(/^import .*$/gm,'');
const env={env:{get:()=> 'local'},serve:()=>{}};
const mock=()=>{throw Error('Network calls forbidden');};
const payments=[],orders=[];
let activeMonth=null;
const api=new Function('Deno','fetch','query','call',stripTypeScriptTypes(read('telegram-payment'))+
  '\ndb=query;telegram=call;return {createInvoice,handleSuccessfulPayment,handlePreCheckout,handlePaymentSupportMessage,parsePayload}')(env,mock,
  async (path,options)=>{
    if(path.startsWith('learning_friendships?'))return [{status:'accepted'}];
    if(path.startsWith('learning_profiles?'))return path.includes('public_id=eq.52&')?[{public_id:52,telegram_id:'314'}]:[];
    if(path.startsWith('premium_subscriptions?'))return activeMonth?[{plan:activeMonth,auto_renew:true,expires_at:'2100-01-01'}]:[];
    payments.push([path,JSON.parse(options.body)]);return true;
  },
  async (method,params)=>{orders.push([method,params]);return 'invoice';});
await api.createInvoice('114','gift_week','000052');
const gift=orders[0][1];
assert.match(gift.description,/ID 000052/);
assert.equal((await api.createInvoice('114','gift_week','314')).success,false);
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
for(const [plan,price,recurring] of [['week_v3',100,false],['month_v3',350,true],['year_v2',3500,false],['year',3000,false],['week_v2',99,false],['month_v2',399,true]]){
  const legacy=['week_v2','month_v2','year'].includes(plan);
  const invoice=await api.createInvoice('114',plan);
  assert.equal(invoice.success,!legacy);
  const {payload,prices,subscription_period}=legacy?{payload:'edu:114:'+plan+':old'}:orders.at(-1)[1];
  if(!legacy){
    assert.equal(prices[0].amount,price);
    assert.equal(subscription_period,recurring?2592000:undefined);
    assert.equal(invoice.invoice_ref,payload.split(':')[3]);
    assert.match(orders.at(-1)[1].description,recurring?/каждые 30 дней/:/Без автопродления/);
  }
  const payment={...p,invoice_payload:payload,total_amount:price,is_recurring:recurring,is_first_recurring:recurring,
    subscription_expiration_date:recurring?Math.floor(Date.now()/1000)+2592000:undefined};
  await api.handlePreCheckout({...payment,from});
  assert.equal(orders.at(-1)[1].ok,true);
  await api.handlePreCheckout({...payment,from,total_amount:price+1});
  assert.equal(orders.at(-1)[1].ok,false);
  await assert.rejects(api.handleSuccessfulPayment({from,successful_payment:{...payment,total_amount:price+1}}));
  await api.handleSuccessfulPayment({from,successful_payment:payment});
  const [path,charge]=payments.shift();
  assert.equal(path,'rpc/activate_premium_invoice');
  assert.equal(charge.p_invoice_ref,payload.split(':')[3]);
  assert.equal(charge.p_first_recurring,recurring);
  assert.equal(charge.p_plan,plan);
  assert.equal(charge.p_amount,price);
}
for(const plan of ['month','month_v2','month_v3']){
  activeMonth=plan;
  assert.equal((await api.createInvoice('114','month_v3')).success,false);
  await api.handlePreCheckout({...p,from,invoice_payload:'edu:114:month_v3:opened',total_amount:350});
  assert.equal(orders.at(-1)[1].ok,false);
}
activeMonth=null;
await api.handlePaymentSupportMessage({from,text:'/start ref_123'});
assert.deepEqual(payments.shift(),['rpc/edu_invite',{p_id:'114',p_ref:123}]);
assert.deepEqual(payments.shift(),['rpc/edu_record_start',{p_id:'114',p_source:null}]);
await api.handlePaymentSupportMessage({from,text:'/start Ad_01'});
assert.deepEqual(payments.shift(),['rpc/edu_record_start',{p_id:'114',p_source:'ad_01'}]);
assert.equal(orders.at(-1)[1].reply_markup.inline_keyboard[0][0].web_app.url,'https://s9yyrf65r7-ui.github.io/edu-academy/');
const reminder=new Function('Deno','fetch','query',stripTypeScriptTypes(read('edu-reminders'))+
  '\ndb=query;return nextStep;')(env,mock,async()=>[{lesson_key:'zh:HSK 2:unit-3:practice'}]);
assert.match(await reminder('114'),/Китайский.*HSK 2.*3.*подсказок/);

const curriculum=fs.readFileSync('supabase/functions/learning-sync/curriculum.ts','utf8').replace(/^export /gm,'');
let handler,awards=0,passed=true;
const edu=new Function('Deno','fetch','query',stripTypeScriptTypes(curriculum+'\n'+read('learning-sync'))+
  '\nverifyTelegram=async()=>({id:114});db=query;return authoredCurriculum;')({...env,serve:h=>{handler=h;}},mock,
  async (path,options)=>{
    if(path==='rpc/edu_sync_access')return 'student';
    if(path.startsWith('learning_xp_events?'))return passed?Array.from({length:5},(_,j)=>({source_id:'de:A1:unit-'+(j+1)+':challenge'})):[];
    if(path==='rpc/edu_certificate'){
      const args=JSON.parse(options.body);
      assert.equal(args.p_id,'114');awards++;
      return {success:true,score:args.p_score};
    }
    throw Error('Unexpected request '+path);
  });
const units=edu.getCourse('de','A1').slice(0,5);
const questions=units.flatMap(u=>u.exercises.filter(e=>e.type!=='speaking').slice(0,2));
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
