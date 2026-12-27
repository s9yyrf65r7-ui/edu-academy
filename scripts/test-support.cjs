// Offline support workflow. No real Telegram or database calls.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const page=await browser.newPage({isMobile:true,hasTouch:true,locale:'ru-RU',viewport:{width:390,height:770}});
    page.setDefaultTimeout(5000);
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.route('**/*',route=>{
      const url=new URL(route.request().url()),file=path.join(root,url.pathname);
      if(url.origin==='http://edu.test'&&/^\/[\w.-]+$/.test(url.pathname)&&fs.existsSync(file))return route.fulfill({path:file});
      return route.abort();
    });
    await page.addInitScript(()=>{window.Telegram={WebApp:{ready(){},expand(){},initData:''}}});
    await page.goto('http://edu.test/index.html',{waitUntil:'load'});
    const click=sel=>page.locator(sel).first().click();
    const ready=()=>page.waitForFunction(()=>document.querySelector('#dashSupport').getAttribute('aria-busy')==='false');
    const snap=async name=>{
      await ready();
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&
        [...document.querySelectorAll('#dashTabs button')].every(b=>b.scrollWidth<=b.clientWidth&&b.clientHeight<54)),'layout '+name);
      if(process.env.EDU_SCREEN_DIR)await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,'support-'+name+'.png')});
    };
    await page.evaluate(()=>{
      showPage('profile');showPage('eduAdminPanel');
    });
    assert.ok(!await page.isVisible('#eduAdminPanel'));
    await page.evaluate(()=>{
      tg.initData='LOCAL_TEST';publicStudentRole='owner';updateProfile();
      window.calls=[];window.problem='';
      const date='2026-12-27T11:35:00Z';
      const rows=[
        ['a143b89e','Алина','new','Оплатила 350 звёзд, но Premium пока не появился. Можете проверить?'],
        ['6831ecac','Марк','working','Как отключить автопродление?'],
        ['32a1131a','Дарья','closed','Всё получилось, спасибо!'],
        ['3698a000','Илья','closed','Спасибо за ответ!'],
        ['55a98d71','<b>Student</b>','closed','<img src=x onerror=alert(1)>']
      ].map(([id,display_name,stage,preview],i)=>({id:id+'-53bf-4f6b-baca-f69a144b2d53',display_name,public_id:i+53,stage,preview,updated_at:date,
        messages:[{id:2,sender_role:'user',message:preview,created_at:date}],has_older:i===1,
        subscription:{plan:'month_v3',active:true,auto_renew:true,expires_at:'2027-01-26'},
        payments:[{plan:'month_v3',paid_at:date,amount:350,currency:'XTR'},{plan:'week_v3',paid_at:'2026-12-17',amount:100,currency:'XTR'}]}));
      supabaseClient={functions:{invoke:async(name,{body})=>{
        if(name!=='telegram-payment')return {data:{success:true,users:[],totals:{online:1},days:[]}};
        if(body.action!=='support_inbox'||body.initData!=='LOCAL_TEST')throw Error('wrong endpoint');
        const {op,ticket,filter}=body;
        calls.push(op);
        if(problem==='late')await new Promise(r=>window.finish=r);
        if(problem==='forbidden')return {error:{context:{status:403}}};
        if(op==='list'){
          const counts={all:rows.length};
          for(const key of ['new','working','closed'])counts[key]=rows.filter(r=>r.stage===key).length;
          return {data:{success:true,counts,tickets:structuredClone(rows.filter(r=>filter==='all'||filter===r.stage))}};
        }
        const row=rows.find(r=>r.id===ticket);
        if(op==='detail'){
          const data=structuredClone(row);
          if(body.before){data.messages=[{id:1,sender_role:'user',message:'Раннее сообщение',created_at:date}];data.has_older=false;}
          return {data:{success:true,ticket:data}};
        }
        if(problem)return {data:{success:false,code:problem}};
        if(body.version!==row.updated_at)return {data:{success:false,code:'changed'}};
        if(op==='reply')row.messages.push({id:3,sender_role:'admin',message:body.message,created_at:date});
        row.stage=op==='close'?'closed':'working';
        row.updated_at=new Date().toISOString();
        return {data:{success:true}};
      }}};
      showPage('eduAdminPanel');
    });
    await click('[aria-controls=dashSupport]');
    await snap('list');
    assert.equal(await page.locator('.support-row').count(),5);
    assert.equal(await page.locator('.support-row strong b,.support-row img').count(),0);
    await click('[data-queue=new]');
    assert.equal(await page.locator('.support-row').count(),1);
    await click('.support-row');await snap('new');
    await click('[data-support=take]');
    assert.ok(await page.isVisible('#supportDetails [data-stage=working]'));
    assert.equal(await page.evaluate(()=>calls.filter(c=>c==='reply').length),0);
    await click('#supportBilling summary');
    assert.match(await page.innerText('#supportBilling'),/350 ★/);
    await snap('payments');
    await click('#supportBilling summary');
    await page.fill('#supportText','Здравствуйте! Вижу оплату. Закройте приложение и откройте его снова.');
    await page.evaluate(()=>window.problem='delivery_failed');
    await click('#supportSend');await ready();
    assert.match(await page.innerText('#supportStatus'),/Черновик/);
    assert.ok((await page.inputValue('#supportText')).length>10);
    assert.ok(await page.isDisabled('#supportSend'));
    await click('#supportRetry');await ready();
    await page.evaluate(()=>{window.problem='';supportSend.click();supportSend.click();});
    await ready();
    assert.equal(await page.evaluate(()=>calls.filter(c=>c==='reply').length),2);
    assert.equal(await page.locator('.support-message.outgoing').count(),1);
    assert.equal(await page.inputValue('#supportText'),'');
    await snap('reply');
    await click('#supportClose');await click('#supportKeep');
    assert.equal(await page.evaluate(()=>calls.includes('close')),false);
    await click('#supportClose');await click('#supportResolve');await ready();
    assert.ok(await page.isHidden('#supportReply'));
    assert.match(await page.innerText('#supportStatus'),/закрыта/);
    await click('[data-support=back]');
    await click('[data-queue=closed]');await ready();
    assert.equal(await page.locator('.support-row').count(),4);
    await click('[data-queue=working]');await click('.support-row');await click('[data-support=older]');
    assert.match(await page.innerText('#supportMessages'),/Раннее сообщение/);
    await page.setViewportSize({width:320,height:620});
    await page.evaluate(()=>{document.documentElement.dataset.theme='light';});
    await snap('small');
    await click('[data-support=back]');await click('[data-queue=all]');await snap('light');
    await click('[data-ticket^="55a9"]');
    assert.equal(await page.locator('#supportThread img').count(),0);
    assert.ok(await page.isHidden('#supportReply'));
    await page.evaluate(()=>{window.problem='late';EDU.support.refresh();});
    await page.evaluate(()=>{publicStudentRole='student';updateProfile();window.finish()});
    assert.equal(await page.textContent('#supportDetails'),'');
    assert.equal(await page.textContent('#supportList'),'');
    assert.equal(await page.inputValue('#supportText'),'');
    await page.evaluate(()=>{setEduInterfaceLanguage('en');publicStudentRole='admin';updateProfile();window.problem='';showPage('eduAdminPanel');});
    await click('[aria-controls=dashSupport]');await snap('english');
    assert.match(await page.innerText('#supportList'),/In progress/);
    await page.evaluate(()=>{window.problem='forbidden';EDU.support.refresh();});
    await ready();
    assert.equal(await page.textContent('#supportList'),'');
    assert.deepEqual(errors,[]);
    console.log('Support dashboard OK: filters, payment history, replies, pagination, closure, role loss and mobile layout.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
