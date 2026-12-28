// Playwright. Isolated Telegram profiles, no external traffic.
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
  const snap=async name=>{
    await page.waitForTimeout(330);
    if(process.env.EDU_SCREEN_DIR)await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,'guide-'+width+'-'+name+'.png')});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'overflow '+name);
  };
  const nav=tab=>click('.nav [data-page="'+tab+'"]');
  const next=()=>click('[data-guide-next]');
  const open=()=>page.isVisible('#lumiGuide[open]');
  const targets=['','.nav [data-page=home]','#home [data-lives]','.nav [data-page=ai]',
    '.nav [data-page=profile]','#studyHome .lesson-cover .study-main'];
  const check=async(i,prefix='')=>{
    assert.equal(await page.getAttribute('#lumiGuide','data-step'),String(i));
    assert.equal(await page.locator('.guide-meter .lit').count(),i);
    await snap(prefix+i);
    const errors=await page.evaluate(selector=>{
      const problems=[],el=s=>document.querySelector(s),box=s=>el(s).getBoundingClientRect();
      const card=box('.guide-card'),body=el('.guide-body');
      if(body.scrollHeight>body.clientHeight+1||card.top<0||card.bottom>innerHeight)problems.push('card clipped');
      if(!el('#lumiGuide').contains(document.activeElement))problems.push('focus outside');
      if(selector){
        const r=box(selector),s=box('.guide-spot');
        if(s.left>r.left+1||s.right<r.right-1||s.top>r.top+1||s.bottom<r.bottom-1)problems.push('target missed');
        if(card.bottom>s.top&&s.bottom>card.top)problems.push('spot covered');
        if(selector.startsWith('#')&&r.bottom>box('.nav').top)problems.push('target behind nav');
      }
      return problems;
    },targets[i-1]);
    assert.deepEqual(errors,[],prefix+i);
  };
  await load();
  await check(1);
  assert.match(await page.innerText('#guideHeading'),/Луми/);
  assert.ok(await page.isHidden('[data-guide-back]'));
  await next();await check(2);
  await click('[data-guide-back]');await check(1);
  for(let i=2;i<=6;i++){
    await next();await check(i);
    if(i===3)assert.match(await page.innerText('#guideText'),/5 жизней.*час/);
  }
  assert.ok(await page.isVisible('.guide-spot [data-guide-next]'));
  assert.equal((await page.textContent('[data-guide-next]')).trim(),'Выбрать язык');
  assert.equal(await page.locator('#studyHome [data-go=starter]').count(),0);
  await next();
  assert.ok(await page.isVisible('#journey.active [data-path=en]'));
  assert.equal(await open(),false);
  assert.match(await page.innerText('#journey h1'),/Какой язык учим/);
  await click('[data-path=en]');
  assert.match(await page.innerText('#journey h1'),/Зачем тебе язык/);
  await click('[data-path="1"]');
  assert.equal(await page.locator('#journey [data-path=test]').count(),0);
  assert.equal(await page.inputValue('#pathLevel'),'A0');
  await click('[data-path=apply]');
  assert.match(await page.innerText('[data-path=start]'),/Начать урок/);
  await click('[data-path=start]');
  await page.waitForSelector('#languageLesson.active');
  assert.equal(await page.locator('#pathAnswer').count(),0);
  assert.equal(await page.evaluate(()=>EDU.journey.context('en').phrases),0);
  assert.equal(await page.textContent('#home [data-lives] b'),'5');
  await load();assert.equal(await open(),false);
  assert.match(await page.innerText('#studyHome .lesson-cover .study-main'),/Начать урок/);
  for(const tab of ['friends','store']){
    await nav(tab);await snap(tab);
    assert.ok(await page.isVisible('#'+tab+' .guide-tip'));
    if(tab==='friends')await click('.guide-tip button');
    await nav('home');await nav(tab);
    assert.equal(await page.locator('.guide-tip').count(),0);
  }
  assert.deepEqual(await page.evaluate(()=>JSON.parse(collectEduState().edu_lumi_guide_v1)),{home:true,friends:true,store:true});

  await page.evaluate(()=>{sessionStorage.uid='22';setEduInterfaceLanguage('en');});
  await page.emulateMedia({reducedMotion:'reduce'});
  await load();assert.ok(await open());
  assert.match(await page.innerText('#guideHeading'),/Hi/);
  assert.match(await page.getAttribute('.guide-picture img','src'),/lumi-hello/);
  await click('[data-guide-skip]');
  await load();assert.equal(await open(),false);
  assert.match(await page.innerText('#studyHome .lesson-cover .study-main'),/Choose a language/);
  await nav('friends');assert.match(await page.innerText('.guide-tip'),/friend/);
  await nav('profile');await page.selectOption('#colorMode','light');
  assert.match(await page.innerText('#repeatGuide'),/Lumi/);
  await click('#repeatGuide');
  await page.keyboard.press('Escape');
  assert.ok(await page.isVisible('#profile.active'));
  await click('#repeatGuide');
  await page.setViewportSize({width:740,height:320});
  for(let i=1;i<=6;i++){
    if(i>1)await next();
    await check(i,'side');
  }
  await click('[data-guide-back]');await click('[data-guide-back]');await click('[data-guide-back]');
  await check(3,'return');
  await page.setViewportSize({width,height:width===320?568:844});
  await check(3,'light');
  await click('[data-guide-skip]');
  assert.ok(await page.isVisible('#profile.active'));

  // Existing course, no stored tour flag. Loading should be silent and replay should keep the course.
  await page.evaluate(()=>{
    sessionStorage.uid='46';
    localStorage.setItem('study.user:46:edu_language_levels',JSON.stringify({en:'A1'}));
    localStorage.setItem('study.user:46:edu_last_language','en');
    setEduInterfaceLanguage('ru');
  });
  await load();assert.equal(await open(),false);
  await nav('profile');
  await page.evaluate(()=>{eduPremiumAccessActive=true;EDU.lives.render();});
  await click('#repeatGuide');await next();await next();
  assert.match(await page.innerText('#guideText'),/безлимитные/);
  await next();await next();await next();await check(6,'existing');
  assert.match(await page.innerText('[data-guide-next]'),/На главную/);
  await next();
  assert.ok(await page.isVisible('#home.active'));
  assert.equal(await page.evaluate(()=>EDU.study.activeLanguage()?.id),'en');
  await page.evaluate(()=>{
    const key=eduAccountKey('edu_lumi_guide_v1');
    const flags=mergeEduStoredValue('edu_lumi_guide_v1','{"preview":100}',localStorage.getItem(key));
    localStorage.setItem(key,flags);
  });
  await load();
  assert.ok(await open());
  assert.ok(await page.isVisible('#studyHome .lesson-cover [data-go=setup]'));
  for(let i=1;i<6;i++)await next();
  await next();
  assert.ok(await page.isVisible('#journey.active [data-path=en]'));
  await load();
  assert.equal(await open(),false);
  assert.equal(await page.evaluate(()=>EDU.study.activeLanguage()?.id),'en');
  assert.ok(await page.isVisible('#studyHome .lesson-cover [data-go=primary]'));

  // Simulate account sync that resolves after the page is already usable.
  await page.route('**/lumi-guide.js*',route=>route.fulfill({
    contentType:'text/javascript',
    body:'window.eduStateReady=new Promise(r=>window.finishSync=r);\n'+fs.readFileSync(path.join(root,'lumi-guide.js'),'utf8')
  }));
  await page.evaluate(()=>sessionStorage.uid='47');
  await load();assert.equal(await open(),false);
  await page.evaluate(()=>{
    localStorage.setItem(eduAccountKey('edu_lumi_guide_v1'),'{"home":true}');
    window.finishSync();
  });
  assert.equal(await open(),false);
  await page.evaluate(()=>sessionStorage.uid='48');
  await load();
  await click('#studyHome [data-go=setup]');
  await page.evaluate(()=>window.finishSync());
  assert.ok(await page.isVisible('#journey.active'));
  assert.equal(await open(),false);
  await page.evaluate(()=>sessionStorage.uid='49');
  await load();
  await page.evaluate(()=>{
    document.documentElement.style.setProperty('--tg-content-safe-area-inset-top','50px');
    document.documentElement.style.setProperty('--tg-safe-area-inset-bottom','28px');
    window.finishSync();
  });
  await page.waitForSelector('#lumiGuide[open]');
  for(let i=2;i<=6;i++){
    await next();
    if([2,3,6].includes(i))await check(i,'inset');
  }
  await next();
  assert.ok(await page.isVisible('#journey.active [data-path=en]'));
  assert.deepEqual(errors,[]);
  console.log('Lumi tour, direct language setup without quiz, account isolation, skip, replay, tips and rotation OK',width);
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
