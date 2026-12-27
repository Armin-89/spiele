// Allein testen: Computergegner antworten halbwegs menschlich. Zählt nicht für die Statistik.
var SOLO=(function(){
const w=n=>Math.floor(Math.random()*n),zw=(a,b)=>a+Math.random()*(b-a),NAMEN=['Robo','Blechi','Funki'];
const gegner=()=>NAMEN.map(n=>({id:'bot'+n,name:n,pid:'neu',sug:null,bot:true,av:DBS.zufall(n),score:0,gain:0}));
const wert=q=>({stop:()=>q.goal*1000+zw(-900,900),tap:()=>w(22)+32,aim:()=>zw(7500,13000),bar:()=>zw(6,70),num:()=>zw(16000,30000),col:()=>zw(9000,15000),odd:()=>zw(9000,20000),sum:()=>zw(11000,23000),pump:()=>{const n=4+w(16);return n>=q.max?0:n},whack:()=>8+w(9),beat:()=>zw(25,160),rhy:()=>zw(40,220),sim:()=>3+w(6)}[q.game]||(()=>zw(5000,12000)))();
const dauer=q=>({stop:q.goal*1000+1500,tap:8500,bar:9000,pump:9000,whack:15500,beat:q.limit*.8,rhy:14000,sim:20000}[q.game]);
function antwort(q,id){let v,ms=zw(2500,Math.min(11000,q.limit*.6));
  if(q.kind=='bet')v={o:Math.random()<.55?q.sol:w(4),s:[100,300,600,1000][w(4)]};
  else if(q.kind=='skill'||(q.kind=='duel'&&q.duo.includes(id))){v=wert(q);ms=Math.min(q.limit-1500,dauer(q)||v+800)}
  else if(q.kind=='duel')v=w(2);
  else if(q.kind=='who')v=q.opts[w(q.opts.length)].id;
  else if(q.kind=='est'){v=q.sol*zw(.7,1.35);v=Math.abs(q.sol)<10&&q.sol%1?Math.round(v*10)/10:Math.round(v)}
  else if(q.kind=='react'){v=Math.random()<.08?-1:zw(240,560);ms=q.wait+Math.abs(v)}
  else if(q.items){v=q.order.map(x=>q.items.indexOf(x));if(new Set(v).size<4)v=[0,1,2,3];if(Math.random()<.5){const i=w(3),t=v[i];v[i]=v[i+1];v[i+1]=t}ms=zw(7000,18000)}
  else v=Math.random()<.55?q.sol:w(q.opts.length);
  return{v,ms}}
// ruft hear() mit den Antworten auf, sobald sie fällig sind
function takt(H,hear){if(!H||!H.solo||H.phase!='ask')return;if(H.botN!==H.n){H.botN=H.n;H.botA={};H.players.forEach(p=>{if(p.bot)H.botA[p.id]=antwort(H.q,p.id)})}
  const um=H.q.limit-(H.endAt-Date.now());for(const p of H.players){const a=p.bot&&H.botA[p.id];if(a&&H.phase=='ask'&&!(p.id in H.ans)&&um>=a.ms)hear({t:'ans',id:p.id,n:H.n,v:a.v,ms:a.ms})}}
return{gegner,takt,antwort}})();
