import fs from 'node:fs';
import vm from 'node:vm';
import {stripTypeScriptTypes} from 'node:module';
import assert from 'node:assert/strict';
import {guard} from './edge-fixture.mjs';

const read=file=>fs.readFileSync(file,'utf8');
const player=read('video-lessons.js');
new vm.Script(player);
const playlist=read('video/en01/play.m3u8');
const clips=[...playlist.matchAll(/#EXTINF:([\d.]+),\n(clip-\d\d\.m4s)/g)];
let duration=0;
const starts=clips.map(([_,seconds,file],i)=>{
  assert.equal(file,'clip-'+String(i).padStart(2,'0')+'.m4s');
  assert.ok(fs.statSync('video/en01/'+file).size>50000);
  const start=duration;
  duration+=Number(seconds);
  return start;
});
assert.equal(duration,1500);
assert.deepEqual(JSON.parse(player.match(/const segments=(\[.*?\]);/)[1]),starts);
const chapters=JSON.parse(player.match(/const chapters=(\[.*?\]);/)[1]);
assert.equal(chapters.length,16);
assert.equal(chapters[0].at,0);
chapters.forEach((c,i)=>assert.ok(c.en&&c.name&&c.at<duration&&(!i||c.at>chapters[i-1].at)));
const paid=Array.from(player.matchAll(/id:(\d),duration:1500,ru:.*?chapters:(\[.*?\])}/g));
assert.deepEqual(paid.map(x=>+x[1]),[2,3,4,5]);
for(const [,id,data] of paid){
  const sections=JSON.parse(data);
  assert.equal(sections.length,id==='3'?17:16);
  assert.equal(sections[0].at,0);
  sections.forEach((s,i)=>assert.ok(s.en&&s.name&&s.at<duration&&(!i||s.at>sections[i-1].at)));
}
const reviews=JSON.parse(player.match(/const reviews=(.*);/)[1]);
assert.equal(reviews.length,5);
for(const [idx,items] of reviews.entries()){
  assert.equal(items.length,8);
  const sections=idx===0?chapters:JSON.parse(paid[idx-1][2]);
  for(const [chapter,prompt,answer,a,b,ru,en] of items){
    assert.ok(sections[chapter-1]&&prompt&&ru&&en);
    assert.equal(new Set([answer,a,b]).size,3);
  }
}
assert.match(playlist,/#EXT-X-MAP:URI="init.mp4"/);
assert.ok(fs.statSync('video/en01/init.mp4').size>100);
assert.match(read('english-01.vtt'),/^WEBVTT/);
assert.match(read('index.html'),/id="lessonFilm" playsinline controls preload="none"/);

// Exercise access decisions with synthetic plans and a local stand-in for private storage.
const source=read('supabase/functions/lesson-video/index.ts').replace(/^import .*$/gm,'');
let path='/object/sign/edu-videos/en/lesson-02.mp4';
let handler,plan,requests=0,signed=0,ttl,link=path+'?token=fixture';
const localFetch=async(url,args)=>{
  const body=JSON.parse(args.body);
  if(url==='local/functions/v1/smart-handler'){
    requests++;
    assert.equal(body.action,'status');
    if(body.initData!=='fixture')return Response.json({},{status:401});
    return Response.json(plan);
  }
  const captions=url.endsWith('.vtt');
  assert.equal(url,'local/storage/v1'+(captions?path.replace('.mp4','.vtt'):path));
  signed++;ttl=body.expiresIn;
  return Response.json({signedURL:captions?link.replace('.mp4','.vtt'):link});
};
new Function('Deno','fetch','console',stripTypeScriptTypes(guard+source))(
 {env:{get:()=> 'local'},serve:fn=>handler=fn},localFetch,{warn:()=>{}});
async function post(extra={},expected=200){
  const res=await handler(new Request('https://edu.test/',{method:'POST',
    body:JSON.stringify({lesson:2,initData:'fixture',...extra})}));
  assert.equal(res.status,expected);
  assert.equal(res.headers.get('cache-control'),'no-store');
  return res.json();
}
await post({initData:''},401);
for(const lesson of [0,1,1.5,6,999,'2','../other'])await post({lesson},404);
assert.equal(requests,0);
await post({initData:'expired-session'},401);
plan={success:true,active:false};
assert.deepEqual(await post({active:true,owner:true}),{premiumRequired:true});
plan={success:true,active:true,expires_at:'2000-01-01'};
assert.deepEqual(await post(),{premiumRequired:true});
assert.equal(signed,0);
plan.expires_at=new Date(Date.now()+300000).toISOString();
assert.equal((await post({url:'elsewhere'})).url,'local/storage/v1'+link);
assert.ok(ttl>0&&ttl<=300);
plan={success:true,active:true,owner:true};
assert.ok((await post()).url);
assert.equal(ttl,3600);
for(const lesson of [2,3,4,5]){
  path='/object/sign/edu-videos/en/lesson-0'+lesson+'.mp4';
  link=path+'?token=fixture';
  const data=await post({lesson});
  assert.equal(data.url,'local/storage/v1'+link);
  assert.equal(data.captions,data.url.replace('.mp4','.vtt'));
}

link='/object/sign/another-bucket/file?token=fixture';
assert.deepEqual(await post({lesson:5},503),{});
console.log('Five films, forty practice questions, chapter markers, private captions, video access and expiry OK');
