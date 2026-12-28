// Optional browser smoke test. Run with Playwright and its Chromium installed.
// No credentials, real requests, microphone access or paid calls are needed.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const page=await browser.newPage({isMobile:true,hasTouch:true,locale:'ru-RU'});
    page.setDefaultTimeout(4500);
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.route('**/*',route=>{
      const url=new URL(route.request().url());
      if(url.origin==='http://edu.test'&&/^\/[\w.-]+$/.test(url.pathname)){
        const file=path.join(root,url.pathname);
        if(fs.existsSync(file))return route.fulfill({path:file});
      }
      return route.abort();
    });
    await page.goto('http://edu.test/index.html',{waitUntil:'load'});
    await page.locator('[data-guide-skip]').click();
    await page.evaluate(()=>{
      window.Telegram={WebApp:{initData:'SYNTHETIC'}};
      eduPremiumAccessActive=true;
      window.calls=[];
      supabaseClient={functions:{invoke:async(name,{body})=>{
        if(name!=='ai-tutor')return {data:{success:true}};
        calls.push(body);
        if(calls.length===1)return {error:{}};
        return {data:{success:true,reply:'**Example** <b>text</b>\n'+'Long answer\n'.repeat(60)}};
      }}};
    });
    const click=sel=>page.locator(sel).first().click();
    await click('.nav [data-page="ai"]');
    await page.waitForSelector('#aiWelcome');
    for(const [width,height] of [[320,530],[390,720],[430,850],[1280,800]]){
      await page.setViewportSize({width,height});
      await page.waitForFunction(()=>document.querySelector('#ai').clientHeight===innerHeight);
      assert.ok(await page.evaluate(()=>{
        const buttons=[...document.querySelectorAll('#aiIdeas button')];
        const form=document.querySelector('#aiForm').getBoundingClientRect();
        const text=getComputedStyle(document.querySelector('#aiInput'));
        return text.borderTopWidth==='0px'&&text.backgroundColor==='rgba(0, 0, 0, 0)'&&
          form.bottom<=innerHeight&&Math.abs(form.left+form.right-innerWidth)<2&&
          document.body.scrollWidth===innerWidth&&buttons.length===5&&buttons.every(button=>{
            const b=button.getBoundingClientRect();
            return b.width>0&&b.left>=0&&b.right<=innerWidth&&b.top>0&&b.bottom<form.top;
          });
      }),'Clipped controls at '+width);
    }
    await page.setViewportSize({width:390,height:720});
    await click('#aiSettings');
    await page.selectOption('#aiLanguageSelect','zh');
    await page.selectOption('#aiLevelSelect','HSK 5');
    await click('#aiPreferences button');
    assert.match(await page.textContent('#aiCourse'),/Китайский · HSK 5/);
    await click('#aiSpeakEnabled');
    await page.fill('#aiInput','你好');
    await click('#aiSend');
    await click('#aiChat .error button');
    await page.waitForSelector('#aiChat .assistant');
    assert.equal(await page.locator('#aiChat .user').count(),1);
    assert.equal(await page.locator('#aiChat b').count(),0);
    assert.equal(await page.textContent('#aiChat strong'),'Example');
    assert.equal(await page.evaluate(()=>calls.at(-1).context.level),'HSK 5');
    assert.ok(!await page.isVisible('#aiWelcome'));
    assert.ok(await page.isVisible('#aiLatest'));
    await click('#aiLatest');
    await page.setViewportSize({width:375,height:330});
    await page.fill('#aiInput','one\ntwo\nthree\nfour\nfive\nsix');
    await page.waitForFunction(()=>document.querySelector('#aiForm').getBoundingClientRect().bottom<=innerHeight);
    await click('#aiPlus');
    await page.waitForSelector('#aiActions');
    await click('#aiDismiss');
    await click('#aiNew');
    await click('#aiCancel');
    assert.ok(await page.isVisible('#aiChat'));
    await click('#aiNew');
    await click('#aiConfirmNew');
    assert.equal(await page.inputValue('#aiInput'),'');
    assert.equal(await page.evaluate(()=>eduAiHistory.length),0);
    await checkVoice(page,click);
    await click('#aiBack');
    assert.ok(await page.isVisible('.nav'));
    assert.deepEqual(errors,[]);
    console.log('Tutor layout, course context, retry, reply rendering, compact screen and navigation OK');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});

async function checkVoice(page,click){
  await page.setViewportSize({width:390,height:720});
  await page.evaluate(()=>{
    // Deterministic microphone frames, including a nonempty encoded blob even for silence.
    window.realContext=window.AudioContext;
    const raf=requestAnimationFrame,now=Date.now;
    let ms=0,level=0,next,offset=0;
    Date.now=()=>now()+offset;
    window.advance=()=>{offset+=30000;};
    performance.now=()=>ms;
    window.requestAnimationFrame=fn=>fn.name==='listen'?(next=fn,0):raf(fn);
    window.framesOfAudio=(duration,speech=false)=>{
      for(let t=0;t<duration&&next;t+=20){
        ms+=20;
        level=speech?(t%100<40?4:12):0;
        const frame=next;next=null;frame();
      }
    };
    window.tracks=[];
    Object.defineProperty(navigator,'mediaDevices',{value:{async getUserMedia(){
      const track={stop(){this.stopped=true;}};
      tracks.push(track);
      return {getTracks:()=>[track]};
    }}});
    window.AudioContext=class{
      createMediaStreamSource(){return {connect(){}};}
      createAnalyser(){return {getByteTimeDomainData(array){array.fill(128+level);}};}
      async close(){}
      createBuffer(){}
      createBufferSource(){return {connect(){},start(){}};}
    };
    window.MediaRecorder=class{
      static isTypeSupported(){return true;}
      constructor(stream,{mimeType}){this.mimeType=mimeType;}
      start(){this.state='recording';}
      stop(){
        this.state='inactive';
        queueMicrotask(()=>{
          this.ondataavailable({data:new Blob([new Uint8Array(15000)])});
          this.onstop();
        });
      }
    };
    window.Audio=class{
      async play(){this.onplay();window.endSpeech=()=>this.onended();}
      pause(){}
    };
    window.calls=[];window.busy='speech';
    supabaseClient.functions.invoke=async(name,{body})=>{
      if(name!=='ai-tutor')return {data:{success:true}};
      const stage=body instanceof FormData?'audio':body.action||'chat';
      calls.push(stage);
      if(busy===stage||(busy==='chat'&&stage==='audio')){
        return {error:{context:Response.json({error:'Занято',stage:busy,retry_after:25,shared:true,
          transcript:busy==='chat'?'Как дела?':''},{status:429})}};
      }
      if(stage==='speech')return {data:{success:true,audio:'AQI='}};
      if(stage==='chat'&&body.message!=='Как дела?')throw Error('Missing transcript');
      return {data:{success:true,transcript:'Привет!',reply:'Здравствуйте!'}};
    };
  });
  const start=async()=>{
    await click('#aiMic');
    await page.waitForSelector('#aiVoiceOrb.listening');
  };
  const question=async()=>{
    await start();
    await page.evaluate(()=>{framesOfAudio(500);framesOfAudio(600,true);framesOfAudio(2000);});
  };
  const wait=async()=>{
    await page.waitForSelector('#aiWait');
    assert.ok(await page.isDisabled('#aiMic'));
    assert.ok(!await page.isVisible('#aiVoiceScreen'));
    assert.ok(await page.evaluate(()=>tracks.every(track=>track.stopped)));
    await page.evaluate(()=>advance());
    await page.waitForFunction(()=>!document.getElementById('aiMic').disabled);
  };
  await start();
  await page.evaluate(()=>{framesOfAudio(600);framesOfAudio(80,true);framesOfAudio(20000);});
  assert.ok(!await page.isVisible('#aiVoiceScreen'));
  await start();
  await page.evaluate(()=>{framesOfAudio(600,true);dispatchEvent(new Event('pagehide'));});
  assert.deepEqual(await page.evaluate(()=>calls),[]);
  await question();
  await wait();
  assert.deepEqual(await page.evaluate(()=>calls),['audio','speech']);
  assert.equal(await page.textContent('#aiChat .assistant'),'Здравствуйте!');
  await page.evaluate(()=>busy='audio');
  await question();
  await wait();
  assert.equal(await page.locator('#aiChat .user').count(),1);
  assert.equal(await page.evaluate(()=>eduAiHistory.length),2);
  await page.evaluate(()=>busy='chat');
  await question();
  await wait();
  assert.equal(await page.locator('#aiChat .user').last().textContent(),'Как дела?');
  await page.evaluate(()=>busy='');
  await click('#aiChat .error button');
  await page.waitForFunction(()=>eduAiHistory.length===4);
  assert.deepEqual(await page.evaluate(()=>calls),['audio','speech','audio','audio','chat']);
  await question();
  await page.waitForSelector('#aiVoiceOrb.speaking');
  assert.ok(await page.evaluate(()=>!tracks.at(-1).enabled));
  await page.evaluate(()=>endSpeech());
  await page.waitForSelector('#aiVoiceOrb.listening');
  await click('#aiVoiceStop');
  await click('#aiChat .replay');
  await page.evaluate(()=>endSpeech());
  assert.deepEqual(await page.evaluate(()=>calls.slice(5)),['audio','speech']);
  await page.evaluate(async()=>{
    // Use the real browser audio clock. Hold the final samples back until playback has started.
    eduAiPlaybackAudioContext=new realContext();
    await eduAiPlaybackAudioContext.resume();
    eduAiLastSpeech=null;
    window.streamCalls=0;
    window.fetch=async(url,options)=>{
      if(!url.endsWith('/ai-tutor')||!JSON.parse(options.body).live)throw Error('Unexpected request');
      streamCalls++;
      return new Response(new ReadableStream({
        start(controller){window.audioWriter=controller;},
        cancel(){window.cancelled=true;}
      }),{headers:{'Content-Type':'audio/pcm;rate=24000'}});
    };
    supabaseClient.functions.invoke=async(name)=>{
      if(name!=='ai-tutor')return {data:{success:true}};
      return {data:new Response(new ReadableStream({start(controller){
        window.packet=body=>controller.enqueue(new TextEncoder().encode('data: '+JSON.stringify(body)+'\n\n'));
        packet({transcript:'Привет'});
        packet({delta:'Первая часть'});
      }}))};
    };
  });
  const liveTurn=async()=>{
    await start();
    assert.ok(!await page.isVisible('#aiVoiceSend'));
    await page.evaluate(()=>framesOfAudio(650,true));
    await click('#aiVoiceSend');
    await page.waitForFunction(()=>document.querySelector('#aiVoiceCaption').textContent==='Первая часть');
    await page.evaluate(()=>packet({success:true,reply:'Первая часть ответа',transcript:'Привет'}));
    await page.waitForFunction(()=>!!window.audioWriter);
    await page.evaluate(()=>audioWriter.enqueue(new Uint8Array(7681)));
    await page.waitForSelector('#aiVoiceOrb.speaking');
    assert.equal(await page.textContent('#aiVoiceCaption'),'Первая часть ответа');
  };
  await liveTurn();
  await page.waitForTimeout(240);
  assert.ok(await page.isVisible('#aiVoiceOrb.speaking'));
  await page.evaluate(()=>{audioWriter.enqueue(new Uint8Array([1]));audioWriter.close();});
  await page.waitForSelector('#aiVoiceOrb.listening');
  assert.deepEqual(await page.evaluate(()=>[streamCalls,eduAiLastSpeech.blob.type,eduAiLastSpeech.blob.size]),[1,'audio/wav',7726]);
  await click('#aiVoiceStop');
  await page.evaluate(()=>{eduAiLastSpeech=null;window.audioWriter=null;});
  await liveTurn();
  await click('#aiVoiceStop');
  await page.waitForFunction(()=>window.cancelled);
  assert.ok(await page.evaluate(()=>!eduAiContinuousSession&&!eduAiLastSpeech&&tracks.every(t=>t.stopped)));
  // The new client and server keep one connection through the first samples.
  await page.evaluate(()=>{
    window.turnRequests=0;window.streamCalls=0;
    supabaseClient.functions.invoke=async(name,{body})=>{
      if(name!=='ai-tutor')return {data:{success:true}};
      if(!(body instanceof FormData)||body.get('live')!=='pcm-v1')throw Error('Missing live voice negotiation');
      window.turnRequests++;
      return {data:new Response(new ReadableStream({
        start(controller){window.writeTurn=(...events)=>controller.enqueue(new TextEncoder().encode(
          events.map(e=>'data: '+JSON.stringify(e)+'\n\n').join('')));},
        cancel(){window.streamClosed=true;}
      }))};
    };
  });
  const inline=async()=>{
    await start();
    await page.evaluate(()=>{window.writeTurn=null;window.streamClosed=false;framesOfAudio(1500,true);framesOfAudio(950);});
    await page.waitForFunction(()=>!!window.writeTurn);
    await page.evaluate(()=>writeTurn({transcript:'Где вокзал?'},{delta:'Где'}));
    await page.waitForFunction(()=>document.querySelector('#aiVoiceCaption').textContent==='Где');
  };
  await inline();
  await page.evaluate(()=>writeTurn({success:true,inlineSpeech:true,reply:'Где вокзал?',transcript:'Где вокзал?'},
    {pcm:btoa('a'.repeat(7681))}));
  await page.waitForSelector('#aiVoiceOrb.speaking');
  assert.equal(await page.evaluate(()=>streamCalls),0,'No additional fetch for live audio');
  const timing=await page.evaluate(()=>EDU.tutor.lastVoiceTiming);
  assert.ok(timing.pause>=900&&timing.pause<950&&timing.total>=timing.pause);
  await page.evaluate(()=>writeTurn({pcm:'AQ=='},{speechEnd:true}));
  await page.waitForSelector('#aiVoiceOrb.listening');
  await click('#aiVoiceStop');
  assert.equal(await page.evaluate(()=>eduAiLastSpeech.blob.size),7726);
  await inline();
  await page.evaluate(()=>writeTurn({success:true,inlineSpeech:true,reply:'Ответ доступен',transcript:'Вопрос'},
    {speechError:{stage:'speech',retry_after:10,shared:true}}));
  await wait();
  assert.equal(await page.locator('#aiChat .assistant').last().textContent(),'Ответ доступен');
  await inline();
  await page.evaluate(()=>writeTurn({success:true,inlineSpeech:true,reply:'Ещё ответ',transcript:'Привет'}));
  await page.waitForFunction(()=>!!eduAiAudioPlayback);
  await click('#aiVoiceStop');
  await page.waitForFunction(()=>window.streamClosed);
  assert.deepEqual(await page.evaluate(()=>[turnRequests,streamCalls,eduAiContinuousSession]),[3,0,false]);
  await page.evaluate(()=>eduAiPlaybackAudioContext.close());
  console.log('Voice OK: silence, 429, manual retry, replay, single connection, playback timing and cancellation');
}
