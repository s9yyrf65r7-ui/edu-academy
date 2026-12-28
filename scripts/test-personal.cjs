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
    await page.setViewportSize({width:320,height:568});
    await page.addInitScript(()=>{
      window.Telegram={WebApp:{ready(){},expand(){},initData:'SYNTHETIC',initDataUnsafe:{user:{id:sessionStorage.student||'101'}}}};
    });
    const load=async id=>{
      if(id)await page.evaluate(id=>sessionStorage.student=id,id);
      await page.goto('http://edu.test/index.html',{waitUntil:'load'});
    };
    const click=sel=>page.locator(sel).first().click();
    const hearts=()=>page.textContent('#home [data-lives] b');
    const capture=async name=>{
      if(process.env.EDU_SCREEN_DIR)await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,name+'.png')});
    };
    await load();
    assert.equal(await hearts(),'5');
    await page.evaluate(()=>{
      EDU.study.setActive('en','A1');
      EDU.learningProgress.completeStage('EN_A1',0,'learn',100);
      EDU.onOpenStage({level:'EN_A1',unitIndex:0,stageId:'practice'});
      const ex=EDU.authoredCurriculum.getCourse('en','A1')[0].exercises.filter(q=>q.masteryStages.includes('practice')).slice(0,6);
      const key=EDU.practiceSync.scoped('edu_lesson_checkpoint_v2:en:A1@v2:'+EDU.authoredCurriculum.getCourse('en','A1')[0].id+':practice');
      localStorage.setItem(key,JSON.stringify({answers:['incorrect'],exerciseIds:ex.map(e=>e.id),total:6,savedAt:Date.now()}));
      const quiz=Array.from({length:6},(_,n)=>({type:'choice',id:'test'+n,prompt:'Question '+n,answer:'yes',options:['yes','no']}));
      const session=EDU.lessonEngine.createSession({title:'Test',exercises:quiz,correction:true,deferXP:true});
      EDU.courseUI.renderExercise(session.current(),session,document.getElementById('eduEngineStageExercise'),{lives:true});
    });
    const panel='#eduEngineStageExercise ',submit=panel+'[data-submit]';
    await click(submit);
    assert.equal(await hearts(),'5');
    const start=Date.now(),hour=60*60*1000;
    await page.clock.setFixedTime(start);
    for(let i=4;i>=0;i--){
      await page.locator(panel+'[data-choice]').filter({hasText:'no'}).click();
      await click(submit);
      assert.equal(await hearts(),String(i));
      await click(submit);
    }
    await page.waitForSelector('#livesDialog[open]');
    assert.match(await page.innerText('#livesDialog'),/Каждый час/);
    assert.match(await page.innerText('[data-clock]'),/60:00$/);
    await capture('empty-hearts');
    await click('.life-premium');
    assert.ok(await page.isVisible('#premiumOffers'));
    await click('#premium .back');
    assert.ok(await page.isVisible('#languageLesson'));
    await click(submit);
    const checkLocked=async()=>{
      assert.equal(await hearts(),'0');
      assert.deepEqual(await page.locator('#livesDialog button').allTextContents(),['×','Безлимит с Premium →','Подождать']);
      assert.doesNotMatch(await page.innerText('#livesDialog'),/повтор|бесплат|\+1/i);
    };
    await checkLocked();
    await click('#livesDialog .secondary');
    await page.clock.setFixedTime(start+hour-1);
    await click(submit);
    await checkLocked();
    assert.match(await page.innerText('[data-clock]'),/0:01$/);
    await page.clock.setFixedTime(start+hour);
    await page.evaluate(()=>EDU.lives.render());
    assert.match(await page.innerText('[data-clock]'),/60:00$/);
    assert.equal(await hearts(),'1');
    assert.doesNotMatch(await page.innerText('#livesDialog'),/повтор|бесплат|\+1/i);
    await click('#livesDialog .secondary');
    await click(submit);
    assert.match(await page.textContent(panel+'.edu-lesson-meta'),/6 из 6/);
    await load();
    assert.equal(await hearts(),'1');
    for(const [elapsed,expected] of [[2*hour-1,1],[2*hour,2],[5*hour,5],[6*hour,5]]){
      await page.clock.setFixedTime(start+elapsed);
      await page.evaluate(()=>EDU.lives.render());
      assert.equal(await hearts(),String(expected));
    }
    await page.evaluate(async()=>{
      window.premium={active:true,trial_used:true,plan:'trial',expires_at:new Date(Date.now()+3600000).toISOString()};
      supabaseClient={functions:{invoke:async(name,{body})=>{
        if(name==='smart-handler')return {data:{success:true,...premium}};
        if(name==='ai-tutor'){
          window.sent=body;
          return {data:new Response(new ReadableStream({start(c){
            window.pushFrame=obj=>c.enqueue(new TextEncoder().encode('data: '+JSON.stringify(obj)+'\n\n'));
            window.finish=()=>c.close();
          }}))};
        }
        return {error:{}};
      }}};
      await checkPremiumStatus();
      EDU.lives.spend();
      eduAiVoiceEnabled=false;
      showPage('ai');
    });
    assert.equal(await hearts(),'∞');
    assert.equal(await page.locator('#premiumTrial,#trialButton').count(),0);
    assert.match(await page.textContent('#aiResume small'),/Тренировка.*1 \/ 6/);
    await click('#aiResume');
    assert.deepEqual(await page.evaluate(()=>sent.context.lesson),{stage:'practice',unit:1,answered:1,total:6});
    assert.ok(await page.evaluate(()=>sent.stream));
    await page.evaluate(()=>pushFrame({delta:'Часть <b>'}));
    await page.waitForSelector('.assistant[aria-busy]');
    assert.equal(await page.textContent('.assistant'),'Часть <b>');
    assert.equal(await page.locator('#aiChat b').count(),0);
    assert.ok(await page.evaluate(()=>eduAiBusy));
    await page.evaluate(()=>{pushFrame({success:true,reply:'Часть <b> и конец'});finish();});
    await page.waitForFunction(()=>!eduAiBusy);
    assert.equal(await page.locator('#aiChat .assistant').count(),1);
    assert.equal(await page.evaluate(()=>eduAiHistory.at(-1).content),'Часть <b> и конец');
    await page.evaluate(()=>{showPage('home');EDU.study.setActive('zh','HSK 1');showPage('ai');});
    assert.equal(await page.evaluate(()=>eduAiHistory.length),0);
    assert.match(await page.textContent('#aiCourse'),/HSK 1/);
    await load('102');
    assert.equal(await hearts(),'5');
    assert.equal(await page.evaluate(()=>EDU.study.activeLanguage()?.id),undefined);
    await page.evaluate(()=>{EDU.study.setActive('en','A1');eduPremiumAccessActive=true;showPage('ai');});
    assert.match(await page.textContent('#aiResume small'),/Тема 1 · Разбор/);
    // A timer saved by the previous version keeps its first deadline only.
    const oldDeadline=start+6*hour+20*60*1000;
    await page.evaluate(next=>{
      localStorage.setItem(eduAccountKey('edu_lives_v1'),JSON.stringify({count:0,next,updated:Date.now()}));
    },oldDeadline);
    await load();
    await page.evaluate(()=>{setEduInterfaceLanguage('en');EDU.lives.allow();});
    assert.equal(await hearts(),'0');
    assert.match(await page.innerText('[data-clock]'),/Next life in 20:00/);
    assert.deepEqual(await page.locator('#livesDialog button').allTextContents(),['×','Unlimited lives with Premium →','Wait']);
    for(const [elapsed,expected] of [[0,1],[hour-1,1],[hour,2]]){
      await page.clock.setFixedTime(oldDeadline+elapsed);
      await page.evaluate(()=>EDU.lives.render());
      assert.equal(await hearts(),String(expected));
    }
    assert.deepEqual(errors,[]);
    console.log('Lives, lesson return, hourly refill, trial, stream, course and learner isolation OK');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
