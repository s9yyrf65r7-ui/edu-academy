// Expose only answer text. Never relay provider metadata, tool events or reasoning to the client.
export function streamAnswer(upstream:ReadableStream<Uint8Array>, headers:HeadersInit, transcript:string,
                             refund:()=>Promise<void>){
  const reader=upstream.getReader();
  const encoder=new TextEncoder(),decoder=new TextDecoder();
  let cancelled=false;
  const stream=new ReadableStream<Uint8Array>({
    async start(controller){
      const send=(packet:object)=>controller.enqueue(encoder.encode("data: "+JSON.stringify(packet)+"\n\n"));
      let buffer="",answer="",complete=false;
      try{
        if(transcript)send({transcript});
        while(!complete){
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
        send({success:true,reply:answer.trim(),transcript});
      }catch{
        if(cancelled)return;
        await refund();
        if(!cancelled)send({success:false,error:"Ответ прервался. Попробуй ещё раз."});
      }finally{
        if(!cancelled)controller.close();
        await reader.cancel().catch(()=>{});
      }
    },
    cancel(){cancelled=true;return reader.cancel();}
  });
  const resultHeaders=new Headers(headers);
  resultHeaders.set("Content-Type","text/event-stream; charset=utf-8");
  resultHeaders.set("Cache-Control","no-store, no-transform");
  resultHeaders.set("X-Accel-Buffering","no");
  return new Response(stream,{headers:resultHeaders});
}
