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
let handler,uploads=0;
const source=fs.readFileSync('supabase/functions/edu-store/index.ts','utf8').replace(/^import .*$/gm,'');
const fetch=async(url,params)=>{
  assert.ok(url.endsWith('/17/avatar.jpg'));
  assert.equal(params.headers['Content-Type'],'image/jpeg');
  uploads++;
  return Response.json({});
};
new Function('Deno','fetch','console',js+'\n'+stripTypeScriptTypes(source)+
  '\nverifyTelegram=async v=>v==="fixture"?{id:17}:null; db=async()=>[];')(
  {env:{get:()=> 'local'},serve:fn=>handler=fn},fetch,log);
const post=(bytes,initData='fixture')=>handler(input(JSON.stringify({action:'avatar_upload',initData,
  image:'data:image/jpeg;base64,'+Buffer.from(bytes).toString('base64')})));
assert.equal((await post(jpeg,'')).status,401);
assert.equal((await post(jpeg.slice(0,8))).status,400);
assert.equal(uploads,0);
const accepted=await post(jpeg);
assert.ok(accepted.ok);
assert.equal(uploads,1);
assert.equal(accepted.headers.get('cache-control'),'no-store');
for(let i=0;i<8;i++)assert.equal((await post(jpeg.slice(0,8))).status,400);
assert.equal((await post(jpeg)).status,429);
assert.equal(uploads,1);
console.log('Access logging, limits, file formats, image dimensions and upload authorization OK');
