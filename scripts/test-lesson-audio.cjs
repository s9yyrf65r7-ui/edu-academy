// Mobile browser integration, including real MP3 decoding. No external traffic.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    const page=await browser.newPage({isMobile:true,hasTouch:true,locale:'ru-RU',viewport:{width:320,height:640}});
    page.setDefaultTimeout(10000);
    const errors=[], clips=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',route=>{
      const u=new URL(route.request().url());
      if(u.origin!=='https://edu.test') return route.abort();
      const f=path.join(root,u.pathname);
      if(!f.startsWith(root+path.sep)||!fs.existsSync(f)) return route.abort();
      if(u.pathname.endsWith('.mp3')){
        clips.push(u.pathname);
        return route.fulfill({path:f,contentType:'audio/mpeg'});
      }
      return route.fulfill({path:f});
    });
    await page.addInitScript(()=>{
      window.Telegram={WebApp:{ready(){},expand(){},initData:'',initDataUnsafe:{user:{id:17}}}};
      window.listens=[];
      const Original=window.Audio;
      window.Audio=class extends Original {
        constructor(){
          super();
          this.addEventListener('playing',()=>window.listens.push({
            path:this.currentSrc,rate:this.playbackRate,pitch:this.preservesPitch,duration:this.duration
          }));
        }
      };
    });
    await page.goto('https://edu.test/index.html',{waitUntil:'load'});
    assert.equal(clips.length,0,'No recordings should be requested during startup');
    const render=async(lang,locale)=>{
      return page.evaluate(({lang,locale})=>{
        const text=EDU.phrases.scene(8,lang).text;
        const exercise={id:'demo',type:'listening',prompt:'Как переводится фраза?',audioText:text,
          options:['Как тебя зовут?','Как дела?','Который час?'],answer:'Как тебя зовут?'};
        const lesson={id:'demo',title:'Приветствие',exercises:[exercise]};
        const session=EDU.lessonEngine.createSession(lesson);
        showPage('languageLesson',true);
        EDU.courseUI.renderExercise(exercise,session,document.getElementById('languageLessonContent'),{language:locale});
        return EDU.lessonAudio.pathFor(text,locale);
      },{lang,locale});
    };
    let n=0;
    for(const [lang,locale] of Object.entries({en:'en-US',de:'de-DE',fr:'fr-FR',es:'es-ES',zh:'zh-CN'})){
      const asset=await render(lang,locale);
      const area=page.locator('#languageLesson .lesson-listen');
      assert.ok(await area.evaluate(r=>r.scrollWidth<=r.clientWidth && r.getBoundingClientRect().right<=innerWidth));
      for(const slow of [false,true]){
        await area.locator(slow?'[data-play-slow]':'[data-play-audio]').tap();
        await page.waitForFunction(count=>listens.length===count,++n);
        const info=await page.evaluate(()=>listens.at(-1));
        assert.ok(info.path.endsWith(asset));
        assert.equal(info.rate,slow ? 0.8 : 1);
        assert.equal(info.pitch,true);
        assert.ok(info.duration>0.3&&info.duration<6);
      }
      if(lang==='en' && process.env.EDU_SCREEN_DIR)
        await page.screenshot({path:path.join(process.env.EDU_SCREEN_DIR,'listen.png')});
    }
    await page.evaluate(()=>showPage('home'));
    assert.deepEqual(errors,[]);
    console.log('Mobile lesson voice OK: five MP3 locales, 1× and 0.8×, narrow layout, no initial audio downloads.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
