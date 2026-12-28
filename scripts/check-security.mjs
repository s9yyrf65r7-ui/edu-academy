// Isolated checks of application controls. No production data, credentials or network.
import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import assert from 'node:assert/strict';
import {guard} from './edge-fixture.mjs';

const warnings=[],log={warn:event=>warnings.push(JSON.parse(event)),error:()=>{}};
const js=stripTypeScriptTypes(guard);
const {allowBurst,auditStatus,boundedBody,voiceExtension,validAvatar}=new Function('console',js+
  '\nreturn {allowBurst,auditStatus,boundedBody,voiceExtension,validAvatar};')(log);
assert.ok(allowBurst('a',1,0));
assert.ok(!allowBurst('a',1,59999));
assert.ok(allowBurst('b',1,59999));
assert.ok(allowBurst('a',1,60000));
auditStatus(200);
for(let i=0;i<6;i++)auditStatus(401);
assert.deepEqual(warnings.map(w=>w.count),[1,5]);
assert.deepEqual(Object.keys(warnings[0]).sort(),['count','event','minute','status']);
const input=s=>new Request('https://edu.test/',{method:'POST',body:s});
assert.equal((await boundedBody(input('abcd'),4)).length,4);
assert.equal(await boundedBody(input('голос'),6),null);
const sample=(data,type)=>new File([data],'recording',{type});
assert.equal(await voiceExtension(sample('RIFF0000WAVE'+' '.repeat(40),'audio/wav')),'wav');
assert.equal(await voiceExtension(sample('0000ftypisom0000','audio/mp4;codecs=mp4a.40.2')),'m4a');
assert.equal(await voiceExtension(sample('OggS'+' '.repeat(14),'audio/ogg')),'ogg');
assert.equal(await voiceExtension(sample('unrecognised recording','audio/webm')),null);
assert.equal(await voiceExtension(sample('0000ftypisom0000','image/png')),null);
const jpeg=Uint8Array.of(255,216,255,192,0,11,8,2,0,2,0,1,1,17,0,255,218,0,8,1,1,0,0,63,0,1,2,3,4,5,255,217);
assert.equal(validAvatar(jpeg),true);
assert.equal(validAvatar(jpeg.slice(0,-2)),false);
assert.equal(validAvatar(jpeg.with(10,1)),false);
assert.equal(validAvatar(new Uint8Array(1572865)),false);

// Run the actual store handler with a synthetic identity. Storage and database never leave the process.
let handler,uploads=0,stored=null;
const source=fs.readFileSync('supabase/functions/edu-store/index.ts','utf8').replace(/^import .*$/gm,'');
const fetch=async(url,params)=>{
  assert.ok(url.endsWith('/17/avatar.jpg'));
  if(url.includes('/object/sign/')){
    assert.equal(JSON.parse(params.body).expiresIn,3600);
    return Response.json({signedURL:'/object/sign/edu-avatars/17/avatar.jpg?token=fixture'});
  }
  assert.equal(params.headers['Content-Type'],'image/jpeg');
  assert.equal(params.headers['Cache-Control'],'private, no-store');
  uploads++;
  return Response.json({});
};
new Function('Deno','fetch','console','query',js+'\n'+stripTypeScriptTypes(source)+
  '\nverifyTelegram=async v=>v==="fixture"?{id:17}:null; db=query;')(
  {env:{get:()=> 'local'},serve:fn=>handler=fn},fetch,log,async (path,options={})=>{
    if(options.method==='PATCH')stored=JSON.parse(options.body).avatar_url;
    if(path.includes('store_xp_balance,avatar_url'))return [{avatar_url:stored}];
    return [];
  });
const post=(bytes,initData='fixture')=>handler(input(JSON.stringify({action:'avatar_upload',initData,
  image:'data:image/jpeg;base64,'+Buffer.from(bytes).toString('base64')})));
assert.equal((await post(jpeg,'')).status,401);
assert.equal((await post(jpeg.slice(0,8))).status,400);
assert.equal(uploads,0);
const accepted=await post(jpeg);
assert.ok(accepted.ok);
assert.equal((await accepted.json()).avatarUrl,'local/storage/v1/object/sign/edu-avatars/17/avatar.jpg?token=fixture');
assert.equal(uploads,1);
assert.equal(stored,'private:avatar');
const catalog=async()=> (await handler(input(JSON.stringify({action:'catalog',initData:'fixture'})))).json();
assert.ok((await catalog()).avatarUrl.endsWith('?token=fixture'));
stored='https://test.invalid/storage/v1/object/public/edu-avatars/17/avatar.jpg?v=1';
assert.ok((await catalog()).avatarUrl.endsWith('?token=fixture'));
stored='https://test.invalid/storage/v1/object/public/edu-avatars/18/avatar.jpg?v=1';
assert.equal((await catalog()).avatarUrl,null);
stored='https://example.invalid/telegram-photo';
assert.equal((await catalog()).avatarUrl,null);
assert.equal(accepted.headers.get('cache-control'),'no-store');
for(let i=0;i<8;i++)assert.equal((await post(jpeg.slice(0,8))).status,400);
assert.equal((await post(jpeg)).status,429);
assert.equal(uploads,1);
console.log('Access logging, limits, file formats, image dimensions and upload authorization OK');
