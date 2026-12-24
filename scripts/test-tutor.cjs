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
    await click('#aiBack');
    assert.ok(await page.isVisible('.nav'));
    assert.deepEqual(errors,[]);
    console.log('Tutor layout, course context, retry, reply rendering, compact screen and navigation OK');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
