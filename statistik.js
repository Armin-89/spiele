// Spieler, Profilbilder und Statistik. Liegt nur auf dem Handy des Gastgebers (und auf Wunsch in Home Assistant).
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
const GAMES={aga:'Alle gegen alle',tkl:'Taktlos',bb:'Blitzbirne'};
const HOCH=['tap','whack','pump','sim'];
const SKILLS={react:['Reaktion',v=>Math.round(v)+' ms'],tap:['Schnelltippen',v=>v+' Tipps'],aim:['Punkte treffen',sek],bar:['Mitte treffen',v=>Math.round(v)+' daneben'],num:['Zahlenjagd',sek],stop:['Stoppuhr',v=>sek(v)+' daneben'],col:['Farben erkennen',sek],odd:['Das andere Bild',sek],sum:['Kopfrechnen',sek],pump:['Ballon',v=>v+' Mal gepumpt'],whack:['Geschenke',v=>v+' Punkte'],beat:['Takt halten',v=>Math.round(v)+' ms daneben'],rhy:['Rhythmus',v=>Math.round(v)+' ms daneben'],sim:['Tonfolge',v=>v+' Töne']};
function sek(v){return (v/1000).toFixed(2).replace('.',',')+' s'}
const besser=(g,a,b)=>HOCH.includes(g)?a>b:a<b;
// ---------- Profilbild: sechs Zahlen, daraus wird gezeichnet ----------
const HAUT=['#ffd9b8','#f1b98a','#c98a5b','#8a5a3c','#ffd23f','#7ddb6a','#7cc8ff','#d9a2ff','#ff9f8f'],GRUND=['#ffc928','#ff9ec7','#62d6ff','#7be08a','#ff8a5b','#b79bff','#22203a','#e8304f'];
const TEILE=[['Hintergrund',GRUND.length],['Hautfarbe',HAUT.length],['Augen',8],['Mund',8],['Kopf',14],['Extra',9]];
const gueltig=s=>typeof s=='string'&&/^\d{1,2}(-\d{1,2}){5}$/.test(s)&&s.split('-').every((x,i)=>+x<TEILE[i][1]);
const zufall=()=>TEILE.map(t=>Math.floor(Math.random()*t[1])).join('-');
function bild(code,px){if(!gueltig(code))return `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#cfc9dd"/><circle cx="50" cy="42" r="17" fill="#fff"/><path d="M20 84c4-20 16-25 30-25s26 5 30 25a48 48 0 0 1-60 0Z" fill="#fff"/></svg>`;
  const [g,h,a,m,k,x]=code.split('-').map(Number),I='#22203a',S=`stroke="${I}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`,H=HAUT[h],paar=f=>f(38)+f(62);
  const augen=[paar(c=>`<circle cx="${c}" cy="54" r="4.5" fill="${I}"/>`),paar(c=>`<circle cx="${c}" cy="53" r="8" fill="#fff" ${S}/><circle cx="${c+1}" cy="54" r="3.6" fill="${I}"/>`),paar(c=>`<path d="M${c-6} 55q6-8 12 0" fill="none" ${S}/>`),paar(c=>`<path d="M${c-6} 53h12" ${S}/>`),`<circle cx="38" cy="53" r="8" fill="#fff" ${S}/><circle cx="39" cy="54" r="3.6" fill="${I}"/><path d="M56 54q6 5 12 0" fill="none" ${S}/>`,paar(c=>`<path d="M${c} 60c-9-6-8-13-4-13 2 0 4 2 4 4 0-2 2-4 4-4 4 0 5 7-4 13Z" fill="#e8304f"/>`),paar(c=>`<path d="m${c} 45 2.6 5.4 6 .8-4.4 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9-4.4-4.1 6-.8Z" fill="#ffd23f" stroke="${I}" stroke-width="1.6"/>`),`<path d="M31 46l12 5M69 46l-12 5" ${S}/>`+paar(c=>`<circle cx="${c}" cy="56" r="4.5" fill="${I}"/>`)][a];
  const mund=[`<path d="M40 70q10 9 20 0" fill="none" ${S}/>`,`<path d="M38 68h24q-2 13-12 13T38 68Z" fill="#7d1f35" ${S}/><path d="M44 78q6-5 12 0" stroke="#ff8fa3" stroke-width="3" fill="none"/>`,`<path d="M42 72h16" ${S}/>`,`<path d="M41 75q9-8 18 0" fill="none" ${S}/>`,`<ellipse cx="50" cy="73" rx="5" ry="6.5" fill="#7d1f35" ${S}/>`,`<path d="M40 69q10 8 20 0" fill="none" ${S}/><path d="M50 73v6a5 5 0 0 0 10 0v-7" fill="#ff8fa3" ${S}/>`,`<rect x="38" y="68" width="24" height="9" rx="4" fill="#fff" ${S}/><path d="M46 68v9M54 68v9" stroke="${I}" stroke-width="2"/>`,`<path d="M42 73q10 3 17-5" fill="none" ${S}/>`][m];
  const kopf=['',`<path d="M20 48C18 18 82 18 80 48 70 36 60 34 50 36S30 38 20 48Z" fill="#5b3414" ${S}/>`,`<path d="M20 50c-4-40 64-40 60 0l2 26H72V44Q50 42 36 32q-4 10-8 14v30H18Z" fill="#ffcf5a" ${S}/>`,`<path d="M24 40l-4-18 14 8 4-16 12 13 12-13 4 16 14-8-4 18Q50 26 24 40Z" fill="#e8304f" ${S}/>`,`<path d="M22 42c2-30 54-30 56 0Z" fill="#2368b4" ${S}/><path d="M50 42h40q-6-9-22-7Z" fill="#17497f" ${S}/>`,`<path d="M28 36 24 12l14 10 12-14 12 14 14-10-4 24Z" fill="#ffd23f" ${S}/>`,`<path d="M22 42q28-18 56 0L54 6Z" fill="#7b2fa8" ${S}/><circle cx="54" cy="7" r="5" fill="#ffd23f" ${S}/>`,`<path d="M22 40q2-28 34-28 22 4 24 26l6 8" fill="#e8304f" ${S}/><rect x="18" y="35" width="64" height="11" rx="5.5" fill="#fff" ${S}/><circle cx="87" cy="48" r="6" fill="#fff" ${S}/>`,[[27,30],[42,22],[58,22],[73,30],[22,45],[78,45]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="#3a2416" ${S}/>`).join(''),`<path d="M44 34V8q6-6 12 0v26Z" fill="#35d07f" ${S}/>`,`<path d="M26 40 20 12l20 15M74 40l6-28-20 15" fill="${H}" ${S}/>`,`<path d="M35 32C28 10 30 2 36 2s8 12 7 28M65 32c7-22 5-30-1-30s-8 12-7 28" fill="${H}" ${S}/>`,`<rect x="32" y="4" width="36" height="28" fill="${I}"/><rect x="22" y="29" width="56" height="7" rx="3" fill="${I}"/><rect x="32" y="22" width="36" height="6" fill="#e8304f"/>`,`<path d="M20 46c0-42 60-42 60 0-10-8-18-11-30-11s-20 3-30 11Z" fill="#ff8a2b" ${S}/><circle cx="15" cy="52" r="9" fill="#ff8a2b" ${S}/><circle cx="85" cy="52" r="9" fill="#ff8a2b" ${S}/>`][k];
  const extra=['',`<g fill="none" ${S}><circle cx="38" cy="54" r="11"/><circle cx="62" cy="54" r="11"/><path d="M49 54h2"/></g>`,`<path d="M25 47h50v5q-2 12-13 12-8 0-10-9h-4q-2 9-10 9-11 0-13-12Z" fill="${I}"/>`,`<g fill="#c4553d">${[[29,63],[34,67],[27,68],[71,63],[66,67],[73,68]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.8"/>`).join('')}</g>`,`<path d="M50 65q-8-6-18 1 4 7 18 2 14 5 18-2-10-7-18-1Z" fill="#5b3414" stroke="${I}" stroke-width="2"/>`,`<circle cx="28" cy="66" r="6" fill="#ff5d7a" opacity=".55"/><circle cx="72" cy="66" r="6" fill="#ff5d7a" opacity=".55"/>`,`<circle cx="50" cy="63" r="6" fill="#e8304f" ${S}/>`,`<path d="M22 46 78 50" ${S}/><path d="M53 46h18q1 15-9 15T53 46Z" fill="${I}"/>`,`<path d="M18 56a32 34 0 0 1 64 0" fill="none" stroke="#e8304f" stroke-width="5"/><rect x="12" y="50" width="11" height="19" rx="5" fill="#e8304f" ${S}/><rect x="77" y="50" width="11" height="19" rx="5" fill="#e8304f" ${S}/>`][x];
  return `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="${GRUND[g]}"/>${k==10||k==11?kopf:''}<circle cx="21" cy="58" r="6" fill="${H}" ${S}/><circle cx="79" cy="58" r="6" fill="${H}" ${S}/><path d="M22 52c0-34 56-34 56 0 0 26-10 38-28 38S22 78 22 52Z" fill="${H}" ${S}/>${augen}${x==4?mund+extra:extra.replace?((x==1||x==2||x==7)?mund+extra:extra+mund):mund}${k==10||k==11?'':kopf}</svg>`}
const el=(t,css,...k)=>{const e=document.createElement(t);if(css)e.style.cssText=css;k.forEach(x=>x!=null&&e.appendChild(typeof x=='object'?x:document.createTextNode(x)));return e};
function bildEl(code,px){const s=el('span','display:inline-block;line-height:0;vertical-align:middle;flex:none;width:'+px+'px;height:'+px+'px;background:none;padding:0;border-radius:50%');s.className='avatar';s.innerHTML=bild(code,px);return s}
function editor(code,fertig,fremd){let c=(gueltig(code)?code:zufall()).split('-').map(Number);
  const deck=el('div','position:fixed;left:0;right:0;top:0;bottom:0;z-index:20;background:#fff6da;color:#22203a;overflow:auto;padding:18px;padding-top:calc(18px + env(safe-area-inset-top))'),in_=el('div','max-width:420px;margin:0 auto'),schau=el('div','text-align:center;margin:8px 0 12px');deck.setAttribute('role','dialog');deck.setAttribute('aria-label','Profilbild bauen');
  const mal=()=>{schau.innerHTML=bild(c.join('-'),170)};
  in_.appendChild(el('h2','margin:0','Dein Profilbild'));in_.appendChild(schau);
  TEILE.forEach((t,i)=>{const kn=(z,d)=>{const b=el('button','flex:none;width:64px;min-height:48px;padding:0;margin:0;font-size:24px',z);b.type='button';b.setAttribute('aria-label',t[0]+(d>0?' weiter':' zurück'));b.onclick=()=>{c[i]=(c[i]+d+t[1])%t[1];mal()};return b};
    in_.appendChild(el('div','display:flex;align-items:center;margin-bottom:9px',kn('‹',-1),el('div','flex:1;text-align:center;font-weight:800',t[0]),kn('›',1)))});
  const z=el('button','width:100%;margin:6px 0 12px;background:#2368b4','Überrasch mich');z.type='button';z.onclick=()=>{c=zufall().split('-').map(Number);mal()};
  const f=el('button','width:100%;background:#e8304f','Fertig');f.type='button';f.onclick=()=>{document.body.removeChild(deck);const s=c.join('-');if(!fremd)ich({av:s});fertig(s)};
  in_.appendChild(z);in_.appendChild(f);deck.appendChild(in_);document.body.appendChild(deck);mal();f.focus()}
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
  const g={id:H.gid,spiel,zeit:Date.now(),runden:H.n,erg:H.players.map(p=>({s:p.pid,name:p.name,punkte:p.score,platz:1+H.players.filter(x=>x.score>p.score).length,thema:(H.log.sp[p.id]||{}).thema||{},rek:(H.log.sp[p.id]||{}).rek||{}})),duelle:H.log.duelle.filter(d=>id[d[0]]&&id[d[1]]).map(d=>[id[d[0]],id[d[1]]])};
  db.partien.push(g);if(db.partien.length>1500)db.partien.shift();sichern();melde({typ:'partie',partie:g})}
// ---------- Home Assistant: über einen Webhook, die Adresse steht nur auf diesem Handy ----------
const haUrl=()=>lies(HAK,'');
function setzeHa(u){merk(HAK,u||'');if(!u)merk(WART,[])}
const stand=()=>({spieler:Object.keys(db.spieler).map(k=>({id:k,name:db.spieler[k].name,av:db.spieler[k].av||'',auch:db.spieler[k].auch||[],seit:db.spieler[k].seit||0})),weg:db.weg,geloescht:db.geloescht});
function schick(p){const u=haUrl();if(!u||!window.fetch)return Promise.reject(Error('kein Ziel'));return fetch(u,{method:'POST',mode:'no-cors',credentials:'omit',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'payload='+encodeURIComponent(JSON.stringify(p))})}
let laeuft=false;
function melde(p){if(!haUrl())return;const w=lies(WART,[]);if(p.typ=='spieler')for(let i=w.length;i--;)if(w[i].typ=='spieler')w.splice(i,1);w.push(p);merk(WART,w);leeren()}
function leeren(){if(laeuft||!haUrl())return;const w=lies(WART,[]);if(!w.length)return;laeuft=true;const p=Object.assign({v:1},w[0],p0());schick(p).then(()=>{const n=lies(WART,[]);n.shift();merk(WART,n);laeuft=false;leeren()},()=>{laeuft=false})}
const p0=()=>stand();
const allesSenden=()=>{if(!haUrl())return 0;merk(WART,[{typ:'spieler'}].concat(db.partien.map(g=>({typ:'partie',partie:g}))));leeren();return db.partien.length};
// ---------- Pflege ----------
const geaendert=()=>{sichern();melde({typ:'spieler'})};
function umbenennen(id,name){const s=db.spieler[id],n=String(name).trim().slice(0,14);if(!s||!n)return 'Bitte einen Namen eintippen.';const o=finde(n);if(o&&o.id!=id)return o.name+' gibt es schon. Nutze „Zusammenlegen“.';if(klein(s.name)!=klein(n)&&!s.auch.some(a=>klein(a)==klein(s.name)))s.auch.push(s.name);s.auch=s.auch.filter(a=>klein(a)!=klein(n));s.name=n;geaendert();return ''}
function zusammen(von,zu){const a=db.spieler[von],b=db.spieler[zu];if(!a||!b||von==zu)return 'Das geht nicht.';if(db.partien.some(g=>g.erg.some(r=>r.s==von)&&g.erg.some(r=>r.s==zu)))return a.name+' und '+b.name+' haben schon in derselben Partie gespielt, das sind also zwei Leute.';
  db.partien.forEach(g=>{g.erg.forEach(r=>{if(r.s==von)r.s=zu});g.duelle.forEach(d=>{if(d[0]==von)d[0]=zu;if(d[1]==von)d[1]=zu})});
  [a.name].concat(a.auch||[]).forEach(n=>{if(klein(n)!=klein(b.name)&&!b.auch.some(x=>klein(x)==klein(n)))b.auch.push(n)});b.geraete=(b.geraete||[]).concat(a.geraete||[]).slice(0,6);if(!b.av)b.av=a.av;
  Object.keys(db.weg).forEach(k=>{if(db.weg[k]==von)db.weg[k]=zu});db.weg[von]=zu;delete db.spieler[von];geaendert();return ''}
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
if(haUrl())setTimeout(leeren,1500);
return{GAMES,SKILLS,get db(){return db},frisch,bild,bildEl,editor,gueltig,zufall,ich,bekannt,finde,hole,vomGeraet,notiere,fertig,umbenennen,zusammen,partieLoeschen,einlesen,auswerten,haUrl,setzeHa,allesSenden,test:()=>schick(Object.assign({v:1,typ:'test'},stand())),wartend:()=>lies(WART,[]).length,sicherung:()=>JSON.stringify(db)}
})();
