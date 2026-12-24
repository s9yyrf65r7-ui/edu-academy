// Optional browser regressions. Run with Playwright and CHROMIUM_PATH set if needed.
// The test has no network access. The XP wallet and the social graph live only in this page.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const page=await browser.newPage({isMobile:true,hasTouch:true,locale:'ru-RU',viewport:{width:320,height:620}});
    page.setDefaultTimeout(5000);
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
    const click=sel=>page.locator(sel).first().click();
    const gotoTab=name=>click('.nav [data-page="'+name+'"]');
    const check=async(id)=>{
      assert.equal(await page.locator('.page.active').getAttribute('id'),id);
      const issues=await page.evaluate(()=>{
        const problems=[];
        if(document.documentElement.scrollWidth>innerWidth)problems.push('body');
        const nav=document.querySelector('.nav');
        if(nav.getBoundingClientRect().bottom>innerHeight+1)problems.push('nav');
        for(const el of document.querySelectorAll('.nav button,.page.active button,.page.active select,.page.active summary')){
          const box=el.getBoundingClientRect();
          if(!box.width||!box.height)continue;
          if(box.x<-.5||box.right>innerWidth+.5)problems.push(el.id||el.className||el.innerText);
        }
        return problems;
      });
      assert.deepEqual(issues,[],id+' controls outside viewport: '+issues);
    };
    await check('home');
    await gotoTab('store');
    assert.ok(await page.isVisible('#storeGrid .store-error button'));
    await page.evaluate(()=>{
      eduPremiumAccessActive=true;
      studentName='АлександраАлександровна';
      publicStudentId=841;
      updateProfile();
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async value=>{window.copiedId=value}}});
      const catalog=[
        {item_id:'a',category:'frame',slot:'frame',rarity:'legendary',name:'Рамка',preview:'A',price_xp:600},
        {item_id:'b',category:'title',slot:'title',rarity:'rare',name:'Ученик',preview:'STUDENT',price_xp:700},
        {item_id:'c',category:'theme',slot:'theme',name:'Ранее куплено',rarity:'rare',available_until:'2001-01-01',preview:'*'}
      ];
      window.wallet={catalog,balance:1100,inventory:[{item_id:'c'}]};
      eduStoreApi=async(action,id)=>{
        if(action==='buy'){
          wallet.balance-=catalog.find(item=>item.item_id===id).price_xp;
          wallet.inventory.push({item_id:id});
        }
        if(action==='equip')wallet.inventory.find(item=>item.item_id===id).equipped=true;
        return structuredClone(wallet);
      };
      const user={display_name:studentName,public_id:321,telegram_id:'12345',rank:1,weekly_xp:300};
      friendsApi=async()=>({incoming:[{user,id:'1'}],outgoing:[],friends:[{user}],users:[user]});
    });
    await click('#storeGrid .store-error button');
    await check('store');
    assert.equal(await page.locator('#storeGrid article').count(),2);
    await page.selectOption('#storeFilters','frame');
    assert.equal(await page.locator('#storeGrid article').count(),1);
    page.once('dialog',dialog=>dialog.dismiss());
    await click('#storeGrid [data-item=a]');
    assert.equal(await page.evaluate(()=>wallet.balance),1100);
    page.once('dialog',dialog=>dialog.accept());
    await click('#storeGrid [data-item=a]');
    assert.equal(await page.evaluate(()=>wallet.balance),500);
    await click('[aria-controls=myCollection]');
    await check('store');
    assert.equal(await page.locator('#storeInventory article').count(),2);
    await click('#storeInventory [data-item=a]');
    assert.ok(await page.isDisabled('#storeInventory [data-item=a]'));
    await gotoTab('profile');
    await check('profile');
    assert.ok(await page.isVisible('#profileAvatar.store-frame-legendary'));
    assert.equal(await page.isVisible('#eduAdminPanel'),false);
    await click('#copyPublicId');
    assert.equal(await page.evaluate(()=>window.copiedId),'000841');
    await click('#editProfile');
    assert.ok(await page.isVisible('#studentName'));
    assert.ok(await page.isVisible('#saveProfileName'));
    await check('profile');
    await click('#editProfile');
    await click('.edu-achievements-fold summary');
    assert.equal(await page.locator('#achievements article:visible').count(),20);
    await click('.edu-achievements-fold summary');
    await click('#profileGoals summary');
    assert.ok(await page.isVisible('#eduProgressHub .edu-profile-goal'));
    await click('#profileGoals summary');
    await click('.edu-settings-fold summary');
    assert.ok(await page.isVisible('#eduReminderHour'));
    await page.selectOption('#eduProfileLanguage','en');
    assert.equal(await page.inputValue('#eduHomeLanguage'),'en');
    assert.equal(await page.textContent('#store h1'),'Shop');
    await page.selectOption('#eduProfileLanguage','ru');
    await click('#eduProfileSkillsEntry');
    await check('progress');
    await click('#progress .back');
    await check('profile');
    await gotoTab('friends');
    await check('friends');
    assert.doesNotMatch(await page.innerText('#friendList'),/ID · ID/);
    await click('[aria-controls=rankPanel]');
    assert.ok(await page.isVisible('#eduWeeklyLeaderboard .weekly-row'));
    for(const width of [320,390,768]){
      await page.setViewportSize({width,height:720});
      for(const tab of ['home','profile','friends','store']){await gotoTab(tab);await check(tab)}
      for(const name of ['languages','dailyTasks','cinema','premium','learn','progress']){
        await page.evaluate(name=>showPage(name),name);
        await check(name);
      }
      await page.evaluate(()=>openLanguage('en'));
      await check('languageLevel');
      await click('#startPlacementButton');
      await check('placement');
      await page.evaluate(()=>openLanguageLevel('en','A1'));
      await check('languageLevel');
      await page.evaluate(()=>EDU.onOpenStage({level:'EN_A1',unitIndex:0,stageId:'learn'}));
      await check('languageLesson');
      await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));
      assert.ok(await page.evaluate(()=>document.querySelector('.page.active').getBoundingClientRect().bottom<=document.querySelector('.nav').getBoundingClientRect().top));
    }
    assert.deepEqual(errors,[]);
    console.log('Academy navigation, mobile bounds, profile controls, filters, wallet confirmation and equipment OK');
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exit(1)});
