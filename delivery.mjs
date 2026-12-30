// Independent compressed parts allow a weak connection to retry just the
// interrupted download. The original HTML stays self-contained for offline use.
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
export function delivery(html){
 const files=new Map(),names=[];
 const size=320*1024;
 for(let i=0;i<html.length;i+=size){
  const bytes=gzipSync(html.subarray(i,i+size),{level:6});
  const name=createHash('sha256').update(bytes).digest('hex').slice(0,24)+'.bin';
  files.set(name,bytes);names.push(name)
 }
 const page=Buffer.from(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name=referrer content=no-referrer><link rel=icon href="data:,"><title>DU Campus Arena</title>
 <style>body{display:grid;place-content:center;text-align:center;height:100dvh;margin:0;color:white;background:radial-gradient(ellipse at bottom,#17575b,#061726);font:16px system-ui}small{color:#80ecd8;letter-spacing:.18em}h1{margin:10px 0 20px}progress{width:100%;accent-color:#80ecd8}button{padding:12px;border:0;border-radius:12px}</style>
 <small> DARSHAN UNIVERSITY </small><h1>DU Campus Arena</h1><progress value="0"></progress><p>Connecting…</p><button hidden onclick="location.reload()">Retry</button>
 <script>
 const names=${JSON.stringify(names)},meter=document.querySelector('progress'),label=document.querySelector('p'),parts=[];
 let next=0,done=0,failed=false;
 meter.max=names.length;
 async function worker(){
  while(next<names.length&&!failed){
   const i=next++;
   for(let n=0;n<5;n++){
    try{
     const response=await fetch('./'+names[i],{cache:'force-cache',signal:AbortSignal.timeout(25000)});
     if(!response.ok)throw Error();
     parts[i]=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
     if(failed)return;
     meter.value=++done;label.textContent='Loading campus · '+Math.round(100*done/names.length)+'%';
     break
    }catch(err){
     if(n===4)throw err;
     await new Promise(r=>setTimeout(r,400*(n+1)))
    }
   }
  }
 }
 Promise.all([worker(),worker(),worker()]).then(async()=>{
  const html=await new Blob(parts).text();
  document.open();document.write(html);document.close()
 }).catch(()=>{failed=true;label.textContent='Connection interrupted. Retry to continue.';document.querySelector('button').hidden=false})
 </script>`);
 return {page,files}
}
