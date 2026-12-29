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
    const page=await browser.newPage({isMobile:true,hasTouch:true,deviceScaleFactor:Number(process.env.DPR||1),locale:'ru-RU'});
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
    await page.addInitScript(()=>{window.Telegram={WebApp:{ready(){},expand(){},initData:''}}});
    const width=Number(process.env.W||390);
    await page.setViewportSize({width,height:width===320?568:844});
    await page.goto('http://edu.test/index.html',{waitUntil:'load'});
    const click=sel=>page.locator(sel).first().click();
    const snap=async name=>{
      if(process.env.EDU_SCREEN_DIR)await page.waitForTimeout(300);
      if(process.env.EDU_SCREEN_DIR)await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,'dashboard-'+width+'-'+name+'.png')});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'screen overflow '+name);
    };
    await page.evaluate(()=>{
      showPage('profile');
      showPage('eduAdminPanel');
    });
    assert.ok(!await page.isVisible('#dashEntry'));
    assert.ok(!await page.isVisible('#eduAdminPanel'));
    await page.evaluate(()=>{
      tg.initData='LOCAL_TEST';
      publicStudentRole='owner';publicStudentId=3;updateProfile();
      window.calls=[];window.issue='';
      const days=Array.from({length:90},(_,i)=>({
        date:new Date(Date.UTC(2026,11,25-i)).toISOString().slice(0,10),
        visits:[168,134,148,102,112,74,60][i%7],visitors:56-i%20,registrations:13-i%7,
        payments:i%3===0?2:1,buyers:i%3===0?2:1,stars:i%3===0?498:99
      }));
      const names=['Мария Волкова','Михаил','Арина','Олег Миронов','Лиза','Саша','Кирилл','Валерия'];
      const users=Array.from({length:120},(_,i)=>({
        public_id:41+i,display_name:names[i%8],role:'student',username:'demo_'+i,is_online:i<3,
        xp:3210-i*19,lessons_completed:i%5?7:0,total_seconds:4600-i,week_seconds:900,month_seconds:3400,
        study_minutes:31,current_streak:2,longest_streak:8,rating:i+1,visits:32,
        created_at:'2026-10-12T10:00:00Z',last_seen_at:new Date(Date.UTC(2026,11,25,11,20-i)).toISOString()
      }));
      users[11].display_name='<b>Student</b>';
      supabaseClient={functions:{invoke:async(name,{body})=>{
        if(['finance','save_costs'].includes(body.action))return {data:{success:true,stars:4788,month:body.period,costs:body.inputs||null}};
        if(body.action==='invite_link')return {data:{success:true,url:'https://t.me/ExampleBot?start=ref_45'}};
        if(name==='edu-broadcast')throw Error('Unexpected broadcast');
        if(!body.action?.startsWith('admin_'))return {error:{}};
        calls.push(body.action);
        if(issue==='error'||issue===body.action)return {error:{}};
        if(issue==='late')await new Promise(r=>pending.push(r));
        const data={admin_users:{users,totals:{users:120,total_seconds:412124,total_visits:3502,online:3}},
          admin_daily_stats:{days:issue==='empty'?[]:days,timezone:'Europe/Moscow',totals:{active_subscriptions:17},launch:{
            today:{date:'2026-12-29',new:49,stage:33,topic:15,tagged:40,buyers:5,stars:1000,bot:70,opened:42},
            paused:[{language:'zh',level:'HSK 1',unit:1,stage:'learn',title:'Приветствие и знакомство',students:7}],
            health:{used:302,cap:2000,copy:'2026-12-28T23:15:00Z',copy_ok:true,bursts:issue==='warning'?1:0,refused:0}
          },insights:{
            first_week:[100,80,54,23,10],conversion:{joined:120,paid:8},
            retention:[{n:1,eligible:100,retained:30},{n:7,eligible:76,retained:11},{n:30,eligible:0,retained:0}],
            limits:{hearts:{seen:12,eligible:10,returned:5,paid:1}},latency:{text:{samples:6,first_ms:1300,full_ms:4200}}
          }},
          admin_campaign_stats:{campaigns:[{campaign_code:'winter_english',visitors:42,launches:102,learners:23,buyers:5,stars:1995}]}
        }[body.action];
        return {data:{success:true,...data}};
      }}};
    });
    await snap('entry');
    await click('#dashEntry');
    const ready=()=>page.waitForFunction(()=>!document.getElementById('dashRefresh').disabled);
    await ready();
    await snap('overview');
    assert.match(await page.innerText('#dashLaunch'),/10,2%/);
    await click('#dashLaunch summary');
    await snap('today');
    await page.evaluate(()=>window.issue='warning');
    await click('#dashRefresh');await ready();
    assert.match(await page.innerText('#dashWarnings'),/Частые запросы/);
    await page.evaluate(()=>window.issue='');
    await click('#dashRefresh');await ready();
    assert.equal(await page.innerText('#dashWarnings'),'');
    assert.ok(await page.isVisible('#dashLaunch details[open]'));
    await click('#dashLaunch summary');
    assert.equal(await page.textContent('[data-metric=visits] strong'),'798');
    assert.equal(await page.locator('#dashDailyRows tbody tr').count(),7);
    assert.equal(await page.textContent('#dashOnline b'),'3');
    assert.match(await page.textContent('#dashDay'),/168/);
    await click('#dashPrev');
    assert.match(await page.textContent('#dashDay'),/134/);
    await click('[data-metric=stars]');
    assert.match(await page.textContent('#dashDay'),/99/);
    await click('[data-days="30"]');
    assert.equal(await page.locator('#dashDailyRows tbody tr').count(),30);
    await snap('stars');
    await click('[data-days="90"]');
    assert.equal(await page.locator('#dashDailyRows tbody tr').count(),90);
    await click('#dashOnline');
    assert.equal(await page.locator('[data-user]').count(),3);
    await click('[data-filter=all]');
    await click('[data-user="000042"] summary');
    await snap('student');
    await click('#dashShowMore');
    assert.equal(await page.locator('[data-user]').count(),40);
    await page.fill('#eduAdminSearch','<b>');
    assert.equal(await page.locator('[data-user]').count(),1);
    assert.equal(await page.locator('.dash-person strong b').count(),0);
    await page.fill('#eduAdminSearch','000042');
    assert.equal(await page.locator('[data-user]').count(),1);
    await page.evaluate(()=>EDU.tutor.lastVoiceTiming={pause:901,text:1510,total:2010});
    await click('[aria-controls=dashGrowth]');
    await snap('growth');
    const growth=await page.innerText('#dashGrowth');
    assert.match(growth,/не дошли 20/);
    assert.match(growth,/Срок ещё не прошёл/);
    assert.match(growth,/1,3 с/);
    assert.match(growth,/Начало воспроизведения/);
    assert.match(growth,/2,01 с/);
    assert.match(growth,/50%/);
    assert.match(growth,/Приветствие и знакомство/);
    assert.doesNotMatch(growth,/NaN|undefined|Infinity/);
    await click('[aria-controls=dashMore]');
    await ready();
    assert.match(await page.innerText('#eduCampaignRows'),/winter_english/);
    await page.fill('#dashCode','winter_english');
    await click('#dashLink button');
    await page.waitForSelector('#dashLink [readonly]:visible');
    assert.equal(await page.inputValue('#dashLink [readonly]'),'https://t.me/ExampleBot?start=winter_english');
    assert.ok(!await page.isVisible('#eduBroadcastMessage'));
    assert.match(await page.innerText('#eduCampaignRows'),/11.9%/);
    for(const [key,value] of Object.entries({per_star:'1',ai:'900',ads:'1500',other:'188'}))await page.fill('#finance [name='+key+']',value);
    await click('#finance button');
    await page.waitForFunction(()=>document.querySelector('#finance [role=status]').textContent.includes('сохранены'));
    assert.match((await page.innerText('.cash-summary')).replace(/\s/g,''),/2200/);
    await snap('more');
    await click('[aria-controls=dashOverview]');
    await page.evaluate(()=>{window.issue='admin_users'});
    await click('#dashRefresh');await ready();
    assert.ok(await page.isVisible('#dashSeries'));
    assert.ok(!await page.isVisible('#dashOnline'));
    assert.match(await page.textContent('#dashAcademy'),/недоступен/);
    await page.evaluate(()=>{window.issue='error'});
    await click('#dashRefresh');await ready();
    assert.ok(!await page.isVisible('#dashSeries'));
    assert.match(await page.innerText('#dashDailyStatus'),/Обновить/);
    await page.evaluate(()=>{window.issue='empty'});
    await click('#dashRefresh');await ready();
    assert.match(await page.innerText('#dashDailyStatus'),/данных/);
    await click('#eduAdminPanel .back');
    await page.evaluate(()=>{window.issue='';setEduInterfaceLanguage('en');publicStudentRole='admin';updateProfile();});
    await click('#dashEntry');await ready();
    await snap('english');
    assert.equal(await page.innerText('#eduAdminPanel h1'),'Analytics');
    const pending=await page.evaluate(()=>{
      window.pending=[];window.issue='late';
      document.getElementById('dashRefresh').click();
      publicStudentRole='student';updateProfile();
      window.pending.forEach(done=>done());
      return window.pending.length;
    });
    assert.equal(pending,2);
    assert.equal(await page.textContent('#dashOnline b'),'');
    assert.equal(await page.textContent('#dashAcademy'),'');
    for(const id of ['dashLaunch','dashLink','dashWarnings'])assert.equal(await page.textContent('#'+id),'');
    assert.ok(!await page.isVisible('#dashEntry'));
    assert.ok(!await page.isVisible('#eduAdminPanel'));
    assert.equal(await page.locator('[data-user]').count(),0);
    assert.deepEqual(errors,[]);
    console.log('Staff access, chart, periods, directory, campaigns and failure states OK',width);
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
