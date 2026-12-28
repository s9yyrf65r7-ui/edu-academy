// Playwright. Isolated Telegram profiles, synthetic microphone, no external traffic.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
   args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
 try{
  const width=Number(process.env.W||390);
  const page=await browser.newPage({isMobile:true,hasTouch:true,locale:'ru-RU',deviceScaleFactor:Number(process.env.DPR||1),
    viewport:{width,height:width===320?568:844}});
  page.setDefaultTimeout(7500);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin==='https://edu.test'&&/^\/[\w.-]+$/.test(url.pathname)){
      const file=path.join(root,url.pathname);
      if(fs.existsSync(file))return route.fulfill({path:file});
    }
    return route.abort();
  });
  await page.addInitScript(()=>{window.Telegram={WebApp:{ready(){},expand(){},initData:'',initDataUnsafe:{user:{id:sessionStorage.uid||'17'}}}};});
  const load=()=>page.goto('https://edu.test/index.html',{waitUntil:'load'});
  const click=selector=>page.locator(selector).first().click();
  const pick=key=>click('[data-path="'+key+'"]');
  const snap=async name=>{
    await page.waitForTimeout(330);
    if(process.env.EDU_SCREEN_DIR)await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,'path-'+width+'-'+name+'.png')});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'overflow '+name);
  };
  await load();
  await page.locator('[data-guide-skip]').click();
  await snap('new');
  await click('#studyHome [data-go="setup"]');
  await snap('start');
  await pick('de');await snap('goal');
  await pick(0);await snap('time');
  await pick(20);await pick('apply');await snap('ready');
  await pick('course');await page.waitForSelector('#languageLesson.active');
  await click('.nav [data-page="home"]');
  assert.equal(await page.inputValue('#studyGoal'),'3');
  await snap('home');
  await click('#studyHome [data-go="phrase"]');await snap('sample');
  await pick('next');
  await pick(3);
  assert.match(await page.textContent('#journey [role=status]'),/означает/);
  await pick(0);
  await page.fill('#pathAnswer','der Bahnhof');await snap('gap');
  await pick('check');await pick('home');
  assert.equal(await page.locator('#studyHome [data-go="phrase"].complete').count(),1);
  assert.equal(await page.textContent('[data-lives] b'),'5');
  await load();
  assert.deepEqual(await page.evaluate(()=>EDU.journey.context('de')),{goal:0,minutes:20,phrases:1,last:0});
  await click('[data-go="library"]');await snap('library');
  await pick('back');
  await click('[data-go="pronounce"]');
  assert.ok(await page.isVisible('#premiumOffers'));await click('#premium .back');
  await page.evaluate(()=>{
    tg.initData='FAKE';eduPremiumAccessActive=true;window.requests=[];
    supabaseClient={functions:{invoke:async(name,{body})=>{
      if(name!=='ai-tutor')return {error:{}};
      if(body instanceof FormData){
        requests.push({context:JSON.parse(body.get('context')),size:body.get('audio').size});
        return {data:{success:true,transcript:'Wo ist Bahnhof?'}};
      }
      if(body.action==='speech')return {error:{}};
      requests.push(body);
      return {data:{success:true,reply:'OK'}};
    }}};
  });
  await click('[data-go="pronounce"]');
  await page.waitForSelector('#voiceLab[open]');
  await snap('voice');
  await click('#voiceRecord');
  await page.waitForFunction(()=>document.getElementById('voiceRecord').textContent.includes('Остановить'));
  await page.waitForTimeout(1700);await click('#voiceRecord');await page.waitForSelector('#voiceCheck');
  assert.equal(await page.evaluate(()=>requests.length),0);
  await click('#voiceCheck');
  await page.waitForFunction(()=>document.getElementById('voiceFeedback').textContent.includes('3 / 4'));
  const check=await page.evaluate(()=>requests[0]);
  assert.ok(check.size>200);
  assert.deepEqual(check.context,{mode:'pronunciation',language:'de'});
  assert.match(await page.textContent('#voiceFeedback'),/«der»/);await snap('feedback');
  await click('#voiceClose');
  await click('.nav [data-page="ai"]');await click('#aiPlus');await click('#aiPronounce');
  await click('#voiceClose');
  await page.fill('#aiInput','Первый урок');await click('#aiSend');
  await page.waitForFunction(()=>!eduAiBusy);
  assert.equal(await page.evaluate(()=>requests[1].context.plan.minutes),20);
  assert.match(await page.evaluate(()=>collectEduState().edu_signal_text),/^\d{13}-\d+-\d+$/);
  await page.evaluate(()=>{sessionStorage.uid='22';});
  await load();
  await page.locator('[data-guide-skip]').click();
  assert.equal(await page.evaluate(()=>EDU.journey.context('de')),undefined);
  await page.selectOption('#eduHomeLanguage','en');
  await click('#studyHome [data-go="setup"]');await pick('zh');await pick(2);await pick(5);
  await page.selectOption('#pathLevel','HSK 2');
  await pick('apply');await pick('home');
  assert.equal(await page.inputValue('#studyGoal'),'1');
  await click('[data-go="setup"]');await pick('es');await pick(1);await pick('test');
  assert.ok(await page.isVisible('#placementQuestions'));
  const matrix=await page.evaluate(()=>{
    let count=0;
    for(const l of languagePrograms){
      for(const level of l.levels){
        const c=EDU.studyModel.course(l.id.toUpperCase()+'_'+level.replace(' ',''));
        for(let goal=0;goal<4;goal++){
          localStorage.setItem(eduAccountKey('edu_focus_'+l.id),JSON.stringify({goal,minutes:20}));
          const plan=EDU.studyModel.plan(c);
          if(plan.items.length!==3||!plan.items.some(x=>x.kind==='phrase'||x.kind==='talk'))throw Error(c.key);
          const rec=EDU.journey.recommended(c);
          if(rec&&rec.level!==level)throw Error('wrong level');
          count++;
        }
      }
    }
    return count;
  });
  assert.equal(matrix,140);
  await page.evaluate(()=>{
    setEduInterfaceLanguage('ru');EDU.study.setActive('de','B2');showPage('home');
  });
  await click('#studyHome [data-go="talk"]');
  assert.match(await page.locator('#studyRoom .study-row').first().innerText(),/По твоей цели/);
  // Even a stale limit cached by an older WebView cannot block a different course.
  await page.evaluate(async()=>{
    eduPremiumAccessActive=false;
    EDU.freeDailyLessonStatus={used:true,course_key:'de:B2',unit_index:0,free_units:3};
    await openLanguageLevel('fr','A1');
  });
  assert.ok(await page.isVisible('#languageLevel.active'));
  assert.ok(!await page.isVisible('#premiumOffers'));
  await page.evaluate(async()=>{
    for(let i=0;i<3;i++)for(const stage of ['learn','practice','challenge']){
      if(!EDU.learningProgress.completeStage('DE_B2',i,stage,100).success)throw Error('Stage unavailable');
    }
    await openLanguageLevel('de','B2');
  });
  await click('[data-unit="3"][data-stage="learn"]');
  assert.ok(await page.isVisible('#languageLesson.active'));
  assert.ok(!await page.isVisible('#premiumOffers'));
  assert.equal(await page.locator('#eduFreeLessonLimitOverlay').count(),0);
  assert.deepEqual(errors,[]);
  console.log('Onboarding, plan, first lesson, recall, voice and account isolation OK',width);
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
