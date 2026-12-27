// Only sanitized text and optional speech share this connection. Never relay
// provider metadata, tool events or reasoning to the client.
export function streamAnswer(upstream:ReadableStream<Uint8Array>|Promise<ReadableStream<Uint8Array>|Response>,
                             headers:HeadersInit, transcript:string,
                             refund:()=>Promise<void>,
                             speak?:(answer:string,signal:AbortSignal)=>Promise<Response>|null){
  let reader:ReadableStreamDefaultReader<Uint8Array>|undefined;
  const encoder=new TextEncoder(),decoder=new TextDecoder();
  const abort=new AbortController();
  let cancelled=false;
  const stream=new ReadableStream<Uint8Array>({
    async start(controller){
      const send=(packet:object)=>controller.enqueue(encoder.encode("data: "+JSON.stringify(packet)+"\n\n"));
      let buffer="",answer="",complete=false,delivered=false;
      try{
        if(transcript)send({transcript});
        const source=await upstream;
        if(cancelled){if(source instanceof ReadableStream)await source.cancel();return;}
        if(source instanceof Response){
          // Non-streaming fallback or already refunded error from the local handler.
          const result=await source.json();
          if(!result.success){
            const {error,stage,shared,retry_after}=result;
            send({success:false,error,stage,shared,retry_after,transcript});
            return;
          }
          answer=result.reply;
          complete=true;
        }else reader=source.getReader();
        while(reader&&!complete){
          const {value,done}=await reader.read();
          if(cancelled)return;
          buffer+=decoder.decode(value,{stream:!done});
          const lines=buffer.split("\n");
          buffer=done?"":lines.pop()!;
          for(const line of lines){
            if(!line.startsWith("data:"))continue;
            const data=line.slice(5).trim();
            if(!data)continue;
            if(data==="[DONE]"){complete=true;break;}
            const event=JSON.parse(data);
            if(event.type==="response.output_text.delta" && typeof event.delta==="string"){
              answer+=event.delta;
              send({delta:event.delta});
            }else if(event.type==="response.completed"){
              if(!answer)answer=event.response?.output?.flatMap((item:any)=>item.content||[])
                .filter((part:any)=>part.type==="output_text").map((part:any)=>part.text).join("\n")||"";
              complete=true;
              break;
            }else if(["error","response.failed","response.incomplete"].includes(event.type)){
              throw new Error("Unfinished response");
            }
          }
          if(done)break;
        }
        if(!complete||!answer.trim())throw new Error("Missing answer");
        if(cancelled)return;
        const speech=speak?.(answer.trim(),abort.signal);
        send({success:true,reply:answer.trim(),transcript,...(speech?{inlineSpeech:true}:{})});
        delivered=true;
        if(!speech)return;
        const result=await speech;
        if(cancelled){await result.body?.cancel();return;}
        if(!result.ok){
          const {stage,retry_after,shared}=await result.json();
          send({speechError:{stage,retry_after,shared}});
          return;
        }
        if(!result.body||!result.headers.get("content-type")?.startsWith("audio/pcm"))throw Error("No PCM stream");
        const audio=result.body.getReader();
        try{
          while(!cancelled){
            const {done,value}=await audio.read();
            if(done||cancelled)break;
            for(let i=0;i<value.length;i+=16384){
              send({pcm:btoa(String.fromCharCode(...value.subarray(i,i+16384)))});
            }
          }
          if(!cancelled)send({speechEnd:true});
        }finally{await audio.cancel().catch(()=>{});}
      }catch{
        if(cancelled)return;
        if(delivered){send({speechError:{}});return;}
        await refund();
        if(!cancelled)send({success:false,error:"Ответ прервался. Попробуй ещё раз."});
      }finally{
        if(!cancelled)controller.close();
        await reader?.cancel().catch(()=>{});
      }
    },
    cancel(){cancelled=true;abort.abort();return reader?.cancel();}
  });
  const resultHeaders=new Headers(headers);
  resultHeaders.set("Content-Type","text/event-stream; charset=utf-8");
  resultHeaders.set("Cache-Control","no-store, no-transform");
  resultHeaders.set("X-Accel-Buffering","no");
  return new Response(stream,{headers:resultHeaders});
}
