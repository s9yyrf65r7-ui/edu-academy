// Playwright, synthetic Telegram and Supabase only. All network traffic is intercepted.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const page=await browser.newPage({isMobile:true,hasTouch:true,locale:'ru-RU',viewport:{width:390,height:740}});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.setDefaultTimeout(5000);
  await page.route('**/*',route=>{
   const url=new URL(route.request().url()),file=path.join(root,url.pathname);
   if(url.origin==='http://edu.test'&&/^\/[\w.-]+$/.test(url.pathname)&&fs.existsSync(file))return route.fulfill({path:file});
   return route.abort();
  });
  await page.addInitScript(()=>{
   window.invoices=[];window.cancelRequests=0;
   window.Telegram={WebApp:{ready(){},expand(){},initData:'SYNTHETIC',initDataUnsafe:{user:{id:123}},
    openInvoice(link,callback){window.confirmPayment=callback;}
   }};
  });
  const click=selector=>page.locator(selector).click();
  const text=selector=>page.locator(selector).innerText();
  const snap=async name=>{
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout too wide');
   if(process.env.EDU_SCREEN_DIR)await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,'premium-'+name+'.png')});
  };
  const load=async state=>{
   await page.goto('http://edu.test/index.html',{waitUntil:'load'});
   await page.evaluate(state=>{
    window.userState=state;
    supabaseClient={functions:{invoke:async(name,{body})=>{
     if(name==='smart-handler'){
      if(body.invoice_ref)window.pollCount=(window.pollCount||0)+1;
      return {data:{success:true,...userState,paid_plan:body.invoice_ref==='test-invoice'?window.receipt:null}};
     }
     if(name==='telegram-payment'){
      invoices.push(body.plan);
      return {data:{success:true,invoice_link:'test',invoice_ref:'test-invoice'}};
     }
     if(name==='telegram-cancel'){
      cancelRequests++;
      if(window.rejectCancellation)return {data:{success:false,error:'Сбой Telegram'}};
      userState.auto_renew=false;
      return {data:{success:true,expires_at:userState.subscription_until}};
     }
     return {data:{success:false}};
    }}};
    showPage('premium');
   },state);
   await page.waitForFunction(()=>premiumAccount!==null);
  };
  const date='2031-02-02T00:00:00Z',monthly={active:true,plan:'month_v3',monthly:true,auto_renew:true,
   expires_at:date,subscription_until:date,renewal_at:date,renewal_amount:350,trial_used:true};
  const owner={active:true,owner:true,plan:'owner',auto_renew:false,trial_used:true};
  await load(owner);
  assert.ok(await page.isHidden('#cancelPremiumButton'));
  assert.match(await text('#subscriptionDetails'),/Автопродления нет/);
  await snap('owner');
  await click('#premiumCheckout'); // Playwright dismisses the owner's confirmation.
  assert.deepEqual(await page.evaluate(()=>invoices),[]);
  await load({active:false,trial_used:true});
  assert.ok(await page.isHidden('#subscriptionManagement'));
  await snap('free');
  assert.match(await text('#plan-year_v2'),/9,6 ★ в день/);
  assert.match(await text('.save-year'),/На 700 ★ дешевле/);
  await click('#plan-year_v2');
  assert.match(await text('#premiumTerms'),/Без автопродления/);
  await click('#premiumCheckout');
  assert.deepEqual(await page.evaluate(()=>invoices),['year_v2']);
  await page.evaluate(()=>{confirmPayment('cancelled');invoices.length=0;});
  await page.waitForSelector('#premiumCheckout:enabled');
  for(const [id,price] of [['year_v2',3500],['week_v3',100],['month_v3',350]]){
   await click('#plan-'+id);
   assert.ok(await page.isChecked('#plan-'+id+' input'));
   assert.equal(await page.locator('.premium-offer.selected').count(),1);
   assert.equal(Number((await text('#premiumCheckout')).replace(/\D/g,'')),price);
   assert.deepEqual(await page.evaluate(()=>invoices),[]);
  }
  assert.match(await text('#premiumTerms'),/Отменить подписку/);
  await snap('month');
  await page.evaluate(()=>document.documentElement.dataset.theme='light');
  await snap('light');
  assert.ok(await page.evaluate(()=>premiumCheckout.getBoundingClientRect().bottom<=document.querySelector('.nav').getBoundingClientRect().top));
  await page.evaluate(()=>{premiumCheckout.click();premiumCheckout.click();});
  assert.deepEqual(await page.evaluate(()=>invoices),['month_v3']);
  await page.evaluate(()=>confirmPayment('cancelled'));
  assert.match(await text('#premiumMessage'),/отменена/);
  await click('#premiumCheckout');
  await page.evaluate(()=>confirmPayment('failed'));
  assert.ok(await page.isEnabled('#premiumCheckout'));
  await load({active:true,trial_used:true,plan:'trial',expires_at:date});
  await click('#plan-month_v3');
  await click('#premiumCheckout');
  await page.evaluate(()=>confirmPayment('paid'));
  await page.waitForFunction(()=>window.pollCount===1);
  assert.ok(await page.isDisabled('#premiumCheckout'));
  assert.doesNotMatch(await text('#premiumMessage'),/подтверждена/);
  await page.evaluate(monthly=>{window.userState=monthly;window.receipt='month_v3';},monthly);
  await page.waitForSelector('#cancelPremiumButton:visible');
  assert.match(await text('#premiumMessage'),/подтверждена/);
  assert.ok(await page.isDisabled('#premiumCheckout'));
  await load(monthly);
  await snap('subscribed');
  assert.match(await text('#subscriptionDetails'),/350/);
  await click('#cancelPremiumButton'); // dismiss
  assert.equal(await page.evaluate(()=>cancelRequests),0);
  await page.evaluate(()=>window.rejectCancellation=true);
  page.once('dialog',d=>d.accept());
  await click('#cancelPremiumButton');
  assert.match(await text('#cancelPremiumMessage'),/Сбой Telegram/);
  assert.ok(await page.isEnabled('#cancelPremiumButton'));
  await page.evaluate(()=>{
   window.rejectCancellation=false;
   tg.isVersionAtLeast=()=>true;
   tg.showConfirm=(prompt,callback)=>{window.nativeConfirmation=prompt;callback(true);};
  });
  await click('#cancelPremiumButton');
  assert.match(await page.evaluate(()=>nativeConfirmation),/Отключить автопродление/);
  assert.ok(await page.isHidden('#cancelPremiumButton'));
  assert.match(await text('#subscriptionTitle'),/отключено/);
  assert.equal(await page.evaluate(()=>cancelRequests),2);
  assert.equal(await page.evaluate(()=>checkPremiumStatus()),true);
  assert.ok(await page.isHidden('#cancelPremiumButton'));
  await snap('cancelled');
  await load({...monthly,auto_renew:false});
  assert.ok(await page.isHidden('#cancelPremiumButton'));
  await load({...monthly,...owner,auto_renew:true});
  assert.ok(await page.isVisible('#cancelPremiumButton'));
  await page.setViewportSize({width:320,height:568});
  await page.evaluate(()=>{setEduInterfaceLanguage('en');showPage('profile');});
  await click('#profilePremium');
  assert.match(await text('#cancelPremiumButton'),/Cancel subscription/);
  await snap('small');
  await click('#premium .back');
  assert.ok(await page.isVisible('#profile.active'));
  assert.deepEqual(errors,[]);
  console.log('Premium OK: all prices, mobile layout, checkout, receipt, owner access, cancellation and reload.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
