// Gemeinsamer Unterbau für Brett- und Kartenspiele: Verbindung, Lobby, Mitspieler, Siegerehrung.
// Das Handy des Gastgebers leitet das Spiel. Jeder bekommt nur seine eigenen verdeckten Karten.
function Tisch(C){
const BROKER={A:'wss://broker.emqx.io:8084/mqtt',B:'wss://broker.hivemq.com:8884/mqtt',C:'wss://test.mosquitto.org:8081/mqtt'};
const app=document.getElementById('app'),net=document.getElementById('net');
const el=(t,p,...k)=>{const e=document.createElement(t);p=p||{};Object.keys(p).forEach(x=>{if(x=='class')e.className=p[x];else if(x=='style')e.setAttribute(x,p[x]);else if(x in e)e[x]=p[x];else e.setAttribute(x,p[x])});[].concat(...k).forEach(x=>{if(x!=null&&x!=='')e.appendChild(typeof x=='object'?x:document.createTextNode(x))});return e};
const setz=(e,...k)=>{while(e.firstChild)e.removeChild(e.firstChild);[].concat(...k).forEach(x=>{if(x!=null&&x!=='')e.appendChild(typeof x=='object'?x:document.createTextNode(x))})};
const store={get(k){try{return JSON.parse(localStorage.getItem(C.key+'-'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem(C.key+'-'+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(C.key+'-'+k)}catch(e){}}};
const rnd=n=>Math.floor(Math.random()*n),text=n=>Array.from({length:n},()=>'BCDFGHJKLMNPQRSTVWXZ'[rnd(20)]).join('');
const me=store.get('me')||{id:text(10)};store.set('me',me);
const msg=t=>{net.hidden=!t;net.textContent=t||''};
let H=null,S=null,V=null,mq=null,code='',timer=0,priv={},busy=false,bild='',box=null,qrbild='';
const top_=(x,c)=>C.topic+'/'+(c||code)+'/'+x;
// ---------- Verbindung ----------
function connect(c,host){return new Promise((ok,no)=>{if(!window.mqtt)return no(Error('lib'));
  const o={clientId:C.key+text(12),reconnectPeriod:1500,connectTimeout:6000,keepalive:20,clean:true};if(host)o.will={topic:top_('h',c),payload:'0',retain:true,qos:1};
  const m=mqtt.connect(BROKER[c[0]],o);let done=false;const t=setTimeout(()=>{if(!done){m.end(true);no(Error('zeit'))}},7000);
  m.on('connect',()=>{clearTimeout(t);msg('');m.subscribe((host?[top_('c',c)]:[top_('s',c),top_('h',c),top_('p/'+me.id,c)]).concat(C.strom?[top_('z',c)]:[]),{qos:1},()=>{if(!done){done=true;mq=m;ok()}if(host){m.publish(top_('h',c),'1',{retain:true,qos:1});priv={};if(H)push()}else beitritt()})});
  m.on('close',()=>{if(done&&mq===m)msg('Verbindung weg, verbinde neu …')});m.on('error',()=>{});
  m.on('message',(tp,b)=>{if(mq&&mq!==m)return;const s=b.toString();if(/\/h$/.test(tp)){if(S)msg(s=='0'?'Gastgeber gerade nicht erreichbar …':'');return}if(!s)return;let d;try{d=JSON.parse(s)}catch(e){return}
    if(/\/z$/.test(tp)){if(C.strom&&d&&d.von!==me.id)fluss(d)}else if(host)hoere(d);else if(/\/s$/.test(tp)){if(d&&d.v===1&&Array.isArray(d.players)){S=d;zeig()}}else{V=d;zeig()}})})}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(mq&&!mq.connected)try{mq.reconnect()}catch(e){}wach()}});
const wach=()=>{try{if(S&&navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}};
// schneller Nebenkanal (z. B. Malstriche): geht direkt an alle, der Gastgeber führt mit Buch
const fluss=d=>{if(H&&H.g&&C.mitschrift)C.mitschrift(H.g,d,Date.now());C.strom(d)},stroeme=d=>{d.von=me.id;fluss(d);if(mq)mq.publish(top_('z'),JSON.stringify(d),{qos:1})};
const sende=d=>{d.id=me.id;if(H)hoere(d);else if(mq)mq.publish(top_('c'),JSON.stringify(d),{qos:1})};
const beitritt=()=>sende({t:'join',name:DBS.ich().name,av:DBS.ich().av||''});
// ---------- Gastgeber ----------
// Mitspieler: H.players spielt gerade, H.pause schaut zu. pause = will nicht, ja = hat für die nächste Partie zugesagt, weg = ausgestiegen
const leute=()=>H.players.concat(H.pause||(H.pause=[])),sammeln=()=>{const l=leute().filter(p=>!p.weg),will=l.filter(p=>!p.pause);while(will.length>C.max){const i=will.map(p=>!!p.bot).lastIndexOf(true);if(i<0)break;l.splice(l.indexOf(will[i]),1);will.splice(i,1)}H.players=will.slice(0,C.max);H.pause=l.filter(p=>H.players.indexOf(p)<0);l.forEach(p=>{p.ja=0})};
function hoere(d){if(!H||!d||typeof d.id!='string'||d.id.length>20)return;const p=leute().find(x=>x.id===d.id);
  if(d.t=='join'){if(p&&p.weg)p.weg=p.pause=0;if(!p&&leute().length<24){const l=leute(),n0=String(d.name||'').trim().slice(0,14)||'Gast';let n=n0,i=2;while(l.some(x=>x.name==n))n=n0.slice(0,12)+' '+i++;const k=DBS.finde(n0),gut=k&&!l.some(x=>x.pid==k.id||x.name==k.name),g=DBS.vomGeraet(d.id);
      H.pause.push({id:d.id,name:gut?k.name:n,pid:gut?k.id:null,sug:!gut&&g?g.id:null,av:DBS.gueltig(d.av)?d.av:(gut&&k.av)||DBS.zufall(d.id),siege:0});if(H.phase=='lobby')sammeln()}push();return}
  if(!p)return;
  if(d.t=='weg'){p.weg=1;if(H.phase=='lobby')sammeln();else H.pause=H.pause.filter(x=>x!==p);push();return}
  if(d.t=='pause'){p.pause=d.an?1:0;p.ja=d.an?0:1;if(H.phase=='lobby')sammeln();push();return}
  if(d.t=='av'&&DBS.gueltig(d.av)){p.av=d.av;push()}
  if(d.t=='bin'&&H.phase=='lobby'){const k=typeof d.pid=='string'&&DBS.hole(d.pid);if(d.pid=='neu')p.pid='neu';else if(k&&!leute().some(x=>x!==p&&(x.pid==k.id||x.name==k.name))){p.pid=k.id;p.name=k.name;if(!p.av||!d.eigen)p.av=k.av||p.av}else if(!d.pid)p.pid=null;push()}
  if(d.t=='akt'&&H.phase=='spiel'&&H.players.indexOf(p)>=0&&d.a&&typeof d.a=='object'){if(C.aktion(H.g,p.id,d.a,Date.now())){H.g.fehl[p.id]=0;weiter()}else if(!H.g)push();else{delete priv[p.id];push()}}}
function weiter(){const e=C.ende(H.g);if(e){H.phase='ende';H.erg=e;e.forEach((x,i)=>{x.platz=x.platz||i+1;const w=x.platz==1&&H.players.find(p=>p.id===x.id);if(w)w.siege=(w.siege||0)+1});melden(e)}push()}
function melden(e){const m=H.players.filter(p=>!p.bot&&!p.weg);if(m.length<2)return;const pk=id=>(e.find(x=>x.id===id)||{punkte:0}).punkte,l=m.map(p=>{p.score=pk(p.id);p.platz=(e.find(x=>x.id===p.id)||{platz:e.length}).platz;return p}),s=e.find(x=>l.some(p=>p.id===x.id));
  const X={log:{sp:{},duelle:l.length==2&&s&&l[0].platz!=l[1].platz?[[s.id,l.find(p=>p.id!==s.id).id]]:[]},n:1,players:l};try{DBS.fertig(X,C.key)}catch(f){console.error(f)}}
function start(){sammeln();if(H.players.length<C.min)return push();H.phase='spiel';H.erg=null;H.g=C.start(H.players.map(p=>({id:p.id,name:p.name,bot:!!p.bot,av:p.av})),H.opt,Date.now());H.g.fehl={};priv={};push()}
function push(){const s={v:1,code:H.code,phase:H.phase,opt:H.opt,players:H.players,pause:H.pause||[],erg:H.erg||null,g:H.g?C.offen(H.g,Date.now()):null,kenn:H.phase=='lobby'&&!H.solo?DBS.bekannt(24).filter(k=>!leute().some(p=>p.pid==k.id)).map(k=>({i:k.id,n:k.name,a:k.av||''})):undefined};
  store.set('host',{at:Date.now(),H});
  if(mq)mq.publish(top_('s'),JSON.stringify(s),{retain:true,qos:1});
  if(H.g)H.players.forEach(p=>{if(p.bot)return;const v=C.sicht?C.sicht(H.g,p.id):null;if(p.id===me.id){V=v;return}const j=JSON.stringify(v);if(v&&mq&&priv[p.id]!==j){priv[p.id]=j;mq.publish(top_('p/'+p.id),j,{retain:true,qos:1})}});
  S=JSON.parse(JSON.stringify(s));zeig()}
setInterval(()=>{if(H&&H.phase=='spiel'&&H.g.aus&&H.g.aus.length)H.g.aus.splice(0).forEach(d=>{d.von='host';d.ab=Date.now();C.strom(d);if(mq)mq.publish(top_('z'),JSON.stringify(d),{qos:1})})},100);
setInterval(()=>{if(H&&H.phase=='spiel'&&C.takt(H.g,Date.now(),id=>{const p=H.players.find(x=>x.id===id);return !p||p.bot||p.weg}))weiter()},300);
setInterval(()=>{if(!H&&S&&mq&&mq.connected&&!S.players.concat(S.pause||[]).some(p=>p.id===me.id&&!p.weg))beitritt()},2500);
// ---------- Anzeige ----------
const avEl=(p,px)=>DBS.bildEl(p&&p.av,px),link=()=>/^https?:/.test(location.protocol)?location.origin+location.pathname+'#'+code:'';
function zeig(){clearTimeout(timer);timer=setTimeout(malen,0)}
function malen(){if(!S)return;const k=S.phase=='spiel'?'spiel':JSON.stringify([S.phase,S.players,S.pause,S.opt,S.kenn,S.erg]);if(S.phase!='spiel'&&k===bild)return;const neu=k!==bild;bild=k;
  if(S.phase=='lobby'){app.className='';box=null;lobby()}else if(S.phase=='ende'){app.className='';box=null;ende()}
  else{if(neu||!box){app.className='tisch';box=el('div',{class:'box'});rand=el('div',{class:'zuschauer'});setz(app,box,rand);scrollTo(0,0)}zuschauer();const ich=S.players.find(p=>p.id===me.id);C.zeichne(box,{g:S.g,v:ich?V:null,ich:ich?me.id:null,p:id=>S.players.find(x=>x.id===id)||{name:'?'},alle:S.players,opt:S.opt,tu:a=>{sende({t:'akt',a})},strom:stroeme,el,setz,avEl})}}
const BOTS=['Robo','Blechi','Schrauber','Zahnrad','Bolzen','Funki','Piepsi','Kurbel','Dynamo','Knirps','Sprosse','Antenne'],bot=()=>{const n=BOTS.filter(x=>!H.players.some(y=>y.name==x))[0];H.players.push({id:'bot'+text(6),name:n,bot:true,av:DBS.zufall(n),siege:0})};
// ---------- Mitmachen, Pause, Aussteigen ----------
let rand=null;const ichBin=()=>S.players.concat(S.pause||[]).find(x=>x.id===me.id),pause=an=>sende({t:'pause',an}),andere=()=>S.players.concat(S.pause||[]).some(x=>!x.bot&&!x.weg&&x.id!==me.id);
function zuschauer(){const p=(S.pause||[]).find(x=>x.id===me.id),k=p?p.pause?'p':'d':'';if(rand.k===k)return;rand.k=k;setz(rand,p?[el('p',{role:'status'},p.pause?'Du machst Pause und schaust zu.':'Du schaust zu und bist bei der nächsten Partie dabei.'),el('div',{class:'row'},el('button',{class:p.pause?'red':'plain',onclick(){pause(!p.pause)}},p.pause?'Nächstes Mal mit':'Doch Pause'),H?'':el('button',{class:'plain',onclick:raus},'Aussteigen'))]:'')}
// Auswahl nach der Partie
function wahl(){const p=ichBin();if(!p)return'';return el('div',{class:'card wahlbox'},el('p',{class:'big',role:'status'},p.pause?'Du machst Pause.':p.ja?'Du bist dabei! Gleich geht’s los …':'Spielst du nochmal mit?'),p.ja?'':el('button',{class:'red',onclick(){pause(false)}},p.pause?'Wieder mitspielen':'Nächste Runde'),el('div',{class:'row'},p.pause?'':el('button',{class:'plain',onclick(){pause(true)}},'Pause'),el('button',{class:'plain',onclick:raus},'Aussteigen')))}
const namen=l=>l.map(x=>x.name).join(', ');
function wer(){const l=S.players.concat(S.pause||[]).filter(x=>!x.bot&&x.id!==me.id),t=[['Dabei: ',l.filter(x=>x.ja&&!x.weg)],['Noch offen: ',l.filter(x=>!x.ja&&!x.pause&&!x.weg)],['Pause: ',l.filter(x=>x.pause&&!x.weg)],['Ausgestiegen: ',l.filter(x=>x.weg)]].filter(x=>x[1].length);return t.length?el('div',{class:'card'},t.map(x=>el('p',{},el('b',{},x[0]),namen(x[1])))):''}
function lobby(){const l=S.players,p=l.find(x=>x.id===me.id),k=[];if(H&&!qrbild&&link()&&window.qrcode)try{const q=qrcode(0,'M');q.addData(link());q.make();qrbild=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}
  k.push(el('h2',{},H?'Lass die anderen rein':p?'Du bist dabei!':ichBin()?ichBin().pause?'Du machst Pause':'Gerade ist alles voll':'Gleich geht’s rein …'));const solo=H&&H.solo;if(solo)k[0]=el('h2',{},'Allein spielen');const karte=el('div',{class:'card'},solo?el('p',{},'Zum Üben und Testen. Zählt nicht für die Statistik.'):el('div',{class:'code'},code));if(H&&!solo){const q=el('div',{id:'qr'});q.innerHTML=qrbild;karte.appendChild(q);if(link())karte.appendChild(el('button',{class:'plain',onclick(){const b=this,u=link();if(navigator.share)navigator.share({title:C.titel,url:u}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>{b.textContent='Kopiert!'},()=>{b.textContent=u});else b.textContent=u}},'Link teilen'))}k.push(karte);
  k.push(el('p',{},l.length+' von höchstens '+C.max+' dabei'+(H?'. Zum Entfernen antippen.':'')),el('div',{class:'reihe'},l.map(x=>H&&x.id!==me.id?el('button',{class:'steht',type:'button','aria-label':x.name+' entfernen',onclick(){H.players=H.players.filter(y=>y.id!==x.id);push()}},FIG.lebendig(x.av,132),x.name+' ×'):el('span',{class:'steht'},FIG.lebendig(x.av,132),x.name))));
  if((S.pause||[]).length)k.push(el('p',{},el('b',{},'Schaut zu: '),namen(S.pause)));
  if(p&&!solo)k.push(werBin(p));
  if(H){k.push(el('button',{class:'plain',disabled:l.length>=C.max,onclick(){bot();push()}},'Computergegner dazu'));
    C.optionen.forEach(o=>k.push(el('p',{},o.frage),el('div',{class:'row'},o.werte.map(w=>el('button',{class:H.opt[o.k]===w[0]?'':'plain','aria-pressed':H.opt[o.k]===w[0],onclick(){H.opt[o.k]=w[0];push()}},w[1])))));
    k.push(el('button',{class:'red',disabled:l.length<C.min,onclick:start},l.length<C.min?'Es fehlt noch jemand':'Spiel starten'))}
  else k.push(el('p',{class:'big',style:'font-size:21px;text-align:center'},'Warten auf den Start …'));
  if(!solo&&ichBin()&&(!H||andere()||ichBin().pause))k.push(el('button',{class:ichBin().pause?'red':'plain',onclick(){pause(!ichBin().pause)}},ichBin().pause?'Wieder mitspielen':H?'Selbst Pause machen':'Pause machen'));
  k.push(el('button',{class:'plain',onclick:raus},H||solo?'Zum Anfang':'Aussteigen'));setz(app,k)}
function werBin(p){const kenn=(S.kenn||[]).filter(x=>x&&typeof x.n=='string').slice(0,24),bin=pid=>sende({t:'bin',pid,eigen:!!DBS.ich().av});const kids=[el('div',{class:'wahlen'},el('button',{class:'plain wahl',onclick(){DBS.editor(p.av,av=>sende({t:'av',av}))}},avEl(p,44),'Figur ändern'))];
  const l=kenn.slice().sort((a,b)=>(b.i===p.sug)-(a.i===p.sug)),erst=l[0]&&l[0].i===p.sug;
  if(p.pid&&p.pid!='neu')kids.push(el('p',{},'Erkannt als '+p.name+'. Deine Statistik läuft weiter.'),el('button',{class:'plain wahl',onclick(){bin('')}},'Das bin ich nicht'));
  else if(p.pid!='neu'&&l.length)kids.push(el('p',{style:'font-weight:800'},erst?l[0].n+' gibt es schon, bist du das?':'Schon mal mitgespielt? Dann tippe deinen Namen an:'),el('div',{class:'wahlen'},l.map(x=>el('button',{class:'plain wahl',onclick(){DBS.ich({name:x.n});bin(x.i)}},DBS.bildEl(x.a,34),x.n))),el('button',{class:'plain wahl',onclick(){bin('neu')}},'Nein, ich bin neu'));
  return el('div',{class:'card'},kids)}
function ende(){const solo=H&&H.solo,n=S.players.concat(S.pause||[]).filter(x=>!x.pause&&!x.weg).length,e=S.erg||[],P=id=>S.players.find(x=>x.id===id)||{name:'?'},w=P(e[0]&&e[0].id);
  setz(app,el('div',{class:'podest'},[1,0,2].filter(i=>e[i]).map(i=>{const p=P(e[i].id);return el('div',{class:'platz p'+i},FIG.lebendig(FIG.mitPose(p.av,i?0:3),i?130:200),el('b',{},(e[i].platz||i+1)+'.'))})),el('h2',{style:'text-align:center;font-size:40px'},(l=>l.length>2?'Gleichstand auf Platz 1!':l.length>1?l.sort((a,b)=>(b=='Du')-(a=='Du')).join(' und ')+(l[0]=='Du'?' gewinnt!':' gewinnen!'):w.id===me.id?'Du gewinnst!':w.name+' gewinnt!')(e.filter((x,i)=>(x.platz||i+1)==1).map(x=>x.id===me.id?'Du':P(x.id).name))),
    el('div',{class:'tab'},e.map((x,i)=>{const p=P(x.id);return el('div',{class:x.id===me.id?'me':''},el('b',{},(x.platz||i+1)+'.'),avEl(p,38),el('span',{},p.name,el('small',{},x.text||'')),el('b',{},(p.siege||0)+(p.siege==1?' Sieg':' Siege')))})),el('div',{class:'grow'}),
    H?[solo?'':wer(),el('button',{class:'red',disabled:n<C.min,onclick:start},n<C.min?'Es fehlt noch jemand':solo||n==S.players.length&&!(S.pause||[]).length?'Nochmal spielen':'Nochmal spielen (zu '+['','eins','zweit','dritt','viert','fünft','sechst','siebt','acht','neunt','zehnt','elft','zwölft'][Math.min(n,C.max)]+')'),!solo&&andere()?el('button',{class:'plain',onclick(){pause(!ichBin().pause)}},ichBin().pause?'Selbst wieder mitspielen':'Selbst Pause machen'):'']:wahl(),H?el('button',{class:'plain',onclick(){H.phase='lobby';H.g=null;sammeln();push()}},'Mitspieler ändern'):'',H&&!H.solo?el('a',{class:'stat',href:'statistik.html'},'Statistik ansehen'):'',H?el('button',{class:'plain',onclick:raus},!solo&&andere()?'Spiel für alle beenden':'Zum Anfang'):'')}
function raus(){if(!H&&mq&&S)sende({t:'weg'});if(H&&mq){leute().forEach(p=>mq.publish(top_('p/'+p.id),'',{retain:true}));mq.publish(top_('s'),'',{retain:true});mq.publish(top_('h'),'',{retain:true})}store.del('host');if(mq)mq.end();mq=H=S=V=null;code='';bild='';qrbild='';box=null;try{history.replaceState(null,'','#')}catch(e){}msg('');home()}
function home(err){busy=false;app.className='';DBS.frisch();const hc=(location.hash.slice(1).toUpperCase().match(/^[ABC][A-Z]{4}$/)||[''])[0],hm=!!hc&&/[?&]host\b/.test(location.search);
  const name=el('input',{id:'name',maxLength:14,value:DBS.ich().name||'',autocomplete:'off',placeholder:'Spitzname'}),c=el('input',{id:'code',maxLength:5,value:hc,autocomplete:'off',autocapitalize:'characters',spellcheck:false,placeholder:'z. B. AKRTX'}),info=el('p',{role:'alert',style:'font-weight:800'},err||'');
  const ib=el('button',{class:'wahl plain',type:'button',style:'padding:5px;margin:0 10px 0 0;background:none;box-shadow:none','aria-label':'Figur bauen',onclick(){DBS.editor(DBS.ich().av,malIch)}}),malIch=()=>setz(ib,DBS.bildEl(DBS.ich().av,72));malIch();
  const bereit=()=>{if(busy)return false;const n=name.value.trim();if(!n){info.textContent='Erst einen Namen eintippen.';name.focus();return false}DBS.ich({name:n});busy=true;info.textContent='Verbinde …';return true};
  const kein='Keine Verbindung. Internet prüfen und nochmal versuchen.';
  const mit=()=>{const x=c.value.trim().toUpperCase();if(!/^[ABC][A-Z]{4}$/.test(x)){info.textContent='Der Code hat fünf Buchstaben.';return c.focus()}if(!bereit())return;code=x;connect(x,false).then(()=>{wach();setTimeout(()=>{if(!S&&mq){mq.end(true);mq=null;home('Die Runde ist noch nicht offen. Gleich nochmal auf „Mitspielen“ tippen.')}},7000)},()=>home(kein))};
  const auf=()=>{if(!bereit())return;const l=(hm?[hc]:[]).concat(['A','B','C'].map(b=>b+text(4)));const n=()=>{if(!l.length)return home(kein);const x=l.shift();connect(x,true).then(()=>{code=x;const opt={};C.optionen.forEach(o=>opt[o.k]=o.std);H={code:x,phase:'lobby',players:[],opt,g:null,erg:null};try{history.replaceState(null,'','#'+x)}catch(e){}beitritt();wach()},n)};n()};
  const allein=()=>{if(!bereit())return;code='';const opt={};C.optionen.forEach(o=>opt[o.k]=o.std);H={solo:true,code:'',phase:'lobby',players:[],opt,g:null,erg:null};beitritt();for(let i=1;i<Math.min(4,C.max);i++)bot();push();wach()};
  const art=el('div');art.innerHTML=C.art;FIG.fuelle(art);
  setz(app,el('h1',{},C.titel),art,el('p',{},C.text),el('div',{class:'wahlen'},ib,el('label',{style:'flex:1'},'Dein Name',name)),info,
    el('form',{class:'card',onsubmit(e){e.preventDefault();mit()}},el('label',{},'Spielcode',c),el('button',{class:hc&&!hm?'red':''},'Mitspielen')),el('button',{class:hc&&!hm?'plain':'red',onclick:auf},hm?'Runde '+hc+' eröffnen':'Neues Spiel eröffnen'),el('button',{class:'plain',onclick:allein},'Allein spielen'),el('details',{class:'card'},el('summary',{},'So geht’s'),C.regeln.map(r=>el('p',{},r))),el('a',{class:'stat',href:'./'},'Zurück zu den Spielen'))}
const alt=store.get('host');
if(alt&&alt.H&&Date.now()-alt.at<3*36e5&&location.hash.slice(1)===alt.H.code){setz(app,el('h2',{},'Spiel wird fortgesetzt …'));code=alt.H.code;connect(code,true).then(()=>{H=alt.H;if(H.g&&C.wieder)C.wieder(H.g,Date.now());push();wach()},()=>home('Keine Verbindung. Seite neu laden, um das Spiel fortzusetzen.'))}else home()}
