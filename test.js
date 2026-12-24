const fs=require('fs');const h=fs.readFileSync(__dirname+'/index.html','utf8');
const src=h.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const {Game,ROOMS}=new Function(src+';return{Game,ROOMS}')();
// Careful player: looks in each room, compares, backs out of mismatches.
function play(seed,mode,trace){
 const g=Game(seed),S=g.S;let log=g.open().slice(),n=0;
 const say=c=>{n++;const l=g.step(c);if(trace)console.log('\n> '+c+'   ['+S.t+' '+S.room+(S.cp?' COPY':'')+']');if(trace)l.forEach(x=>console.log(x[0]+': '+x[1]));log.push(...l);if(!l.length&&!S.end)throw'silent: '+c;return l.map(x=>x[1]).join(' ')};
 let code;
 const to=room=>{let guard=0;while(S.room!=room||S.cp){if(S.end)return;if(++guard>40)throw'stuck to '+room+' at '+S.room+' seed '+seed;
   if(S.cp){if(mode=='reckless'){say('take it');continue}
     const txt=say('look');const ok=ROOMS[S.room].f.every((f,i)=>txt.includes(f[3](S.rec[S.room][i])));if(ok)throw'undetectable copy';say('that is wrong, go back');continue}
   say('go to the '+(room=='lock'?'airlock':ROOMS[room].n.toLowerCase()))}};
 to('galley');say('read the note');say('unlock stores');to('stores');say('grab the fuse');to('gen');say('put the fuse in the generator');say(seed%2?'two':'just you');
 if(mode=='late'){while(!S.end)say('wait');return[g,n]}
 to('lab');if(!S.end){code=say('look').match(/band (\d{4})/)[1];to('radio');say(code);to('lock');say('put on the suit')}
 if(S.end)return[g,n];
 if(!S.fin)throw'no finale seed '+seed;
 let choice=null;for(const k of['dog','sister','job']){const a=say('ask about your '+(k=='job'?'old job':k));const l=log.slice(-4).filter(x=>x[0]=='1'||x[0]=='2');const y=l.filter(x=>x[1].includes(g.me[k]));if(y.length==1)choice=+y[0][0]}
 if(!choice)throw'undecidable seed '+seed;
 say(mode=='both'?'both':mode=='empty'?'neither':mode=='guest'?'clear '+(3-choice):'clear '+choice);return[g,n]}
const want={morning:'morning',guest:'guest',both:'both',empty:'empty',reckless:'copy',late:'late'};
for(const m in want){let c={},t=0,mx=0;for(let s=1;s<=3000;s++){const[g,n]=play(s*7919,m);c[g.S.end]=(c[g.S.end]||0)+1;t+=n;mx=Math.max(mx,g.S.t)}console.log(m,c,'avg cmds',(t/3000).toFixed(1),'latest',mx)}
// fuzz
const W='go look take use read fuse radio lab stores generator airlock galley bunkroom junction back wrong unlock ask dog sister suit out 1234 two one north south east west clear 1 2 the to note how many chairs wait help hint open door xyzzy what is it real'.split(' ');
let q=1;const R=()=>(q=(q*48271)%2147483647)/2147483647;for(let s=0;s<4000;s++){const g=Game(s*99991);g.open();for(let i=0;i<60&&!g.S.end;i++){const c=Array.from({length:1+R()*4|0},()=>W[R()*W.length|0]).join(' ');const l=g.step(c);if(!l.length||l.some(x=>!x[1]||/undefined|NaN/.test(x[1]))||!g.S.room)throw'fuzz '+c+JSON.stringify(l)}}
console.log('fuzz ok');
play(7919*3,'morning',true);
const g=Game(5);g.open();for(const c of['how are you?','what do you see','whats in the photo','is this the real room?','who are you','can you head east please','how many chairs are there','use the radio','go to stores','open the stores door','south','is the ladder wooden?','look at the shelves'])console.log('> '+c+'\n   '+g.step(c).map(x=>x[1]).join(' | '));
