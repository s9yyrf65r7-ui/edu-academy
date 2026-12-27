// Live speech uses mono, signed 16-bit little-endian PCM. Keep just the last
// completed clip as WAV so the regular replay button works without another call.
(function(){
  'use strict';
  const rate=24000;
  function wave(chunks,size){
    const header=new DataView(new ArrayBuffer(44));
    const tag=(i,value)=>{for(const c of value)header.setUint8(i++,c.charCodeAt(0));};
    tag(0,'RIFF');header.setUint32(4,size+36,true);tag(8,'WAVEfmt ');
    header.setUint32(16,16,true);header.setUint16(20,1,true);header.setUint16(22,1,true);
    header.setUint32(24,rate,true);header.setUint32(28,rate*2,true);
    header.setUint16(32,2,true);header.setUint16(34,16,true);
    tag(36,'data');header.setUint32(40,size,true);
    return new Blob([header.buffer,...chunks],{type:'audio/wav'});
  }
  function player(context,body,save){
    const reader=body.getReader(),nodes=new Set(),chunks=[];
    let remaining=new Uint8Array(0),size=0,next=0,stopped=false,complete=false;
    function finish(){
      if(!stopped&&complete&&!nodes.size){
        stopped=true;
        output.onended();
      }
    }
    function schedule(bytes){
      const count=bytes.length/2,buffer=context.createBuffer(1,count,rate);
      const samples=buffer.getChannelData(0),input=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
      for(let i=0;i<count;i++)samples[i]=input.getInt16(i*2,true)/32768;
      const source=context.createBufferSource();
      source.buffer=buffer;
      source.connect(context.destination);
      source.onended=()=>{nodes.delete(source);source.disconnect();finish();};
      nodes.add(source);
      const first=next===0;
      if(next<=context.currentTime)next=context.currentTime+0.04;
      source.start(next);
      if(first)output.onplay(Math.max(0,next-context.currentTime)*1000);
      next+=buffer.duration;
    }
    const output={
      pause(){
        stopped=true;
        reader.cancel().catch(()=>{});
        for(const node of nodes){node.onended=null;node.stop();node.disconnect();}
        nodes.clear();
      },
      async play(){
        while(!stopped){
          const {value,done}=await reader.read();
          if(stopped)return;
          if(done)break;
          size+=value.length;
          if(size>8*1024*1024)throw Error('Speech too large');
          chunks.push(value);
          // A network read can split a sample. Collect at least 80 ms for each buffer.
          const bytes=new Uint8Array(remaining.length+value.length);
          bytes.set(remaining);bytes.set(value,remaining.length);
          const length=bytes.length>=rate*0.16?bytes.length-(bytes.length%2):0;
          if(length)schedule(bytes.subarray(0,length));
          remaining=bytes.subarray(length);
        }
        if(stopped)return;
        if(!size||size%2)throw Error('Incomplete speech');
        if(remaining.length)schedule(remaining);
        save(wave(chunks,size));
        complete=true;
        finish();
      }
    };
    return output;
  }
  // The Supabase SDK buffers binary responses. Fetch only this opt-in stream
  // directly, with the same public key and signed Telegram session as the SDK.
  async function request(text,signal){
    const response=await fetch(SUPABASE_URL+'/functions/v1/ai-tutor',{
      method:'POST',headers:{apikey:SUPABASE_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({action:'speech',live:true,text,initData:window.Telegram.WebApp.initData}),
      signal
    });
    if(!response.ok)return {error:{context:response}};
    if(response.headers.get('content-type')?.startsWith('audio/pcm'))return {stream:response.body};
    return {data:await response.json()};
  }
  window.EDU.tutorAudio={request,player};
})();
