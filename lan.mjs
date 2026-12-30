// Optional private Wi-Fi host. Serve one standalone game HTML file.
// No request can select a local filename or browse the project directory.
import {delivery} from './delivery.mjs';
import {gzipSync} from 'node:zlib';
import {createServer} from 'node:http';
import {networkInterfaces} from 'node:os';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {WebSocketServer,WebSocket} from 'ws';

export function lanServer(page){
 const rooms=new Map();
 const raw=page(),{page:html,files}=raw.length>1024*1024?delivery(raw):{page:raw,files:new Map()},compressed=gzipSync(html,{level:4}),revision=Date.now().toString(36);
 const server=createServer((req,res)=>{
  const [path,query]=req.url.split('?'),q=new URLSearchParams(query);
  const part=files.get(path.slice(1));
  if(part&&['GET','HEAD'].includes(req.method)){
   res.writeHead(200,{'Content-Type':'application/octet-stream','Content-Length':part.length,'Cache-Control':'private, max-age=31536000, immutable','X-Content-Type-Options':'nosniff'});
   res.end(req.method==='HEAD'?undefined:part);return
  }
  if(!['/','/index.html','/DU-Campus-Arena.html'].includes(path)||!['GET','HEAD'].includes(req.method)){
   res.writeHead(404);res.end();return
  }
  if(path!=='/'||q.get('lan')!=='1'){
   const code=q.get('join')?.toUpperCase();
   res.writeHead(302,{Location:'/?lan=1'+(/^[A-HJ-NP-Z2-9]{6}$/.test(code)?'#join='+code:'')});
   res.end();return
  }
  const gzip=/\bgzip\b/.test(req.headers['accept-encoding']||'');
  const content=gzip?compressed:html;
  const tag='"'+revision+(gzip?'g':'r')+'"';
  res.setHeader('Vary','Accept-Encoding');res.setHeader('ETag',tag);
  if(req.headers['if-none-match']===tag){res.writeHead(304);res.end();return}
  if(gzip)res.setHeader('Content-Encoding','gzip');
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':content.length,
   'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Cache-Control':'private, no-cache'});
  res.end(req.method==='GET'?content:undefined)
 });
 const hub=new WebSocketServer({noServer:true,maxPayload:128*1024,perMessageDeflate:false});
 const send=(s,data)=>{
  if(s?.readyState===WebSocket.OPEN&&s.bufferedAmount<(data.packet?.k==='data'&&['s','m'].includes(data.packet.data?.[0])?8192:512*1024))s.send(JSON.stringify(data))
 };
 server.on('upgrade',(req,socket,head)=>{
  if(req.headers.origin!=='http://'+req.headers.host||!req.url?.startsWith('/du-room?')){
   socket.destroy();return
  }
  const q=new URLSearchParams(req.url.split('?')[1]),code=q.get('room'),role=q.get('role');
  if(!/^[A-HJ-NP-Z2-9]{6}$/.test(code)||!['host','guest'].includes(role)){
   socket.destroy();return
  }
  hub.handleUpgrade(req,socket,head,ws=>{
   ws.on('error',()=>ws.terminate());
   const host=role==='host';
   let room=rooms.get(code);
   if(host){
    if(room||rooms.size>=64){ws.close(4409);return}
    room={owner:ws,guests:new Map(),serial:0};rooms.set(code,room)
   }else if(!room){ws.close(4404);return}
   else if(room.guests.size>=7){ws.close(4403);return}
   const id=host?'h':'g'+(++room.serial);
   if(!host)room.guests.set(id,ws);
   socket.setNoDelay(true);ws.alive=true;ws.on('pong',()=>ws.alive=true);
   ws.on('message',(frame,binary)=>{
    if(binary)return;
    let msg;
    try{msg=JSON.parse(frame.toString())}catch{return}
    if(!msg?.packet)return;
    // Guests can only address the owner. The owner checks the room
    // membership and decides whether this is a direct or relayed message.
    const target=host?room.guests.get(msg.to):room.owner;
    send(target,{action:'message',from:id,packet:msg.packet})
   });
   ws.on('close',()=>{
    if(host){
     rooms.delete(code);
     for(const guest of room.guests.values())guest.close(4401);
     room.guests.clear()
    }else if(room.guests.delete(id))send(room.owner,{action:'close',from:id})
   });
   send(ws,{action:'ready'})
  })
 });
 const ping=setInterval(()=>{
  for(const client of hub.clients){
   if(!client.alive)client.terminate();
   else if(client.readyState===WebSocket.OPEN){client.alive=false;client.ping()}
  }
 },12000);
 ping.unref();
 server.on('close',()=>{clearInterval(ping);hub.close()});
 return server
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const html=readFileSync(process.env.DU_PAGE||new URL('./index.html',import.meta.url));
 const addresses=Object.values(networkInterfaces()).flat().filter(n=>n.family==='IPv4'&&!n.internal&&
  /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(n.address)).map(n=>n.address);
 const address=process.env.DU_LAN_HOST||addresses[0]||'127.0.0.1';
 if(address!=='127.0.0.1'&&!addresses.includes(address))throw Error('Choose a private IPv4 address on this computer.');
 const server=lanServer(()=>html);
 server.listen(Number(process.env.DU_LAN_PORT||8181),address,()=>{
  if(process.env.DU_OPEN_ROOM==="1"&&process.platform==="darwin")import("node:child_process").then(({execFile})=>execFile("open",["-a","Google Chrome","http://"+address+":"+server.address().port+"/?lan=1#host"]));
  console.log('Open this address on the same Wi-Fi network');
  console.log('http://'+address+':'+server.address().port+'/?lan=1');
  if(addresses.length>1)console.log('To use another interface, set DU_LAN_HOST to one of '+addresses.join(', '));
  if(address==='127.0.0.1')console.log('No private Wi-Fi address found. This address only works on this computer.');
  console.log('Keep this terminal open while playing. Stop with Control+C.')
 })
}
