// A temporary public endpoint for room guests only. The browser hosting the
// match uses loopback. No game files or local HTTP handlers go through it.
import {createServer} from 'node:http';
import {spawn,execFile} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {lanServer} from './lan.mjs';
import {fileURLToPath} from 'node:url';
import {WebSocket} from 'ws';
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
const keys=fileURLToPath(new URL('./localhost-run.pub',import.meta.url));
const tunnel=spawn('ssh',['-F','/dev/null','-o','UserKnownHostsFile="'+keys+'"','-o','StrictHostKeyChecking=yes',
 '-o','IdentityAgent=none','-o','IdentityFile=none','-o','BatchMode=yes','-o','ServerAliveInterval=20',
 '-o','ExitOnForwardFailure=yes','-T','-R','80:127.0.0.1:'+gateway.address().port,'nokey@localhost.run'],
 {stdio:['ignore','pipe','pipe']});
const stop=()=>{tunnel.kill();process.exit()};
for(const signal of ['SIGINT','SIGHUP','SIGTERM'])process.on(signal,stop);
tunnel.on('exit',code=>{console.log('Room relay stopped. Reopen to create a fresh QR.');process.exit(code||0)});
tunnel.on('error',()=>{console.error('Cannot launch SSH');process.exit(1)});
let address;
const timeout=setTimeout(()=>{console.error('No working relay. Try again or use the Wi-Fi launcher.');stop()},65000);
function check(){
 const test=new WebSocket('wss://'+address+'.app.lhr.life/du-room?room=ABCDEF&role=guest',
  {origin:'https://happy123455.github.io',handshakeTimeout:11000});
 test.on('error',()=>{});
 test.on('close',code=>{
  if(code!==4404){setTimeout(check,2000);return}
  clearTimeout(timeout);
  const link='http://127.0.0.1:'+local.address().port+'/?lan=1#host='+address;
  console.log(link);
  if(!process.env.DU_TEST)execFile('open',['-a','Google Chrome',link])
 })
}
function parse(data){
 const match=data.toString().match(/https:\/\/([a-z0-9-]+)\.app\.lhr\.life/);
 if(!match||match[1]===address)return;
 if(address){console.log('The temporary address changed. Restart for a new invite.');return}
 address=match[1];check()
}
tunnel.stdout.on('data',parse);tunnel.stderr.on('data',parse)
