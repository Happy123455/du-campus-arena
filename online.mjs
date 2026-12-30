// A temporary public endpoint for room guests only. The browser hosting the
// match uses loopback. No game files or local HTTP handlers go through it.
import {createServer} from 'node:http';
import {spawn,execFile} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {lanServer} from './lan.mjs';
import {homedir} from 'node:os';
const html=readFileSync(new URL('./index.html',import.meta.url));
const local=lanServer(()=>html);
const gateway=createServer((req,res)=>{res.writeHead(404);res.end()});
gateway.on('upgrade',(req,socket,head)=>{
 if(req.headers.origin!=='https://happy123455.github.io'||!req.url.startsWith('/du-room?')||
    new URLSearchParams(req.url.split('?')[1]).get('role')!=='guest'){socket.destroy();return}
 req.headers.host='127.0.0.1:'+local.address().port;
 req.headers.origin='http://'+req.headers.host;
 local.emit('upgrade',req,socket,head)
});
function listen(server){return new Promise(ok=>server.listen(0,'127.0.0.1',ok))}
await listen(local);await listen(gateway);
const processPath=process.env.DU_CLOUDFLARED||homedir()+'/Library/Application Support/DU Campus/cloudflared';
const tunnel=spawn(processPath,['tunnel','--no-autoupdate','--protocol','http2','--url','http://127.0.0.1:'+gateway.address().port],{stdio:['ignore','ignore','pipe']});
const stop=()=>{tunnel.kill();process.exit()};
for(const signal of ['SIGINT','SIGHUP','SIGTERM'])process.on(signal,stop);
tunnel.on('exit',code=>process.exit(code||0));
tunnel.on('error',()=>{console.error('Missing cloudflared. Set DU_CLOUDFLARED to its path.');process.exit(1)});
let address,opened=false;
tunnel.stderr.on('data',data=>{
 const line=data.toString();
 const match=line.match(/https:\/\/([a-z0-9-]+)\.trycloudflare\.com/);
 if(match)address=match[1];
 if(line.includes('ERR'))console.error(line.slice(0,180));
 if(address&&!opened&&line.includes('Registered tunnel connection')){
  opened=true;
  const link='http://127.0.0.1:'+local.address().port+'/?lan=1#host='+address;
  console.log(link);
  if(!process.env.DU_TEST)execFile('open',['-a','Google Chrome',link])
 }
});
