import {DurableObject} from 'cloudflare:workers';

// Each room has one owner, with at most seven guests. No disk state or chat.
export default {
 async fetch(req,env){
  const u=new URL(req.url),code=u.searchParams.get('room'),role=u.searchParams.get('role');
  if(u.pathname==='/health')return Response.json({edge:req.cf?.colo||'dev'},{headers:{'Cache-Control':'no-store'}});
  const origin=req.headers.get('Origin');
  if(!['https://happy123455.github.io','null',env.DEV_ORIGIN||'-'].includes(origin))return new Response(null,{status:403});
  if(u.pathname!=='/du-room'||req.headers.get('Upgrade')?.toLowerCase()!=='websocket'||!(/^[A-HJ-NP-Z2-9]{6}$/.test(code||''))||!['host','guest'].includes(role))return new Response(null,{status:400});
  // Default placement follows the creator's first request.
  return env.ROOMS.getByName(code).fetch(req)
 }
};
export class ArenaRoom extends DurableObject{
 fetch(req){
  const [client,socket]=Object.values(new WebSocketPair()),host=new URL(req.url).searchParams.get('role')==='host';
  const owner=this.ctx.getWebSockets('h')[0];
  const error=host?(owner?4409:0):!owner?4404:this.ctx.getWebSockets().length>=8?4403:0;
  if(error){socket.accept();socket.close(error)}
  else {
   const id=host?'h':crypto.randomUUID();
   this.ctx.acceptWebSocket(socket,[id]);
   socket.send('{"action":"ready"}')
  }
  return new Response(null,{status:101,webSocket:client})
 }
 webSocketMessage(socket,raw){
  if(typeof raw!=='string'||raw.length>64000){socket.close(1009);return}
  let msg;try{msg=JSON.parse(raw)}catch{return}
  if(!msg?.packet||typeof msg.packet!=='object')return;
  const from=this.ctx.getTags(socket)[0],to=from==='h'?msg.to:'h';
  if(from==='h'&&(typeof to!=='string'||to.length!==36))return;
  const dest=this.ctx.getWebSockets(to)[0];
  if(dest?.readyState===1)dest.send(JSON.stringify({action:'message',from,packet:msg.packet}))
 }
 webSocketClose(socket){
  const id=this.ctx.getTags(socket)[0];
  if(id==='h'){
   for(const guest of this.ctx.getWebSockets())if(guest!==socket&&guest.readyState===1)guest.close(4401)
  }else{
   const owner=this.ctx.getWebSockets('h')[0];
   if(owner?.readyState===1)owner.send(JSON.stringify({action:'close',from:id}))
  }
  if(socket.readyState!==3)socket.close(1000)
 }
 webSocketError(socket){this.webSocketClose(socket)}
}
