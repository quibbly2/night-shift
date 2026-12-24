const h=require('fs').readFileSync(__dirname+'/index.html','utf8');
const {Deal,Field,R,result}=new Function(h.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]+';return{Deal,Field,R,result}')();
const L='ABCDEFGHJKLMNPRSTUVWXYZ',tally={};
function play(code,careless){const D=Deal(code),D2=Deal(code);if(JSON.stringify(D)!=JSON.stringify(D2))throw'code not shared';
 let F=Field(D);const S=F.S;let n=0;
 const ok=()=>F.seen().every((v,i)=>v==D2.rec[S.room][i]);
 const path=(a,b)=>{const q=[[a]],s=new Set([a]);while(q.length){const p=q.shift(),e=p.at(-1);if(e==b)return p[1];for(const x of R[e].ex)if(!s.has(x)){s.add(x);q.push([...p,x])}}};
 const to=k=>{for(let g=0;S.room!=k||(!careless&&!S.copied&&!ok());g++){if(g>60)throw'stuck '+code+k+S.room;n++;if(!careless&&!S.copied&&!ok()){F.act('go',S.prev);continue}F.act('go',path(S.room,k))}};
 const until=(k,f,done)=>{for(let g=0;!done();g++){if(g>12)throw'cannot '+k+code;to(k);f()}};
 until('galley',()=>F.act('key',D2.door),()=>S.open);until('stores',()=>F.act('fuse',D2.fuse),()=>S.fuse);
 until('gen',()=>F.act('fit'),()=>S.fitted);until('gen',()=>F.act('valve',D2.valves[S.turn]),()=>S.power);
 let f;until('lab',()=>{f=F.board().map(s=>D2.sym.indexOf(s)).join('')},()=>f==D2.freq);
 until('radio',()=>F.act('dial',f),()=>S.signal);until('lock',()=>F.act('out'),()=>S.phase=='papers');
 F=Field(D,JSON.parse(JSON.stringify(S)));const bad=Object.keys(D.papers).filter(k=>F.papers()[k]!=D.papers[k]).length;if(bad!=(S.copied?1:0))throw'papers';
 if(!careless&&(S.slips||S.copied))throw'careful player slipped';
 const e=F.verdict(true);tally[(careless?'careless ':'careful ')+e]=(tally[(careless?'careless ':'careful ')+e]||0)+1;return n}
let t=0,c=0;for(let i=0;i<4000;i++){let s='',x=i*7919;for(let j=0;j<4;j++){s+=L[x%23];x=Math.floor(x/23)}t+=play(s,false);play(s,true);c++}
console.log(tally,'avg room moves, careful:',(t/c).toFixed(1));
