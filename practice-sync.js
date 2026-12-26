// Account-scoped practice state. The old general app snapshot has a small size
// limit and max-merges numbers, which is incorrect for deadlines and mistakes.
(function(){
  'use strict';
  const EDU=window.EDU, core=EDU.practiceCore, m=EDU.studyModel;
  const tg=()=>window.Telegram?.WebApp;
  const user=()=>tg()?.initData&&tg()?.initDataUnsafe?.user?.id?String(tg().initDataUnsafe.user.id):'local';
  const connected=()=>user()!=='local'&&typeof supabaseClient!=='undefined'&&!!supabaseClient?.functions?.invoke;
  const fields=c=>({
    situations:'study.situations:v1:'+user()+':'+c.code,practice:'study.practice:'+c.code,
    week:'study.week:'+c.key,recall:'study.recall:'+c.code,memory:'study.memory:'+c.code,
    fixes:'study.fixes:'+c.code,blocks:'edu_blocks_v1_'+c.key
  });
  const checked=c=>'study.checks:v1:'+user()+':'+c.code;
  function scoped(key){
    if(user()==='local'||!/^study\.(practice|week|recall|fixes|memory|exam|certificate|words):|^edu_blocks_v1_|^edu_lesson_checkpoint_v2:/.test(key))return key;
    const dest='study.user:'+user()+':'+key;
    // Keep an existing local installation on its original account only.
    if(!localStorage.getItem('study.owner'))localStorage.setItem('study.owner',user());
    if(localStorage.getItem('study.owner')===user()&&localStorage.getItem(dest)===null&&localStorage.getItem(key)!==null){
      localStorage.setItem(dest,localStorage.getItem(key));
      localStorage.removeItem(key);
    }
    return dest;
  }
  function raw(c){
    const snapshot={};
    for(const [name,key] of Object.entries(fields(c)))snapshot[name]=m.read(key);
    // Migrate old checkpoints and summaries with no timestamp once.
    if(snapshot.practice.ids&&!snapshot.practice.started)Object.assign(snapshot.practice,{started:1,at:1});
    for(const [date,row] of Object.entries(snapshot.week)){
      const [y,mo,d]=date.split('-').map(Number);
      for(const field of ['drill','exam','talk']){
        const event=row?.[field];
        if(!event||typeof event!=='object')continue;
        event.at||=new Date(y,mo-1,d).getTime();
        if(field==='talk'&&event.scene==null)event.scene=sceneTitles(c).indexOf(event.title);
      }
    }
    return snapshot;
  }
  function sceneTitles(c){
    const [lang,level]=c.code.replace('@v2','').split(':');
    return (EDU.cases?.[lang]||[]).filter(s=>s.level===level).map(s=>s.title).concat(['Знакомство','В кафе','В отеле']);
  }
  function apply(c,data,clock){
    if(data.courseKey!==c.code || !data.checks || !data.progress)throw new Error('Invalid practice state');
    const before=raw(c), merged=core.merge(c,data.progress,before,clock);
    for(const [name,key] of Object.entries(fields(c))){
      const value=merged[name];
      if(!value)continue;
      if(name==='week')for(const row of Object.values(value)){
        if(row.talk)row.talk.title=sceneTitles(c)[row.talk.scene]||'Разговор по ролям';
      }
      if(JSON.stringify(before[name])!==JSON.stringify(value))localStorage.setItem(scoped(key),JSON.stringify(value));
    }
    localStorage.setItem(checked(c),JSON.stringify(data.checks));
  }
  // Split by exercise/day, not by course size, for the Edge Function request limit.
  function chunks(progress){
    const result=[];
    let part={},size=0;
    for(const [name,items] of Object.entries(progress)){
      const entries=name==='practice'?[['',items]]:Object.entries(items);
      for(const [key,value] of entries){
        const bytes=new TextEncoder().encode(JSON.stringify({[key]:value})).length+32;
        if(size && size+bytes>56000){result.push(part);part={};size=0;}
        if(name==='practice')part.practice=value;
        else (part[name]||={})[key]=value;
        size+=bytes;
      }
    }
    if(size||!result.length)result.push(part);
    return result;
  }
  const states=new Map();
  function state(c){
    const k=checked(c);
    if(!states.has(k))states.set(k,{version:0,timer:null,status:'idle',offset:0});
    return states.get(k);
  }
  const now=c=>Date.now()+state(c).offset;
  let active;
  function label(c){
    if(!connected())return 'Практика на этом устройстве';
    const {status,stamp}=state(c);
    if(status==='error')return 'Нет синхронизации · повторить';
    if(status==='expired')return 'Открой Telegram заново';
    if(status==='ready')return 'Синхронизировано · '+new Date(stamp).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
    return 'Синхронизация практики…';
  }
  function announce(c){
    if(active?.code!==c.code)return;
    for(const el of document.querySelectorAll('[data-practice-sync]'))el.textContent=label(c);
  }
  async function send(c,payload){
    const uid=user(),s=state(c);
    const {data,error}=await supabaseClient.functions.invoke('learning-sync',{body:{
      initData:tg().initData,timezone:Intl.DateTimeFormat().resolvedOptions().timeZone,courseKey:c.code,...payload
    }});
    if(user()!==uid)throw new Error('Сменился аккаунт Telegram.');
    if(error || !data?.success){
      const status=error?.context?.status;
      const message=status===401?'Перезапусти приложение в Telegram.':status===403?'Сначала сохрани проверку темы в курсе.':'Сервер не ответил. Повтори отправку.';
      throw Object.assign(new Error(message),{status});
    }
    if(Number.isFinite(data.now))s.offset=data.now-Date.now();
    return data;
  }
  function schedule(c,delay=600){
    const s=state(c);
    clearTimeout(s.timer);
    s.timer=setTimeout(()=>sync(c),delay);
  }
  async function sync(c,submission){
    if(!connected())return;
    const s=state(c);
    if(s.running){
      if(!submission)return s.running;
      await s.running;
      return sync(c,submission);
    }
    clearTimeout(s.timer);
    const version=s.version;
    s.status='saving';announce(c);
    s.running=(async()=>{
      try{
        let data;
        const parts=chunks(core.merge(c,null,raw(c),now(c)));
        for(const [i,progress] of parts.entries()){
          const final=submission && i===parts.length-1;
          data=await send(c,{action:final?'knowledge_submit':'practice_sync',progress,...(final?submission:{})});
        }
        apply(c,data,now(c));
        s.stamp=Date.now();
        s.status='ready';s.retries=0;
        if(active?.code===c.code&&document.getElementById('home')?.classList.contains('active'))EDU.study?.home();
        return data;
      }catch(error){
        s.status=error.status===401?'expired':'error';
        if(s.status==='error' && !submission && (s.retries||0)<2){
          s.retries=(s.retries||0)+1;schedule(c,5000*s.retries);
        }
        if(submission)throw error;
      }finally{
        s.running=null;
        if(version!==s.version){s.status='saving';schedule(c);}
        announce(c);
      }
    })();
    return s.running;
  }
  function watch(c){
    active=c;
    if(connected()&&state(c).status==='idle')sync(c);
  }
  function changed(key){
    if(!connected())return;
    let c=active;
    if(!c||!Object.values(fields(c)).includes(key)){
      const suffix=key.split(':').slice(-2).join(':');
      const code=key.startsWith('study.week:')||key.startsWith('edu_blocks_v1_')?
        key.replace(/^study\.week:|^edu_blocks_v1_/,''):null;
      if(code){
        const unit=EDU.getAuthoredCourse(code);
        if(!unit)return;
        c=core.course(EDU.masteryCourseKey(unit.language+':'+unit.level));
      }else c=core.course(suffix);
    }
    if(!c||!Object.values(fields(c)).includes(key))return;
    const s=state(c);
    s.version++;s.status='saving';
    schedule(c);announce(c);
  }
  const history=c=>m.read(checked(c));
  async function submit(c,index,round,answers){
    const unit=c.units[index];
    if(user()!=='local'){
      if(!connected())throw new Error('Для проверки нужна связь с сервером. Повтори отправку.');
      const data=await sync(c,{unitIndex:index,round,answers});
      const mark=data?.checks?.[unit.id]?.at(-1);
      if(!mark||mark.round!==round)throw new Error('Обнови план и открой проверку заново.');
      return {mark,confirmed:true,duplicate:!data.accepted};
    }
    const records=history(c),list=records[unit.id]||[];
    const mark=core.grade(unit,list,round,answers,Date.now());
    if(!mark)throw new Error('Обнови план и открой проверку заново.');
    records[unit.id]=[...list.slice(-7),mark];
    if(!m.save(checked(c),records))throw new Error('Не удалось сохранить результат на устройстве.');
    return {mark,confirmed:false};
  }
  if(typeof document!=='undefined'){
    window.addEventListener('online',()=>{if(active)sync(active);});
    document.addEventListener('visibilitychange',()=>{
      if(active && (!document.hidden||state(active).status==='saving'))sync(active);
    });
  }
  EDU.practiceSync={scoped,watch,changed,sync,now,history,submit,label,connected,chunks};
})();
