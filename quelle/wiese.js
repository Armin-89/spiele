// Startseite: Die Figuren laufen frei auf der Wiese herum. Jede wird einzeln gezeichnet und dann als Bild bewegt.
var WIESE=(function(){
// Beine nachträglich an Hüftgelenke hängen: alles, was schmal ist und unter der Hüfte links oder rechts sitzt
function beine(f){if(f.gelenk)return f.gelenk;const g=[-1,1].map(s=>{const q=new THREE.Group();q.position.set(s*.135,.9,0);return q}),T=THREE;
  f.G.children.slice().forEach(n=>{if(n===f.kopf||(f.A&&(n===f.A[1].s||n===f.A[-1].s)))return;let x=0,ok=false;if(n.isMesh){n.geometry.computeBoundingBox();const b=n.geometry.boundingBox,y=n.position.y;x=(b.min.x+b.max.x)/2+n.position.x;ok=b.max.y+y<1.12&&b.max.x-b.min.x<.42&&Math.abs(x)>.07}else{x=n.position.x;ok=n.position.y<.2&&Math.abs(x)>.05}
    if(ok){const i=x<0?0:1,q=g[i];f.G.remove(n);n.position.x-=q.position.x;n.position.y-=q.position.y;q.add(n)}});
  g.forEach(q=>f.G.add(q));return f.gelenk=g}
const winkel=(a,b,k)=>{let d=(b-a)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;return a+d*k},rnd=(a,b)=>a+Math.random()*(b-a);
return function(feld,liste,waehle,kaputt){let lauf=true,W=0,H=0,oben=0,gross=0,letzt=0,takt=0,kosten=8,nr=0,zug=0;const L=[];
  if(FIG._max)FIG._max(Math.max(10,Math.min(26,liste.length+3)));
  liste.forEach((x,i)=>{const b=document.createElement('button'),z=document.createElement('canvas'),n=document.createElement('span');b.type='button';b.className='wi';n.className='n';n.textContent=x.n;b.appendChild(z);b.appendChild(n);b.onclick=e=>{e.stopPropagation();waehle(x)};feld.appendChild(b);
    L.push({b,z,n,c:FIG.gueltig(x.a)?x.a:FIG.zufall(x.n),i,x:0,y:0,zx:null,zy:0,v:0,dr:-.16,ph:Math.random()*6,wart:rnd(.5,3),tut:'',seit:0,da:false,neu:true})});
  function masse(){const w=feld.clientWidth,h=feld.clientHeight;if(!w||!h||(w==W&&h==H))return;const erst=!W,ow=W,oh=H;W=w;H=h;const r=feld.getBoundingClientRect(),p=feld.parentNode.getBoundingClientRect();oben=Math.max(.2*h,p.height*.47-(r.top-p.top));const n=L.length;gross=Math.round(Math.max(120,Math.min(h*.5,w*.62,n<3?260:n<5?225:n<8?190:n<13?148:128)));
    const d=Math.min(2,window.devicePixelRatio||1),hh=Math.min(460,Math.round(gross*d));L.forEach(f=>{f.pw=Math.round(hh*.75);f.phh=hh;f.z.style.width=gross*.75+'px';f.z.style.height=gross+'px';f.z.style.margin='0 '+-gross*.165+'px';f.b.style.width=gross*.42+'px';f.neu=true});
    if(erst)L.forEach((f,i)=>{const sp=Math.min(n,Math.max(2,Math.floor(w/(gross*.52)))),re=Math.ceil(n/sp),q=Math.floor(i/sp),inR=q==re-1?n-q*sp:sp;f.x=w*((i%sp)+.5)/inR+rnd(-8,8);f.y=grenzY((re<2?.45:.08+.84*q/(re-1)))+rnd(-8,8);klemm(f)});else L.forEach(f=>{f.x*=w/ow;f.y*=h/oh;f.zx=null;klemm(f)})}
  const unten=()=>H-34,grenzY=t=>oben+10+(unten()-oben-10)*t,tiefe=y=>.62+.38*Math.max(0,Math.min(1,(y-oben)/(unten()-oben))),klemm=f=>{const m=gross*.24*tiefe(f.y);f.x=Math.max(m,Math.min(W-m,f.x));f.y=Math.max(oben+6,Math.min(unten(),f.y))};
  // freien Platz suchen
  function wohin(f){let b=null,bw=-1;for(let k=0;k<8;k++){const x=rnd(.12,.88)*W,y=grenzY(Math.random()),a=Math.min(...L.map(q=>q===f?999:Math.hypot(q.x-x,(q.y-y)*1.8)),200)-Math.hypot(x-f.x,y-f.y)*.15;if(a>bw){bw=a;b=[x,y]}}if(b){f.zx=b[0];f.zy=b[1];f.v=1}}
  const tun=(f,was,d)=>{f.tut=was;f.seit=0;f.wart=d};
  function schritt(f,dt){f.seit+=dt;if(f.zx==null){f.wart-=dt;if(f.wart<=0){const laufend=L.filter(q=>q.zx!=null).length,r=Math.random();if(r<.68&&laufend<Math.max(2,Math.min(4,Math.ceil(L.length*.5))))wohin(f),f.tut='';else if(r<.84)tun(f,'wink',2.2);else if(r<.92)tun(f,'huepf',1.5);else tun(f,'',rnd(1.5,4))}f.ziel=-.16;return}
    const dx=f.zx-f.x,dy=f.zy-f.y,e=Math.hypot(dx,dy),s=tiefe(f.y),v=gross*.34*s*f.v;if(e<v*dt+2){f.zx=null;const nah=L.filter(q=>q!==f&&Math.hypot(q.x-f.x,q.y-f.y)<gross*.75)[0];if(f.v>1)tun(f,'huepf',1.6);else if(nah&&Math.random()<.6){tun(f,'wink',2.2);if(nah.zx==null)tun(nah,'wink',2.4)}else tun(f,'',rnd(1,4.5));return}
    let wx=dx/e*v,wy=dy/e*v*.8;L.forEach(q=>{if(q===f)return;const ax=f.x-q.x,ay=(f.y-q.y)*1.8,a=Math.hypot(ax,ay)||1,m=gross*.42;if(a<m){const k=(1-a/m)*v*1.1;wx+=ax/a*k+(-ay/a)*k*.6;wy+=(ay/a*k+ax/a*k*.6)*.6}});
    f.x+=wx*dt;f.y+=wy*dt;klemm(f);f.fest=(f.fest||0)+dt;if(f.fest>9){f.zx=null;f.fest=0;f.wart=rnd(.5,2)}f.ph+=Math.hypot(wx,wy)*dt/(gross*s*(f.v>1?.62:.44))*6.2832;f.ziel=Math.atan2(wx,wy*1.5)}
  function mal(f,t){const geht=f.zx!=null,a=performance.now();FIG._knips(f.z,f.c,'ganz',f.pw,f.phh,{t:t+f.i*1.7,dreh:f.dr,vor(q){const g=beine(q),A=q.A,s=Math.sin(f.ph),w=f.v>1?1.5:1;
      if(geht){g[0].rotation.x=-s*.52*w;g[1].rotation.x=s*.52*w;q.G.position.y=Math.abs(Math.cos(f.ph))*.045*w;q.G.rotation.x=.05*w;[[-1,s],[1,-s]].forEach(z=>{A[z[0]].s.rotation.set(-z[1]*.5*w-.05,0,z[0]*.16);A[z[0]].e.rotation.set(f.v>1?-1.3:-.35-Math.max(0,z[1])*.3,0,0)})}
      else if(f.tut=='wink'){A[1].s.rotation.set(-.12,0,2.05);A[1].e.rotation.set(-.12,0,.72+Math.sin(t*9)*.32)}
      else if(f.tut=='huepf'){const h=Math.abs(Math.sin(f.seit*6));q.G.position.y=h*.2;[-1,1].forEach(z=>{A[z].s.rotation.set(-.1,0,z*(2.3+h*.35));A[z].e.rotation.set(-.1,0,z*.12)});g[0].rotation.x=h*.18;g[1].rotation.x=-h*.12}
    },nach(q){q.gelenk.forEach(z=>{z.rotation.x=0});q.G.position.y=0;q.G.rotation.x=0}});kosten+=(Math.min(80,performance.now()-a)-kosten)*.1;f.neu=false;if(!f.da){f.da=true;kosten=Math.min(kosten,12);f.b.classList.add('da')}}
  function bild(jetzt){if(!lauf)return;if(!document.body.contains(feld)){lauf=false;return}requestAnimationFrame(bild);if(FIG.kaputt){lauf=false;return kaputt()}if(document.hidden||!feld.clientWidth||document.querySelector('.fe')){letzt=jetzt;return}masse();if(!W)return;const dt=Math.min(.05,(jetzt-letzt)/1000||0);letzt=jetzt;const t=jetzt/1000%1e4;
    L.forEach(f=>{if(f.da)schritt(f,dt);f.dr=winkel(f.dr,f.ziel==null?-.16:f.ziel,Math.min(1,dt*7));const s=tiefe(f.y);f.b.style.transform='translate('+(f.x-gross*.21).toFixed(1)+'px,'+(f.y-gross*.955).toFixed(1)+'px) scale('+s.toFixed(3)+')';f.b.style.zIndex=Math.round(f.y)});
    if(!FIG.da)return;
    // Zeichnen kostet Zeit: je Bild nur so viele Figuren, wie das Handy schafft; laufende haben Vorrang
    const frei=L.filter(f=>!f.da)[0];if(frei)return mal(frei,t);zug++;let zeit=11,o=L.slice().sort((a,b)=>(a.z0||0)-(b.z0||0)),k=0;const gew=f=>f.neu?-999:(f.z0||0)-(f.zx!=null||f.tut?6:0);o.sort((a,b)=>gew(a)-gew(b));for(const f of o){const alt=zug-(f.z0||0),eil=f.zx!=null||f.tut||Math.abs(f.dr+.16)>.05;if(!f.neu&&alt<(eil?2:5))continue;if(k&&k*kosten>zeit)break;mal(f,t);f.z0=zug;k++}}
  // auf die Wiese tippen: alle rennen hin
  const ruf=e=>{if(e.target!==feld||!W)return;const r=feld.getBoundingClientRect(),x=e.clientX-r.left,y=Math.max(oben+20,e.clientY-r.top),n=L.length;L.slice().sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).forEach((f,i)=>{const w=i*2.4,m=gross*.30*Math.sqrt(i);f.zx=Math.max(gross*.2,Math.min(W-gross*.2,x+Math.cos(w)*m));f.zy=Math.max(oben+8,Math.min(unten(),y+Math.sin(w)*m*.6));f.v=2.1;f.fest=0;f.tut=''})};feld.addEventListener('click',ruf);
  FIG.hole3();requestAnimationFrame(bild);
  return{ende(){lauf=false;feld.removeEventListener('click',ruf)},L}}})();
