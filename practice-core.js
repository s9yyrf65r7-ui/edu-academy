// Shared by the browser and the Telegram-authenticated learning-sync endpoint.
// The server accepts practice metadata and graded answers through separate paths.
(function(){
  'use strict';
  const EDU=window.EDU;
  const day=86400000;
  function course(code){
    const match=/^(en|de|es|fr|zh):(A[0-2]|[BC][12]|HSK [1-6])(@v2)?$/.exec(code);
    if(!match || (match[1]==='en')!==!!match[3])return null;
    const [,language,level]=match;
    if(!EDU.authoredCurriculum.hasCourse(language,level))return null;
    const key=language.toUpperCase()+'_'+level.replace(' ','');
    return {code,key,units:EDU.authoredCurriculum.getCourse(language,level)};
  }
  // Alternate two disjoint sets. Each starts with production, before any choice
  // can give away a phrase. No dependence on audio support or a paid AI review.
  function questions(unit,round){
    const bank=unit.exercises;
    const written=bank.filter(q=>['fill','translate'].includes(q.type));
    const other=bank.filter(q=>['choice','word_order'].includes(q.type)&&q.skill!=='reading');
    const take=(pool,prefer,avoid)=>{
      const candidates=pool.filter(q=>!avoid.has(EDU.answers.normalize(q.answer)));
      const order=candidates.length?candidates:pool;
      const chosen=order.find(prefer)||order[0];
      if(!chosen)throw new Error('Insufficient practice items');
      pool.splice(pool.indexOf(chosen),1);
      avoid.add(EDU.answers.normalize(chosen.answer));
      return chosen;
    };
    const sets=[[],[]],used=[new Set(),new Set()];
    for(const i of [0,1])sets[i].push(take(written,q=>i===0?!!q.transfer:q.type==='translate',used[i]));
    for(const i of [1,0]){
      const pool=written.length?written:other;
      sets[i].push(take(pool,q=>q.type==='fill'||q.type==='word_order',used[i]));
    }
    for(const i of [0,1])sets[i].push(take(other,q=>q.type==='word_order',used[i]));
    return sets[round%2];
  }
  const due=last=>!last?0:last.at+(last.round===0?7:last.missed.length?1:30)*day;
  function grade(unit,history,round,responses,now){
    const last=history.at(-1);
    if(round!==(last?last.round+1:0)||due(last)>now)return null;
    const items=questions(unit,round);
    if(!Array.isArray(responses)||responses.length!==items.length)return null;
    const missed=[];
    for(const [i,q] of items.entries()){
      const response=responses[i];
      if(q.type==='word_order'){
        if(!Array.isArray(response)||response.length!==q.words.length||
           JSON.stringify(response.slice().sort())!==JSON.stringify(q.words.slice().sort()))return null;
      }else if(typeof response!=='string'||!response.trim()||response.length>1600||
        (q.type==='choice'&&!q.options.includes(response)))return null;
      if(!EDU.answers.matches(q,response))missed.push(q.id);
    }
    return {round,at:now,missed};
  }

  // Rebuild every accepted record from an explicit list of fields. Never upload
  // learner text, transcripts, AI replies, lesson drafts, or an arbitrary blob.
  function merge(c,left,right,now=Date.now()){
    const out={situations:{},memory:{},recall:{},week:{},fixes:{},blocks:{}};
    const ids=new Set(c.units.flatMap(u=>u.exercises.map(q=>q.id)));
    const time=t=>Number.isSafeInteger(t)&&t>0&&t<=now+300000;
    const count=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
    const recent=t=>time(t)&&t>now-8*day;
    for(const src of [left,right]){
      if(!src)continue;
      for(const unit of c.units){
        const row=src.situations?.[unit.id];
        if(!row)continue;
        const dest=out.situations[unit.id]||{};
        for(const part of ['first','second']){
          const mark=row[part];
          if(!time(mark?.at)||!count(mark.met,2)||dest[part]?.at<=mark.at)continue;
          if(part==='second'&&(!dest.first||mark.at-dest.first.at<7*day))continue;
          dest[part]={at:mark.at,met:mark.met,voice:!!mark.voice,ai:!!mark.ai};
        }
        if(dest.first)out.situations[unit.id]=dest;
      }
      const p=src.practice;
      if(time(p?.started)&&time(p.at)&&p.at>=p.started){
        const current=out.practice;
        const newer=!current||p.started>current.started||p.started===current.started&&!current.done&&
          (p.done||p.results?.length>current.results.length||p.results?.length===current.results.length&&p.at>current.at);
        if(newer && p.done)out.practice={started:p.started,at:p.at,done:true};
        else if(newer&&Array.isArray(p.ids)&&p.ids.length===5&&new Set(p.ids).size===5&&p.ids.every(id=>ids.has(id))
          &&Array.isArray(p.results)&&p.results.length<=5&&p.results.every(n=>[-1,0,1].includes(n))){
          out.practice={started:p.started,at:p.at,ids:p.ids,results:p.results};
        }
      }
      for(const [id,t] of Object.entries(src.fixes||{})){
        if(ids.has(id)&&time(t)&&t>(out.fixes[id]||0))out.fixes[id]=t;
      }
      for(const [id,card] of Object.entries(src.memory||{})){
        if(!ids.has(id)||!time(card?.updatedAt)||out.memory[id]?.updatedAt>=card.updatedAt)continue;
        const {updatedAt,interval,repetitions,due}=card;
        if(card.removed)out.memory[id]={updatedAt,removed:true};
        else if(count(repetitions,10000)&&count(interval,30)&&Number.isSafeInteger(due)&&due>=updatedAt&&due<=updatedAt+30*day)
          out.memory[id]={updatedAt,interval,repetitions,due};
      }
      for(const [date,log] of Object.entries(src.recall||{})){
        if(!/^\d{4}-\d{1,2}-\d{1,2}$/.test(date)||!recent(log?.at))continue;
        const entry=out.recall[date]||={at:log.at,items:{}};
        for(const [id,status] of Object.entries(log.items||{})){
          if(ids.has(id)&&[-1,0,1].includes(status)&&(!Object.hasOwn(entry.items,id)||log.at<entry.at))entry.items[id]=status;
        }
        entry.at=Math.min(entry.at,log.at);
      }
      for(const [date,row] of Object.entries(src.week||{})){
        if(!/^\d{4}-\d{1,2}-\d{1,2}$/.test(date))continue;
        for(const kind of ['drill','exam','talk']){
          const item=row?.[kind],at=item?.at;
          if(!recent(at)||out.week[date]?.[kind]?.at>=at)continue;
          const dest=out.week[date]||={};
          if(kind==='drill'&&item.total===5&&count(item.correct,5)&&count(item.assisted||0,item.correct))
            dest.drill={at,total:5,correct:item.correct,assisted:item.assisted||0};
          if(kind==='exam'&&count(item.score,100)&&count(item.block,9))dest.exam={at,score:item.score,block:item.block};
          if(kind==='talk'&&count(item.scene,24))dest.talk={at,scene:item.scene,voice:!!item.voice};
        }
      }
      for(const [i,b] of Object.entries(src.blocks||{})){
        if(!/^[0-9]$/.test(i)||!time(b?.at)||!count(b.last,100)||!count(b.best,100)||!count(b.attempts,100000))continue;
        const prev=out.blocks[i], latest=prev?.at>b.at?prev:b;
        out.blocks[i]={at:latest.at,last:latest.last,best:Math.max(prev?.best||0,b.best,b.last),attempts:Math.max(prev?.attempts||0,b.attempts)};
      }
    }
    return out;
  }
  EDU.practiceCore={course,questions,grade,due,merge};
})();
