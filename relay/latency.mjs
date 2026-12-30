import WebSocket from 'ws';
import {once} from 'node:events';
import {randomInt} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';
const code=Array.from({length:6},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt(32)]).join('');
const base=(process.env.ARENA_WS||'wss://du-campus-rooms.du-arena-happy123455.workers.dev')+'/du-room?room='+code;
async function open(role){
 const s=new WebSocket(base+'&role='+role,{origin:'https://happy123455.github.io',handshakeTimeout:12000});
 s.on('upgrade',res=>console.log(role,res.headers['cf-ray']?.split('-').pop(),res.headers['cf-placement']));
 const m=JSON.parse((await once(s,'message'))[0]);if(m.action!=='ready')throw Error('room unavailable');
 return s
}
const host=await open('host'),guest=await open('guest');
host.on('message',raw=>{const {from,packet}=JSON.parse(raw);host.send(JSON.stringify({to:from,packet}))});
const times=[];
for(let i=0;i<15;i++){
 const start=performance.now();guest.send(JSON.stringify({packet:{k:'ping',t:start}}));
 await once(guest,'message');times.push(Math.round(performance.now()-start));await delay(200)
}
times.sort((a,b)=>a-b);console.log('min median max',times[0],times[7],times[14]);guest.close();host.close()
