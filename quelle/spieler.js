// Spieler, Profilbilder und Statistik. Liegt nur auf dem Handy des Gastgebers (auf Knopfdruck auch in Home Assistant).
var DBS=(function(){
const KEY='spiele-db',ICH='spiele-ich',HAK='spiele-ha',WART='spiele-ha-warteschlange';
const lies=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const merk=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const neu=()=>{let s='';while(s.length<12)s+=Math.floor(Math.random()*36).toString(36);return s};
const leer=()=>({v:1,spieler:{},partien:[],weg:{},geloescht:[]});
const klein=s=>String(s||'').trim().toLowerCase();
let db=lies(KEY,null);if(!db||db.v!==1)db=leer();
const frisch=()=>{const x=lies(KEY,null);db=x&&x.v===1?x:leer();return db};
const sichern=()=>{const ok=merk(KEY,db);try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}return ok};
const GAMES={aga:'Alle gegen alle',tkl:'Taktlos',bb:'Blitzbirne',zk:'Zack!',rd:'Raus da!',kk:'Krickelkrakel',wb:'Wer bin ich?',wp:'Würfelbecher',dk:'Dorfkapelle',sb:'Schubser',ta:'Triathlon'};
const HOCH=['tap','whack','pump','sim'];
const SKILLS={react:['Reaktion',v=>Math.round(v)+' ms'],tap:['Schnelltippen',v=>v+' Tipps'],aim:['Punkte treffen',sek],bar:['Mitte treffen',v=>Math.round(v)+' daneben'],num:['Zahlenjagd',sek],stop:['Stoppuhr',v=>sek(v)+' daneben'],col:['Farben erkennen',sek],odd:['Das andere Bild',sek],sum:['Kopfrechnen',sek],pump:['Ballon',v=>v+' Mal gepumpt'],whack:['Geschenke',v=>v+' Punkte'],beat:['Takt halten',v=>Math.round(v)+' ms daneben'],rhy:['Rhythmus',v=>Math.round(v)+' ms daneben'],sim:['Tonfolge',v=>v+' Töne']};
function sek(v){return (v/1000).toFixed(2).replace('.',',')+' s'}
const besser=(g,a,b)=>HOCH.includes(g)?a>b:a<b;
// Figuren kommen aus figur.js
const gueltig=FIG.gueltig,zufall=FIG.zufall,bildEl=FIG.bildEl,ganzEl=FIG.ganzEl;
const editor=(c,fertig,fremd)=>FIG.editor(c,s=>{if(!fremd)ich({av:s});fertig(s)});
// eigenes Handy: Name und Bild, gilt für alle Spiele
function ich(neuw){const x=lies(ICH,{});if(neuw){Object.keys(neuw).forEach(k=>x[k]=neuw[k]);merk(ICH,x)}return x}
// ---------- Spielerliste ----------
const zuletzt=()=>{const z={};db.partien.forEach(g=>g.erg.forEach(r=>z[r.s]=Math.max(z[r.s]||0,g.zeit)));return z};
function bekannt(n){const z=zuletzt();return Object.keys(db.spieler).map(k=>db.spieler[k]).sort((a,b)=>(z[b.id]||b.seit||0)-(z[a.id]||a.seit||0)).slice(0,n||24)}
const hole=id=>db.spieler[id]||db.spieler[db.weg[id]]||null;
function finde(name){const n=klein(name);return Object.keys(db.spieler).map(k=>db.spieler[k]).find(s=>klein(s.name)==n||(s.auch||[]).some(a=>klein(a)==n))||null}
const vomGeraet=g=>{const l=Object.keys(db.spieler).map(k=>db.spieler[k]).filter(s=>(s.geraete||[]).includes(g));return l.length==1?l[0]:null};
function anlegen(name,av){const s={id:neu(),name:String(name).slice(0,14),auch:[],geraete:[],seit:Date.now()};if(gueltig(av))s.av=av;db.spieler[s.id]=s;return s}
// ---------- Partie mitschreiben ----------
function notiere(H,q,ans,namen){const L=H.log||(H.log={sp:{},duelle:[]});const sp=id=>L.sp[id]||(L.sp[id]={thema:{},rek:{}});
  H.players.forEach(p=>{const a=ans[p.id],e=sp(p.id);
    if(q.opts&&typeof q.sol=='number'&&q.kind!='duel'&&q.kind!='who'){const c=q.cat||namen[q.kind]||q.kind,t=e.thema[c]||(e.thema[c]=[0,0]);t[1]++;if(a&&(q.kind=='bet'?a.v.o:a.v)===q.sol)t[0]++}
    let g=null,v=null;if(a&&q.kind=='react'&&a.v>0){g='react';v=a.v}
    if(a&&(q.kind=='skill'||(q.kind=='duel'&&q.duo.includes(p.id)))){g=q.game;v=q.game=='stop'?Math.abs(a.v-q.goal*1000):a.v;if((g=='beat'||g=='rhy')&&v>=899)v=null;if(HOCH.includes(g)&&!v)v=null}
    if(g&&v!=null&&SKILLS[g]){v=Math.round(v*10)/10;if(e.rek[g]==null||besser(g,v,e.rek[g]))e.rek[g]=v}});
  if(q.kind=='duel'){const d=H.players.filter(p=>q.duo.includes(p.id)).sort((a,b)=>b.gain-a.gain);if(d.length==2&&d[0].gain>d[1].gain)L.duelle.push([d[0].id,d[1].id])}}
function fertig(H,spiel){if(H.gid||!H.log)return;H.gid=neu();frisch();
  const da={};H.players.forEach(p=>{let s=p.pid&&hole(p.pid);if(s&&da[s.id])s=null;if(!s&&p.pid!='neu'){s=finde(p.name);if(s&&da[s.id])s=null}if(!s)s=anlegen(p.name,p.av);da[s.id]=1;p.pid=s.id;if(gueltig(p.av))s.av=p.av;s.geraete=[p.id].concat((s.geraete||[]).filter(x=>x!=p.id)).slice(0,6);if(klein(p.name)!=klein(s.name)&&!s.auch.some(a=>klein(a)==klein(p.name)))s.auch.push(p.name)});
  const id={};H.players.forEach(p=>id[p.id]=p.pid);
  const g={id:H.gid,spiel,zeit:Date.now(),runden:H.n,erg:H.players.map(p=>({s:p.pid,name:p.name,punkte:p.score,platz:p.platz||1+H.players.filter(x=>x.score>p.score).length,thema:(H.log.sp[p.id]||{}).thema||{},rek:(H.log.sp[p.id]||{}).rek||{}})),duelle:H.log.duelle.filter(d=>id[d[0]]&&id[d[1]]).map(d=>[id[d[0]],id[d[1]]])};
  db.partien.push(g);if(db.partien.length>1500)db.partien.shift();sichern()}
// alte Ablage der Home-Assistant-Adresse, statistik.html räumt sie auf
const haUrl=()=>lies(HAK,'');
function setzeHa(u){merk(HAK,u||'');if(!u)merk(WART,[])}
// ---------- Pflege ----------
const geaendert=sichern;
function umbenennen(id,name){const s=db.spieler[id],n=String(name).trim().slice(0,14);if(!s||!n)return 'Bitte einen Namen eintippen.';const o=finde(n);if(o&&o.id!=id)return o.name+' gibt es schon. Nutze „Zusammenlegen“.';if(klein(s.name)!=klein(n)&&!s.auch.some(a=>klein(a)==klein(s.name)))s.auch.push(s.name);s.auch=s.auch.filter(a=>klein(a)!=klein(n));s.name=n;geaendert();return ''}
function zusammen(von,zu){const a=db.spieler[von],b=db.spieler[zu];if(!a||!b||von==zu)return 'Das geht nicht.';if(db.partien.some(g=>g.erg.some(r=>r.s==von)&&g.erg.some(r=>r.s==zu)))return a.name+' und '+b.name+' haben schon in derselben Partie gespielt, das sind also zwei Leute.';
  db.partien.forEach(g=>{g.erg.forEach(r=>{if(r.s==von)r.s=zu});g.duelle.forEach(d=>{if(d[0]==von)d[0]=zu;if(d[1]==von)d[1]=zu})});
  [a.name].concat(a.auch||[]).forEach(n=>{if(klein(n)!=klein(b.name)&&!b.auch.some(x=>klein(x)==klein(n)))b.auch.push(n)});b.geraete=(b.geraete||[]).concat(a.geraete||[]).slice(0,6);if(!b.av)b.av=a.av;
  Object.keys(db.weg).forEach(k=>{if(db.weg[k]==von)db.weg[k]=zu});db.weg[von]=zu;delete db.spieler[von];geaendert();return ''}
function setzeBild(id,av){const s=hole(id);if(s&&gueltig(av)&&s.av!==av){s.av=av;sichern()}}
function partieLoeschen(id){db.partien=db.partien.filter(g=>g.id!=id);if(!db.geloescht.includes(id))db.geloescht.push(id);geaendert()}
function einlesen(text){let x;try{x=JSON.parse(text)}catch(e){return 'Das ist keine gültige Sicherung.'}if(!x||x.v!==1||!x.spieler||!Array.isArray(x.partien))return 'Das ist keine gültige Sicherung.';
  const map={};const sp=Array.isArray(x.spieler)?x.spieler:Object.keys(x.spieler).map(k=>x.spieler[k]);Object.keys(x.weg||{}).forEach(k=>{if(!db.weg[k])db.weg[k]=x.weg[k]});
  sp.forEach(s=>{if(!s||typeof s.id!='string'||typeof s.name!='string')return;const da=hole(s.id)||finde(s.name);if(da){map[s.id]=da.id;if(da.id!=s.id)db.weg[s.id]=da.id;if(!da.av&&gueltig(s.av))da.av=s.av;return}db.spieler[s.id]={id:s.id,name:s.name.slice(0,14),av:gueltig(s.av)?s.av:undefined,auch:(s.auch||[]).map(String),geraete:s.geraete||[],seit:+s.seit||Date.now()};map[s.id]=s.id});
  (x.geloescht||[]).forEach(i=>{if(!db.geloescht.includes(i))db.geloescht.push(i)});let n=0;
  x.partien.forEach(g=>{if(!g||typeof g.id!='string'||!Array.isArray(g.erg)||db.partien.some(y=>y.id==g.id)||db.geloescht.includes(g.id))return;const m=i=>{const w=map[i]||(hole(i)||{}).id;return w};const erg=g.erg.filter(r=>r&&m(r.s)).map(r=>({s:m(r.s),name:String(r.name||''),punkte:+r.punkte||0,platz:+r.platz||1,thema:r.thema||{},rek:r.rek||{}}));if(erg.length)db.partien.push({id:g.id,spiel:String(g.spiel),zeit:+g.zeit||0,runden:+g.runden||0,erg,duelle:(g.duelle||[]).filter(d=>m(d[0])&&m(d[1])).map(d=>[m(d[0]),m(d[1])])}),n++});
  db.partien.sort((a,b)=>a.zeit-b.zeit);geaendert();return n==1?'1 Partie übernommen.':n+' Partien übernommen.'}
// ---------- Auswertung ----------
function auswerten(spiel){const L=db.partien.filter(g=>!spiel||g.spiel==spiel),P={},R={};
  const sp=id=>P[id]||(P[id]={id,partien:0,siege:0,mehr:0,punkte:0,runden:0,best:0,thema:{},rek:{},duell:{},ds:0,dn:0});
  L.forEach(g=>{const m=g.erg.length>1;g.erg.forEach(r=>{const p=sp(r.s);p.partien++;if(m){p.mehr++;if(r.platz==1)p.siege++}p.punkte+=r.punkte;p.runden+=g.runden;p.best=Math.max(p.best,r.punkte);Object.keys(r.thema).forEach(t=>{const x=p.thema[t]||(p.thema[t]=[0,0]);x[0]+=r.thema[t][0];x[1]+=r.thema[t][1]});Object.keys(r.rek).forEach(k=>{if(!SKILLS[k])return;const v=r.rek[k];if(p.rek[k]==null||besser(k,v,p.rek[k]))p.rek[k]=v;if(!R[k]||besser(k,v,R[k].v))R[k]={v,s:r.s,zeit:g.zeit}})});
    g.duelle.forEach(d=>{const a=sp(d[0]),b=sp(d[1]);a.ds++;b.dn++;(a.duell[d[1]]||(a.duell[d[1]]=[0,0]))[0]++;(b.duell[d[0]]||(b.duell[d[0]]=[0,0]))[1]++})});
  return{partien:L,rekorde:R,spieler:Object.keys(P).map(k=>P[k]).sort((a,b)=>b.siege-a.siege||b.punkte/(b.runden||1)-a.punkte/(a.runden||1))}}
return{GAMES,SKILLS,get db(){return db},frisch,bildEl,ganzEl,editor,gueltig,zufall,ich,bekannt,finde,hole,vomGeraet,notiere,fertig,umbenennen,setzeBild,zusammen,partieLoeschen,einlesen,auswerten,haUrl,setzeHa,sicherung:()=>JSON.stringify(db)}
})();
