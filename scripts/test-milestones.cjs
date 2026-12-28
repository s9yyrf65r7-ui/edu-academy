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
    if(process.env.EDU_SCREEN_DIR)await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,'progress-'+width+'-'+name+'.png')});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'overflow '+name);
  };
  await load();
  await page.locator('[data-guide-skip]').click();
  await click('#studyHome [data-go=courses]');
  await click('#languages [data-go=starter]');await pick('de');await snap('intro');
  await pick('next');await pick(8);await page.fill('#pathAnswer','heißt');await pick('check');await pick('plan');
  await pick(1);await pick('apply');await pick('home');
  await page.evaluate(()=>{
    tg.initData='LOCAL';publicStudentId=17;window.paid=false;window.events=[];window.rejectStage=true;
    window.confirm=()=>true;
    tg.openInvoice=(url,callback)=>{window.invoice=url;window.paid=true;callback('paid');};
    supabaseClient={functions:{invoke:async(name,{body})=>{
      events.push(body);
      const send=data=>({data:{success:true,...data}});
      if(name==='smart-handler'){
        if(body.action!=='status')throw Error('Unexpected Premium action');
        return send({active:paid,paid_plan:body.invoice_ref==='test-invoice'&&paid?'week_v3':null,plan:'week_v3',expires_at:new Date(Date.now()+8640000).toISOString()});
      }
      if(name==='telegram-payment')return send({invoice_link:'test-invoice',invoice_ref:'test-invoice'});
      if(name==='ai-tutor')return send({reply:'Guten Tag!'});
      if(body.action==='preview_status')return send({remaining:3});
      if(body.action==='certificate')return send({score:100,issued:new Date().toISOString()});
      if(body.action==='complete_stage')return rejectStage?{error:{}}:send({score:100,passed:true,total_xp:10,current_streak:1,xp_awarded:10});
      if(body.action==='feedback_get')return send({feedback:null});
      if(body.action==='rewards')return send({pending:7,gifts:1,invited:3,earned:2,place:2,prize:60});
      if(body.action==='redeem')return send({days:7});
      if(body.action==='invite_link')return send({url:'https://t.me/ExampleBot?start=ref_17'});
      if(body.action==='profile')return send({isFriend:true,profile:{display_name:'Оля',public_id:45}});
      return {error:{}};
    }}};
  });
  const go=pageName=>page.evaluate(p=>showPage(p),pageName);
  await go('ai');
  await page.waitForSelector('#aiPreview');await snap('preview');
  for(let i=0;i<3;i++){
    await page.fill('#aiInput','Guten Tag');await click('#aiSend');
    await page.waitForFunction(()=>!eduAiBusy);
  }
  assert.match(await page.innerText('#aiPreview'),/закончились/);
  await click('#aiPreview');await snap('plans');
  await click('#plan-week_v3');await click('#premiumCheckout');await page.waitForSelector('#ai.active');
  assert.equal(await page.isVisible('#aiPreview'),false);
  await go('home');await click('[data-go="map"]');await page.waitForSelector('.rail-map');await snap('map');
  await click('[data-stop="1"]');
  assert.ok(await page.locator('.edu-unit-card').nth(1).isVisible());
  await page.evaluate(()=>{
    const unit=EDU.authoredCurriculum.getCourse('de','A1')[0];
    const tasks=unit.exercises.filter(e=>e.masteryStages.includes('learn')).slice(0,6);
    const last=tasks.splice(2,1)[0];tasks.push(last);
    window.expected=last.answer;
    const key=EDU.practiceSync.scoped('edu_lesson_checkpoint_v2:de:A1:'+unit.id+':learn');
    localStorage.setItem(key,JSON.stringify({exerciseIds:tasks.map(q=>q.id),answers:tasks.slice(0,5).map(q=>q.answer),total:6,savedAt:Date.now()}));
    EDU.onOpenStage({level:'DE_A1',unitIndex:0,stageId:'learn'});
  });
  const submit='#eduEngineStageExercise [data-submit]';
  await page.fill('#eduEngineStageExercise [data-answer]',await page.evaluate(()=>expected));
  await click(submit);
  const receipts=()=>page.evaluate(()=>events.filter(e=>e.action==='complete_stage').map(e=>e.submissionId));
  assert.equal((await receipts()).length,1);
  await page.evaluate(()=>{rejectStage=false;});
  await click(submit);
  await page.waitForFunction(()=>document.querySelector('[data-receipt]')?.innerText.includes('сохранён'));
  const tokens=await receipts();
  assert.ok(tokens[0]);assert.deepEqual(tokens,[tokens[0],tokens[0]]);
  assert.match(await page.innerText('.coach-win'),/\+10 XP/);
  assert.equal(await page.locator('.coach-win').count(),1);
  await snap('saved');
  await click('[data-result-action]');
  assert.equal((await receipts()).length,2);
  await page.evaluate(()=>{
    EDU.learningProgress.completeStage('DE_A1',0,'practice',100);
    EDU.onOpenStage({level:'DE_A1',unitIndex:0,stageId:'challenge'});
  });
  assert.equal(await page.locator('#eduEngineStageExercise [data-hint]').count(),0);
  assert.deepEqual(await page.evaluate(()=>{
    const draft=document.querySelector('[data-writing-draft]');
    draft.value='Private draft';document.querySelector('[data-writing-save]').click();
    const keys=['edu_writing_drafts_v1','edu_spaced_review_v2','edu_review_cards_v1','edu_learning_quality_v1','speaking_history_v1'];
    const own=keys.map(key=>eduAccountKey(key));
    const draftStored=localStorage.getItem(own[0]).includes('Private draft');
    const privateText=!JSON.stringify(collectEduState()).includes('Private draft');
    tg.initDataUnsafe.user.id='999';
    const separated=keys.every((key,i)=>eduAccountKey(key)!==own[i]&&!localStorage.getItem(eduAccountKey(key)));
    tg.initDataUnsafe.user.id='17';
    return [draftStored,privateText,separated];
  }),[true,true,true]);
  await go('home');await click('[data-go="week"]');await snap('week');
  await click('[data-go="words"]');await page.fill('.word-quiz input','test');await click('.word-quiz button');
  assert.match(await page.innerText('.word-feedback'),/словаре/);
  await page.evaluate(()=>{
    const c=EDU.studyModel.course('DE_A1'),b=c.sections[0];
    for(let i=0;i<b.end;i++)for(const id of ['learn','practice','challenge'])EDU.learningProgress.completeStage('DE_A1',i,id,100);
    const tasks=EDU.studyModel.examTasks(c,{...b,ready:true});
    EDU.studyModel.save('study.exam:DE_A1:0',{ids:tasks.map(q=>q.id),answers:tasks.map(q=>q.answer)});
    showPage('home');
  });
  await click('#studyHome .study-main');await click('[data-go="begin"]');
  await page.fill('[data-response]','Guten Tag. Ich heiße Anna und komme aus Berlin.');
  await click('[data-go="compare"]');await click('[data-go="finish"]');
  await page.waitForSelector('.edu-diploma');await snap('diploma');
  assert.match(await page.innerText('.edu-diploma'),/100%/);
  await go('friends');await click('#inviteFriend');await snap('friends');
  assert.match(await page.inputValue('#inviteResult input'),/ref_17$/);
  await click('#redeemDays');await page.waitForSelector('#redeemDays',{state:'hidden'});
  await page.evaluate(()=>{window.invoice=null;openFriendProfile('45');});
  await click('.gift-btn');await page.waitForFunction(()=>window.invoice==='test-invoice');
  assert.deepEqual(await page.evaluate(()=>events.filter(b=>b.action==='create_invoice').map(b=>b.recipientPublicId??null)),[null,'45']);
  assert.deepEqual(errors,[]);
  console.log('Mini lesson, preview, premium return, auto-save with retry, map, exam, weekly recall, referrals and gifting OK',width);
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
