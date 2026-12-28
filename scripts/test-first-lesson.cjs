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
    await page.waitForTimeout(460);
    if(process.env.EDU_SCREEN_DIR)await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,'first-'+width+'-'+name+'.png')});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'overflow '+name);
  };
  await load();
  await page.locator('[data-guide-skip]').click();
  await snap('welcome');
  assert.match(await page.getAttribute('.lesson-figure img','src'),/lumi-wave/);
  assert.equal(await page.locator('#premiumTrial,#trialButton').count(),0);
  await click('#studyHome [data-go=courses]');
  await click('#languages [data-go=starter]');await pick('back');
  assert.ok(await page.isVisible('#languages.active'));
  await click('#languages [data-go=starter]');await pick('en');await pick('next');await pick(8);
  await page.fill('#pathAnswer','name');await pick('check');await snap('hint');
  assert.match(await page.innerText('.phrase-fix'),/your перед name/);
  await page.fill('#pathAnswer','your name');await pick('check');await snap('phrase');
  assert.ok(await page.isHidden('.phrase-reveal .journey-sample'));
  await click('.phrase-reveal summary');
  assert.match(await page.innerText('.phrase-reveal'),/your name/);
  await pick('home');await load();
  assert.match(await page.innerText('.lesson-caption'),/What is your name/);
  await click('[data-go=plan]');await pick(2);await pick('apply');await snap('work');
  assert.match(await page.innerText('.path-agenda'),/Я работаю в офисе/);
  await pick('home');await load();await click('[data-go=primary]');await snap('office');
  await pick('next');await pick(16);
  await page.fill('#pathAnswer','in office');await pick('check');
  assert.match(await page.innerText('.phrase-fix'),/артикль an/);
  await page.fill('#pathAnswer','I work in an office.');await pick('check');await pick('course');
  await page.waitForSelector('#languageLesson.active');
  assert.equal(await page.innerText('#home [data-lives] b'),'5');
  const box=page.locator('#eduEngineStageExercise');
  await box.locator('[data-match-index]').first().waitFor();
  await box.locator('select').evaluateAll(nodes=>nodes.forEach(el=>{
    el.value='буква';el.dispatchEvent(new Event('change',{bubbles:true}));
  }));
  await box.locator('[data-submit]').click();
  await page.waitForTimeout(280);await snap('mistake');
  assert.equal(await page.textContent('#home [data-lives] b'),'4');
  assert.equal(await box.locator('.coach-feedback p').count(),2);
  assert.equal((await box.innerText()).split('Твой выбор').length,2);
  assert.ok(await page.evaluate(()=>EDU.coach.focus('en','A0').prompt.includes('letter')));
  assert.equal(await page.evaluate(()=>EDU.coach.focus('de','A1')),null);
  await page.evaluate(()=>{eduPremiumAccessActive=true;showPage('ai')});await snap('focus');
  assert.match(await page.innerText('#aiIdeas [data-ai-focus]'),/Алфавит/);
  assert.equal(await page.locator('#aiChat .assistant').count(),0);
  await page.evaluate(()=>{eduPremiumAccessActive=false;showPage('home');EDU.motion.record({current_streak:8})});
  await click('[data-looks]');await snap('outfits');
  assert.equal(await page.locator('[data-look]:enabled').count(),3);
  await click('[data-look=mint]');await load();await snap('mint');
  assert.match(await page.getAttribute('.lesson-figure img','src'),/lumi-mint/);
  await click('[data-go=map]');await page.locator('.rail-map').evaluate(el=>el.scrollIntoView({block:'start'}));await snap('map');
  await page.evaluate(()=>{EDU.motion.record({current_streak:1});showPage('profile')});
  await click('#lumiLooks');assert.equal(await page.locator('[data-look]:enabled').count(),3);
  await click('[data-dismiss]');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.evaluate(()=>sessionStorage.uid='88');await load();
  await page.locator('[data-guide-skip]').click();
  assert.match(await page.getAttribute('.lesson-figure img','src'),/lumi-hello/);
  assert.equal(await page.evaluate(()=>EDU.coach.focus('en','A0')),null);
  await page.evaluate(()=>showPage('profile'));
  await click('#lumiLooks');assert.equal(await page.locator('[data-look]:enabled').count(),1);
  await click('[data-dismiss]');
  assert.deepEqual(errors,[]);
  console.log('Intro, contextual lesson, error feedback, AI suggestion, rewards, reduced motion and account isolation OK',width);
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
