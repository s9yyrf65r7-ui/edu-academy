// Playwright. Local profiles and API fixtures only. No outbound traffic.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const width=Number(process.env.W||390);
  const page=await browser.newPage({isMobile:true,hasTouch:true,locale:'ru-RU',deviceScaleFactor:Number(process.env.DPR||1),
    viewport:{width,height:width===320?568:844}});
  page.setDefaultTimeout(15000);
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
    await page.evaluate(async()=>{
      const images=document.querySelectorAll('.page.active :is(.academy-token,.lumi-art,.study-icon img)');
      await Promise.all([...images].filter(img=>img.getClientRects().length).map(img=>img.decode()));
    });
    if(process.env.EDU_SCREEN_DIR)await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,'lumi-'+width+'-'+name+'.png')});
    const faint=await page.evaluate(()=>{
      if(document.documentElement.dataset.theme!=='light')return [];
      return [...document.querySelectorAll('.page.active *')].filter(el=>{
        if(!el.offsetWidth||![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))return false;
        const rgb=v=>v.match(/[0-9.]+/g).map(Number);
        if(Math.min(...rgb(getComputedStyle(el).color).slice(0,3))<165)return false;
        for(let p=el;p;p=p.parentElement){
          const style=getComputedStyle(p),bg=rgb(style.backgroundColor);
          if(style.backgroundImage!=='none')return false;
          if((bg[3]??1)>.75)return bg[0]>203;
        }
        return true;
      }).map(el=>el.tagName+'.'+el.className+':'+el.innerText.slice(0,26));
    });
    assert.deepEqual(faint,[],name+' · pale text');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'overflow '+name);
  };
  const go=name=>page.evaluate(p=>showPage(p),name);
  await load();
  await page.locator('[data-guide-skip]').click();
  await snap('intro');
  await go('profile');
  await page.selectOption('#colorMode','light');
  await page.locator('#colorMode').evaluate(el=>el.scrollIntoView({block:'center'}));await snap('settings');
  await load();
  assert.equal(await page.getAttribute('html','data-theme'),'light');
  await snap('introLight');
  await click('#studyHome [data-go=courses]');
  await click('#languages [data-go=starter]');await pick('de');await snap('starter');
  await pick('next');await pick(8);await page.fill('#pathAnswer','heißt');await pick('check');await pick('plan');
  await pick(1);await page.selectOption('#pathLevel','A1');await pick('apply');await pick('home');
  await page.evaluate(()=>{
    tg.initData='LOCAL';publicStudentId=17;window.paid=false;window.events=[];window.rejectStage=true;
    window.confirm=()=>true;
    eduStoreApi=async()=>({balance:1100,inventory:[],catalog:[
      {item_id:'a',category:'frame',slot:'frame',rarity:'legendary',name:'Рамка',preview:'A',price_xp:600},
      {item_id:'b',category:'title',slot:'title',rarity:'rare',name:'Ученик',preview:'STUDENT',price_xp:700}
    ]});
    window.feedback=null;
    tg.isVersionAtLeast=()=>true;
    tg.shareMessage=(id,done)=>{window.shareId=id;done(false);};
    tg.openTelegramLink=url=>{window.link=url;};
    navigator.canShare=()=>true;
    navigator.share=({files})=>{window.shared=files[0].type;};
    supabaseClient={functions:{invoke:async(name,{body})=>{
      events.push(body);
      const send=data=>({data:{success:true,...data}});
      if(name==='smart-handler')return send({active:false});
      if(name==='ai-tutor')return send({reply:'Составь короткую фразу о себе. Начни с Ich bin…'});
      if(body.action==='preview_status')return send({remaining:2});
      if(body.action==='complete_stage')return rejectStage?{error:{}}:send({score:100,passed:true,total_xp:10,current_streak:1,xp_awarded:10});
      if(body.action==='feedback_save')feedback={comment:body.comment,stars:body.stars};
      if(body.action==='feedback_delete')feedback=null;
      if(body.action?.startsWith('feedback_'))return send({item:feedback});
      if(body.action==='rewards')return send({invited:0,earned:0,pending:0});
      if(body.action==='progress_share')return send({id:body.native?'fixture':null,url:'https://t.me/ExampleBot',caption:'EDU Academy · 1/30'});
      if(body.action==='admin_feedback')return send({summary:{avg:4,total:1},lessons:[{lesson_key:'de:A1:unit-1:learn',avg:4,total:1}],
        recent:[{lesson_key:'de:A1:unit-1:learn',stars:4,updated_at:new Date().toISOString(),comment:'<img src=x onerror=alert(1)>Текст'}]});
      return {error:{}};
    }}};
  });
  await go('profile');await page.selectOption('#colorMode','dark');
  await go('home');await snap('night');
  await go('friends');await snap('friendsNight');
  await go('ai');await page.waitForSelector('#ai.active');await snap('aiNight');
  await go('profile');await snap('profileNight');await page.selectOption('#colorMode','light');
  await go('friends');await snap('friendsDay');
  await go('home');await snap('home');
  await page.evaluate(()=>{
    window.savedSpeak=EDU.lessonEngine.speak;
    EDU.lessonEngine.speak=(text,locale)=>{window.spoken={text,locale};return true;};
  });
  const phrase=await page.textContent('.listen-word [lang=de]');
  await click('.listen-word');
  assert.equal(await page.evaluate(()=>window.spoken.text),phrase);
  assert.match(await page.evaluate(()=>window.spoken.locale),/^de/);
  assert.ok(await page.isVisible('.listen-word .word-meaning'));
  await page.evaluate(()=>{EDU.lessonEngine.speak=()=>false;});
  await click('.listen-word');
  assert.match(await page.innerText('.listen-word .word-meaning'),/Без звука/);
  await page.evaluate(()=>{EDU.lessonEngine.speak=window.savedSpeak;});
  assert.equal(await page.evaluate(()=>events.filter(e=>e.message).length),0);
  await click('.lumi .ask');
  await page.waitForFunction(()=>document.querySelector('.lumi-answer')?.textContent.includes('Ich bin'));
  await go('profile');await snap('profile');await go('home');
  assert.ok(await page.isHidden('.lumi .ask'));
  assert.equal(await page.evaluate(()=>events.filter(e=>e.message)[0].context.language),'de');
  assert.equal(await page.evaluate(()=>events.filter(e=>e.message).length),1);
  await page.locator('.lumi').evaluate(el=>el.scrollIntoView({block:'center'}));await snap('coach');
  await go('ai');await page.waitForSelector('#ai.active');await snap('chat');
  assert.ok(await page.locator('#aiWelcome .lumi-art').evaluate(el=>!el.getClientRects().length||el.clientWidth>=86));
  await go('home');await click('[data-go="map"]');await snap('map');
  await page.evaluate(()=>{
    const unit=EDU.authoredCurriculum.getCourse('de','A1')[0];
    const tasks=unit.exercises.filter(e=>e.masteryStages.includes('learn')).slice(0,6);
    const last=tasks.splice(2,1)[0];tasks.push(last);
    window.expected=last.answer;
    const key=EDU.practiceSync.scoped('edu_lesson_checkpoint_v2:de:A1:'+unit.id+':learn');
    localStorage.setItem(key,JSON.stringify({exerciseIds:tasks.map(q=>q.id),answers:tasks.slice(0,5).map(q=>q.answer),total:6,savedAt:Date.now()}));
    EDU.onOpenStage({level:'DE_A1',unitIndex:0,stageId:'learn'});
  });
  await page.evaluate(()=>window.scrollTo(0,0));await snap('lessonTop');
  assert.equal(await page.locator('.edu-mastery-phase [aria-current=step]').count(),1);
  const formula=page.locator('.edu-textbook-formula').first();
  assert.ok(await formula.evaluate(el=>{
    const style=getComputedStyle(el);
    const luminance=color=>color.match(/\d+/g).slice(0,3).map(v=>v/255).reduce((sum,c,i)=>
      sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4),0);
    const fg=luminance(style.color),bg=luminance(style.backgroundColor);
    return (Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)>=4.5;
  }),'Grammar formula must have readable contrast');
  await formula.evaluate(el=>el.scrollIntoView({block:'center'}));await snap('example');
  await page.locator('#eduEngineStageExercise').evaluate(el=>el.scrollIntoView({block:'center'}));
  await snap('lesson');
  const submit='#eduEngineStageExercise [data-submit]';
  await page.fill('#eduEngineStageExercise [data-answer]',await page.evaluate(()=>expected));
  await click(submit);
  const receipts=()=>page.evaluate(()=>events.filter(e=>e.action==='complete_stage').map(e=>e.submissionId));
  assert.equal((await receipts()).length,1);
  assert.equal(await page.locator('[data-rate]').count(),0);
  await page.evaluate(()=>{rejectStage=false;});
  await click(submit);
  await page.waitForFunction(()=>document.querySelector('[data-receipt]')?.innerText.includes('сохранён'));
  const tokens=await receipts();
  assert.ok(tokens[0]);assert.deepEqual(tokens,[tokens[0],tokens[0]]);
  await click('[data-stars="4"]');
  await page.fill('.review-form textarea','Примеры помогли!');
  await click('[data-save]');await snap('review');
  assert.equal(await page.evaluate(()=>feedback.stars),4);
  assert.equal(await page.evaluate(()=>events.find(e=>e.action==='feedback_save').lesson),'de:A1:unit-1:learn');
  await click('[data-stars="5"]');await click('[data-save]');
  assert.equal(await page.evaluate(()=>feedback.stars),5);
  await click('[data-remove]');assert.equal(await page.evaluate(()=>feedback),null);
  await page.evaluate(()=>{
    const units=EDU.authoredCurriculum.getCourse('de','A1');
    const end=units.length-1;
    for(let i=0;i<=end;i++){
      for(const id of ['learn','practice','challenge']){
        if(i!==end||id!=='challenge')EDU.learningProgress.completeStage('DE_A1',i,id,100);
      }
    }
    const last=units[end],tasks=last.exercises.filter(e=>e.masteryStages.includes('challenge')).slice(0,6);
    const key=EDU.practiceSync.scoped('edu_lesson_checkpoint_v2:de:A1:'+last.id+':challenge');
    localStorage.setItem(key,JSON.stringify({exerciseIds:tasks.map(q=>q.id),answers:tasks.map(q=>q.answer),total:6,savedAt:Date.now()}));
    EDU.onOpenStage({level:'DE_A1',unitIndex:end,stageId:'challenge'});
  });
  await page.waitForSelector('.lumi-finish');
  await page.locator('.lumi-finish').evaluate(el=>el.scrollIntoView({block:'center'}));
  await page.waitForSelector('.lumi-spark',{state:'attached'});
  await page.waitForTimeout(1200);await snap('finish');
  assert.equal(await page.locator('.lumi-spark').count(),0);
  await go('home');await click('[data-go=week]');await click('[data-go=share]');await page.waitForSelector('#lumiCard a');await click('#lumiCard .dismiss');
  await go('profile');await click('#progressCard');await page.waitForSelector('#lumiCard a');
  assert.equal(await page.locator('#lumiCard img').evaluate(img=>img.naturalWidth),1080);
  await snap('card');
  await click('#lumiCard .lumi-btn');assert.equal(await page.evaluate(()=>shareId),'fixture');
  await click('#lumiCard button.plain');assert.equal(await page.evaluate(()=>shared),'image/png');
  await page.evaluate(()=>{tg.shareMessage=undefined;});
  await click('#lumiCard .lumi-btn');assert.match(await page.evaluate(()=>link),/^https:\/\/t.me\/share\/url/);
  await click('#lumiCard .dismiss');
  await page.evaluate(()=>{publicStudentRole='owner';updateProfile();showPage('eduAdminPanel');});
  await click('[aria-controls=dashMore]');await click('#lessonReviews summary');
  await page.waitForSelector('#reviewStats button');
  assert.equal(await page.locator('#reviewStats img').count(),0);
  await snap('analytics');
  await go('store');await snap('store');
  assert.equal(await page.innerText('#reviewStats'),'');
  await go('premium');await snap('plans');
  await go('profile');await page.selectOption('#colorMode','system');
  await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
  await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
  await page.evaluate(()=>showAchievementToast({title:'Пройдено',icon:'★',description:'Урок'}));
  await page.waitForTimeout(150);
  assert.equal(await page.locator('.lumi-spark').count(),0);
  await page.emulateMedia({colorScheme:'light'});
  await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');
  await page.evaluate(()=>{sessionStorage.uid='24';});
  await load();assert.equal(await page.getAttribute('html','data-theme'),'dark');
  await page.locator('[data-guide-skip]').click();
  assert.equal(await page.locator('.lumi-answer').count(),0);
  await page.evaluate(()=>{sessionStorage.uid='17';});
  await load();assert.equal(await page.getAttribute('html','data-theme'),'light');
  assert.match(await page.innerText('.lumi-answer'),/Ich bin/);
  assert.deepEqual(errors,[]);
  console.log('Appearance, account switch, daily tip, feedback, motion and Telegram sharing OK',width);
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
