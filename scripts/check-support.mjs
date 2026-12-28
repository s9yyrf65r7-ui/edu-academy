// Synthetic Telegram sessions, a local PostgREST stub and a recording transport.
import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {createHmac} from 'node:crypto';
import assert from 'node:assert/strict';
import {guard} from './edge-fixture.mjs';
const src=fs.readFileSync('supabase/functions/telegram-payment/index.ts','utf8');
const id='73e602db-b479-43b7-9721-58a3650ec345';
const ticket={id,telegram_id:'201',status:'open',started_at:null,sending_until:null,updated_at:'2026-01-01T00:00:00+00:00'};
const messages=[],sent=[];
let handler,fail=false,loseRace=false,reads=0;
const service={env:{get:()=> 'local'},serve:fn=>{handler=fn;}};
function auth(user){
  const data=new URLSearchParams({auth_date:String(Math.floor(Date.now()/1000)),user:JSON.stringify({id:user})});
  const key=createHmac('sha256','WebAppData').update('local').digest();
  data.set('hash',createHmac('sha256',key).update([...data].map(([k,v])=>k+'='+v).join('\n')).digest('hex'));
  return data.toString();
}
const db=async(path,options={})=>{
  const [table,query]=path.split('?'),args=new URLSearchParams(query);
  const input=options.body&&JSON.parse(options.body);
  if(table==='learning_profiles'){
    const uid=args.get('telegram_id').slice(3);
    return [{role:uid==='101'?'owner':uid==='102'?'admin':'student',public_id:7,display_name:'Student'}];
  }
  reads++;
  if(table==='rpc/edu_support_queue'){
    assert.equal(input.p_staff,'101');assert.equal(input.p_filter,'new');
    return {tickets:[{id}],counts:{new:1}};
  }
  if(table==='premium_support_tickets'){
    assert.equal(args.get('id'),'eq.'+id);
    if(input){
      for(const field of ['status','updated_at','sending_until']){
        if(args.has(field)&&args.get(field)!=='eq.'+ticket[field])return [];
      }
      if(loseRace)return [];
      Object.assign(ticket,input);
    }
    return [{...ticket}];
  }
  if(table==='premium_support_messages'){
    if(input){messages.push(input);return;}
    assert.equal(args.get('ticket_id'),'eq.'+id);
    return messages.map(({message,sender_role})=>({message,sender_role}));
  }
  assert.equal(args.get('telegram_id'),'eq.201');
  if(table==='premium_payments'){
    assert.equal(args.get('select'),'plan,amount,currency,paid_at');
    return [{plan:'month_v3',amount:350,currency:'XTR'}];
  }
  assert.equal(table,'premium_subscriptions');
  return [{plan:'month_v3',expires_at:'2100-01-01',auto_renew:true}];
};
const send=async(method,body)=>{
  assert.equal(method,'sendMessage');
  if(fail)throw Error('rejected');
  sent.push(body);return {};
};
new Function('Deno','fetch','query','call',stripTypeScriptTypes(guard+src.replace(/^import .*$/gm,''))+'\ndb=query;telegram=call;')(
  service,()=>{throw Error('network prohibited');},db,send);
async function run(op,extra={},user=101){
  const body={action:'support_inbox',op,initData:auth(user),ticket:id,version:ticket.updated_at,...extra};
  const res=await handler(new Request('https://edu.test/',{method:'POST',body:JSON.stringify(body)}));
  return {status:res.status,...await res.json()};
}
for(const op of ['list','detail','take','reply','close']){
  assert.equal((await run(op,{initData:'invalid'})).status,401);
  assert.equal((await run(op,{role:'owner',message:'test'},201)).status,403);
}
assert.equal(reads,0);
assert.equal((await run('list',{filter:'bad'})).status,400);
assert.equal((await run('list',{filter:'new'})).tickets[0].id,id);
assert.equal((await run('detail',{ticket:'bad'})).status,400);
assert.equal((await run('detail',{before:'x'})).status,400);
const view=(await run('detail',{},102)).ticket;
assert.equal(view.stage,'new');assert.equal(view.subscription.auto_renew,true);
assert.equal(view.payments[0].amount,350);
assert.ok(!JSON.stringify(view).includes('telegram_id'));
assert.equal((await run('reply',{message:'  '})).status,400);
assert.equal((await run('reply',{message:'a'.repeat(3501)})).status,400);
assert.equal((await run('take')).success,true);
assert.equal((await run('detail')).ticket.stage,'working');
assert.equal((await run('close',{version:view.updated_at})).code,'changed');
loseRace=true;
assert.equal((await run('reply',{message:'raced'})).code,'changed');
loseRace=false;
fail=true;
assert.equal((await run('reply',{message:'one'})).code,'delivery_failed');
assert.equal(messages.length,0);assert.equal(ticket.sending_until,null);
assert.equal(sent.length,0);
fail=false;
assert.equal((await run('reply',{message:' Настоящий ответ ',telegram_id:'999',chat_id:'999'},102)).success,true);
assert.deepEqual(sent[0],{chat_id:'201',text:'Поддержка EDU Academy:\nНастоящий ответ'});
assert.equal(messages[0].ticket_id,id);assert.equal(messages[0].sender_role,'admin');
assert.equal(messages[0].sender_telegram_id,'102');
assert.equal(ticket.sending_until,null);
assert.equal((await run('close')).success,true);
assert.equal(sent[1].chat_id,'201');
assert.match(sent[1].text,/закрыта/);
assert.equal((await run('detail')).ticket.stage,'closed');
assert.equal((await run('close')).success,false);
assert.equal((await run('reply',{message:'repeat'})).success,false);
assert.equal(sent.length,2);
assert.equal(messages.length,1);
ticket.status='open';fail=true;
assert.equal((await run('close')).warning,'close_notice_failed');
assert.equal(ticket.status,'closed');
console.log('Support OK: signed Telegram identities, staff roles, ticket versions, delivery and closure failures.');
