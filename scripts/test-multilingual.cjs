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
    if(process.env.EDU_SCREEN_DIR)await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,'poly-'+width+'-'+name+'.png')});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'overflow '+name);
  };
  await load();
  await click('[data-guide-skip]');
  await click('#studyHome [data-go="setup"]');
  await snap('languages');
  assert.equal(await page.locator('#journey .journey-option small').count(),5);
  for(const lang of ['de','es','fr','zh']){
    if(lang!=='de')await page.evaluate(()=>{showPage('home');EDU.journey.welcome();});
    await pick(lang);
    await pick(0);
    assert.equal(await page.inputValue('#pathLevel'),'A0');
    assert.equal(await page.locator('#pathLevel option').count(),7);
    await pick('apply');
    await pick('start');
    await page.waitForSelector('#languageLesson.active');
    await snap(lang);
    const lesson=page.locator('#languageLesson');
    assert.match(await lesson.innerText(),/Первые звуки и приветствия/);
    assert.ok(await lesson.locator('.edu-grammar-note').count()>0,lang+' pronunciation');
    const examples=await lesson.locator('[data-sample]').evaluateAll(els=>els.map(el=>el.dataset.sample));
    assert.ok(examples.length>=4&&examples.every(x=>!x.includes('Letter ')));
    if(lang==='zh')assert.deepEqual(examples.slice(-4),['妈','麻','马','骂']);
    assert.match(await lesson.locator('.edu-lesson-meta').innerText(),/1 из 6/);
    const open=async(level,i,stageId)=>page.evaluate(({lang,level,i,stageId})=>{
      const key=lang.toUpperCase()+'_'+level;
      EDU.onOpenStage({level:key,unitIndex:i,stageId});
    },{lang,level,i,stageId});
    await open(lang==='zh'?'HSK1':'A1',39,'practice');
    assert.match(await lesson.locator('.edu-lesson-meta').innerText(),/1 из 6/);
    await open(lang==='zh'?'HSK6':'C2',14,'challenge');
    assert.match(await lesson.innerText(),/Финальная редактура заявления/);
    assert.equal(await lesson.locator('[data-hint]').count(),0);
    assert.equal(await lesson.locator('[data-writing-draft]').count(),1);
    assert.equal(await lesson.locator('[data-reading-response]').count(),1);
    await snap(lang+'-advanced');
    await click('#languageLesson .edu-extension > summary');
    const passage=lesson.locator('.edu-reading-passage');
    await passage.waitFor({state:'visible'});
    const source=await passage.innerText();
    assert.ok(source.length>250,lang+' final reading length '+source.length+' '+source.slice(0,55));
    await passage.evaluate(el=>el.scrollIntoView({block:'start'}));
    await snap(lang+'-reading');
  }
  // Old five-question checkpoint keeps its four completed answers and the fifth question.
  const text=await page.evaluate(()=>{
    const unit=EDU.authoredCurriculum.getCourse('de','A1')[0];
    const old=unit.exercises.filter(e=>e.masteryStages.includes('learn')).slice(0,5);
    old.push(old.splice(2,1)[0]);
    const key=EDU.practiceSync.scoped('edu_lesson_checkpoint_v2:de:A1:'+unit.id+':learn');
    localStorage.setItem(key,JSON.stringify({exerciseIds:old.map(q=>q.id),answers:old.slice(0,4).map(q=>q.answer),total:5,savedAt:Date.now()}));
    EDU.onOpenStage({level:'DE_A1',unitIndex:0,stageId:'learn'});
    return old[4].prompt;
  });
  assert.match(await page.innerText('#eduEngineStageExercise .edu-lesson-meta'),/5 из 6/);
  assert.ok((await page.innerText('#eduEngineStageExercise')).includes(text));
  assert.deepEqual(errors,[]);
  console.log('Four new starter routes, A1/HSK1 unit 40, final lessons and old checkpoints OK',width);
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
