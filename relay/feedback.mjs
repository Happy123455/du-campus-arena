import {DurableObject} from 'cloudflare:workers';

const ids='stick fire-left walk car bike bird gun0 gun1 gun2 fire zoom reload breakthrough sword bomb flame jump slide climb dive brake camera invite map pause radar ammo health status deploy skip'.split(' ');
const groups='Movement Travel Guns Combat Gear Mobility Navigation Readouts Drop'.split(' ');
const maxBytes=12288;
const number=(value,min,max)=>{
 if(!Number.isFinite(value)||value<min||value>max)throw Error('invalid range');
 return Math.round(value*10000)/10000
};
const scale=v=>number(v,.55,1.8);
function points(raw){
 const out={};
 for(const id of ids){
  const p=raw?.[id];
  if(p)out[id]={x:number(p.x,0,1),y:number(p.y,0,1),s:scale(p.s)}
 }
 return out
}
function allowlist(data){
 if(data.version!==1)throw Error('invalid version');
 const p={version:1,viewport:{w:number(data.viewport.w,1,20000),h:number(data.viewport.h,1,20000)},
  rendered:points(data.rendered),assist:number(data.assist,0,100),look:number(data.look,30,200),
  adslook:number(data.adslook,20,150),gyro:data.gyro===true,autoads:data.autoads===true};
 if(!Object.keys(p.rendered).length)throw Error('empty layout');
 for(const id of ['swipeX','swipeY','gyroX','gyroY'])p[id]=number(data[id],.05,3);
 for(const face of ['portrait','landscape']){
  const f=data[face],sizes={};
  for(const group of groups)if(f.groups?.[group]!=null)sizes[group]=scale(f.groups[group]);
  p[face]={items:points(f.items),groups:sizes}
 }
 return p
}
function allowedOrigin(origin){
 if(origin==='https://happy123455.github.io'||origin==='null')return true;
 try{
  const {hostname,protocol}=new URL(origin);
  return protocol==='http:'&&/^(?:localhost|127\.0\.0\.1|(?:192\.168|10\.\d+|172\.(?:1[6-9]|2\d|3[01]))\.\d+\.\d+)$/.test(hostname)
 }catch{return false}
}
function authorized(req,env){
 const actual=req.headers.get('Authorization');
 if(!env.ADMIN||!actual)return false;
 const enc=new TextEncoder(),a=enc.encode(actual),b=enc.encode('Bearer '+env.ADMIN);
 return a.length===b.length&&crypto.subtle.timingSafeEqual(a,b)
}
export default {
 async fetch(req,env){
  const {pathname}=new URL(req.url);
  const store=()=>env.PROFILES.getByName('layouts-v1');
  if(pathname==='/report'&&req.method==='GET'){
   if(!authorized(req,env))return new Response(null,{status:401});
   return Response.json(await store().report(),{headers:{'Cache-Control':'no-store'}})
  }
  if(pathname!=='/layout')return new Response(null,{status:404});
  const origin=req.headers.get('Origin');
  if(!allowedOrigin(origin))return new Response(null,{status:403});
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store','Vary':'Origin'};
  const reply=status=>new Response(null,{status,headers});
  if(req.method==='OPTIONS')return reply(204);
  if(req.method!=='POST')return reply(405);
  // The edge limiter uses the connection address. It never reaches the profile database.
  const {success}=await env.SUBMISSIONS.limit({key:req.headers.get('CF-Connecting-IP')||'local'});
  if(!success)return reply(429);
  if(!req.body||Number(req.headers.get('content-length'))>maxBytes)return reply(413);
  const reader=req.body.getReader(),bytes=new Uint8Array(maxBytes);let offset=0;
  while(true){
   const {done,value}=await reader.read();if(done)break;
   if(offset+value.length>maxBytes){reader.cancel();return reply(413)}
   bytes.set(value,offset);offset+=value.length
  }
  let profile;
  try{profile=allowlist(JSON.parse(new TextDecoder().decode(bytes.subarray(0,offset))))}
  catch{return reply(400)}
  await store().save(profile);
  return reply(204)
 }
};
export class ControlProfiles extends DurableObject{
 constructor(ctx,env){
  super(ctx,env);this.sql=ctx.storage.sql;
  this.sql.exec('CREATE TABLE IF NOT EXISTS layouts (id INTEGER PRIMARY KEY, profile TEXT NOT NULL)')
 }
 save(profile){
  this.ctx.storage.transactionSync(()=>{
   this.sql.exec('INSERT INTO layouts(profile) VALUES (?)',JSON.stringify(profile));
   this.sql.exec('DELETE FROM layouts WHERE id <= last_insert_rowid()-1000')
  })
 }
 report(){
  return this.sql.exec('SELECT profile FROM layouts ORDER BY id DESC LIMIT 1000').toArray().map(r=>JSON.parse(r.profile))
 }
}
