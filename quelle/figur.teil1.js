// Spielfiguren mit ganzem Körper: Baukasten, 3D-Zeichnung und Editor. Eine Figur ist nur eine Zahlenreihe, es werden nie Fotos verschickt.
var FIG=(function(){
const HAUT=['#ffdfcb','#f8cdab','#eeb68c','#dd9d6c','#c4824c','#a3683b','#7d4c2c','#563421','#ffd84a','#86d472','#84bfff','#c79cf2'];
const HAAR=['#1b1512','#3a2414','#5f3b1e','#8b6035','#b88e4f','#e6c26c','#bd571d','#8c2a18','#8d8d92','#ebe8e1','#ff70b0','#3b7cff','#3ccc68','#8a50e0'];
const AUGE=['#5b3216','#2b1a10','#8a6a2c','#4c8a3c','#2c66c0','#5fb2e8','#7f8b96','#c07a1c'];
const STOFF=['#f7f6f2','#c3c7cf','#555b66','#1d1e24','#d92b3c','#f27a1f','#f8c62c','#4cae48','#12867c','#54bdf0','#2a61d8','#1f2c5c','#7a3fc4','#f57fb4','#7b4b2b','#dcc49b'];
const GRUND=['#ffc928','#ff9ec7','#62d6ff','#7be08a','#ff8a5b','#b79bff','#3b3760','#e8506a'];
// Reihenfolge nie ändern, sie steckt in gespeicherten Figuren
const T=[['g','Größe',5],['f','Figur',6],['h','Hautfarbe',12,HAUT],['k','Gesichtsform',6],['r','Frisur',22],['rf','Haarfarbe',14,HAAR],['a','Augen',10],['af','Augenfarbe',8,AUGE],['ag','Augengröße',3],['ab','Augenabstand',3],['b','Augenbrauen',8],['n','Nase',8],['m','Mund',10],['bt','Bart',8],['br','Brille',7],['x','Besonderes',8],['hu','Kopfbedeckung',15],['huf','Farbe der Kopfbedeckung',16,STOFF],['o','Oberteil',11],['of','Farbe des Oberteils',16,STOFF],['mo','Motiv',12],['ho','Hose oder Rock',5],['hof','Farbe der Hose',16,STOFF],['s','Schuhe',5],['sf','Farbe der Schuhe',16,STOFF],['z','Zubehör',6],['zf','Farbe des Zubehörs',16,STOFF],['p','Haltung',5],['bg','Hintergrund',8,GRUND]];
const IDX={};T.forEach((t,i)=>IDX[t[0]]=i);
const ALTN=[8,9,8,8,14,9];
const alt=s=>typeof s=='string'&&/^\d{1,2}(-\d{1,2}){5}$/.test(s)&&s.split('-').every((x,i)=>+x<ALTN[i]);
const neu=s=>typeof s=='string'&&s.length<100&&/^F(-\d{1,2})+$/.test(s)&&s.split('-').length==T.length+1&&s.split('-').slice(1).every((x,i)=>+x<T[i][2]);
const gueltig=s=>neu(s)||alt(s);
const code=o=>'F-'+T.map(t=>o[t[0]]||0).join('-');
const wahl=l=>l[Math.floor(Math.random()*l.length)];
// saat: gleiche Eingabe, gleiche Figur
function zufall(saat){let h=2166136261;const s=saat==null?String(Math.random()):String(saat);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
  const r=n=>{h=Math.imul(h^(h>>>15),2246822519)+0x9e3779b9|0;return((h^(h>>>13))>>>0)%n},v=(...l)=>l[r(l.length)];
  const frau=r(2),o={g:1+r(4),f:frau?v(0,2,4,2,3):v(0,1,5,3,1),h:r(6),k:r(6),r:frau?v(8,9,10,11,12,13,14,15,16,6):v(1,2,3,4,5,6,7,2,3,19),rf:r(9),a:frau?v(0,1,2,5,5):v(0,1,2,3,9),af:r(8),ag:1,ab:1,b:frau?v(1,3,0):v(0,2,6,3),n:r(6),m:v(0,1,2,4,1,frau?5:3),bt:frau?0:v(0,0,0,1,2,4,5),br:v(0,0,0,0,1,2,3),x:v(0,0,0,1,2),hu:v(0,0,0,0,0,1,3,4),huf:r(16),o:frau?v(0,1,2,5,7,3,10):v(0,1,2,3,4,6,10),of:v(0,4,5,6,7,8,9,10,12,13),mo:v(0,0,0,1,2,3,4,6,9),ho:frau?v(0,1,2,4):v(0,0,1,3),hof:v(1,2,3,10,11,14,15),s:v(0,0,1,3,4),sf:v(0,2,3,4,10,14),z:v(0,0,0,0,1,3),zf:r(16),p:v(0,0,1,2),bg:r(8)};return code(o)}
// Profilbilder der ersten Fassung werden in eine passende Figur übersetzt
function lies(c){const o={};if(neu(c)){c.split('-').slice(1).forEach((x,i)=>o[T[i][0]]=+x);return o}
  if(!alt(c))return null;const[g,h,a,m,k,x]=c.split('-').map(Number);const z=lies(zufall('alt'+c));
  z.bg=g;z.h=[1,3,4,6,8,9,10,11,2][h];z.a=[0,1,6,3,8,1,1,9][a];z.m=[0,2,3,9,2,7,8,4][m];z.br=x==1?1:x==2?3:x==7?6:0;z.bt=x==4?2:0;z.x=x==3?1:x==5?2:x==6?5:0;
  z.hu=[0,0,0,0,1,6,8,9,0,0,13,14,12,0][k];if(k==1){z.r=2;z.rf=2}if(k==2){z.r=11;z.rf=5}if(k==3){z.r=5;z.rf=7}if(k==4)z.huf=10;if(k==8){z.r=6;z.rf=1}if(k==9){z.r=17;z.rf=12}if(k==13){z.r=7;z.rf=6}if(x==8){z.hu=7;z.huf=4}return z}
const besser=c=>neu(c)?c:alt(c)?code(lies(c)):zufall();

// ---------- 3D ----------
let R=null,laedt=0,kaputt=false;const BREIT=720,HOCH=960;
const L={};// Zwischenspeicher
function hole3(){if(window.THREE){bereit();return}if(laedt||kaputt)return;laedt=1;
  const u=['https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js','https://unpkg.com/three@0.128.0/build/three.min.js'];
  (function los(){const s=document.createElement('script');s.src=u.shift();s.onload=bereit;s.onerror=()=>{if(u.length)los();else{kaputt=true;leeren()}};document.head.appendChild(s)})()}
function bereit(){if(!R&&!kaputt)try{aufbau()}catch(e){kaputt=true;if(window.console)console.warn('3D geht hier nicht',e)}leeren()}
function aufbau(){const c=document.createElement('canvas');c.width=BREIT;c.height=HOCH;
  const r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true});r.setPixelRatio(1);r.setSize(BREIT,HOCH,false);r.outputEncoding=THREE.sRGBEncoding;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.setScissorTest(true);
  const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xffffff,0xa8938a,.66));
  const k=new THREE.DirectionalLight(0xfff3e2,.70);k.position.set(1.7,4.6,4.2);k.target.position.set(0,1.5,0);k.castShadow=true;k.shadow.mapSize.set(1024,1024);const q=k.shadow.camera;q.left=-1.6;q.right=1.6;q.top=2;q.bottom=-2;q.near=1;q.far=11;k.shadow.bias=-.0012;k.shadow.normalBias=.022;k.shadow.radius=3;s.add(k,k.target);
  const f=new THREE.DirectionalLight(0xcfe0ff,.26);f.position.set(-3.5,2,2);s.add(f);const h=new THREE.DirectionalLight(0xffffff,.32);h.position.set(-1.5,3.5,-4);s.add(h);
  R={r,s,c,cam:new THREE.PerspectiveCamera(22,1,.1,60),fig:{},reihe:[]}}
const klemm=(x,a,b)=>Math.max(a,Math.min(b,x)),sm=(a,b,x)=>{const t=klemm((x-a)/(b-a),0,1);return t*t*(3-2*t)},misch=(a,b,t)=>a+(b-a)*t;
const dunkel=(hex,f)=>{const n=parseInt(hex.slice(1),16),g=i=>klemm(Math.round((n>>i&255)*f),0,255);return'#'+(1<<24|g(16)<<16|g(8)<<8|g(0)).toString(16).slice(1)};
const mischf=(a,b,t)=>{const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16),g=i=>Math.round(misch(x>>i&255,y>>i&255,t));return'#'+(1<<24|g(16)<<16|g(8)<<8|g(0)).toString(16).slice(1)};
const hell=hex=>{const n=parseInt(hex.slice(1),16);return((n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
function mat(f,o){const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.72,metalness:0},o||{}));if(f)m.color.set(f).convertSRGBToLinear();return m}
const tex=(w,h,mal)=>{const c=document.createElement('canvas');c.width=w;c.height=h;mal(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t};
function netz(g,m,p,x,y,z){const n=new THREE.Mesh(g,m);n.castShadow=n.receiveShadow=true;if(x!=null)n.position.set(x,y,z);p.add(n);return n}
// Fläche aus Ringen: ringe(v)->[mitte, achseA, achseB]
function haut(nu,nv,f){const p=[],uv=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=f(i/nu,j/nv);p.push(q[0],q[1],q[2]);uv.push(i/nu,j/nv)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;ix.push(a,a+1,b,b,a+1,b+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  // Naht glätten
  const n=g.attributes.normal;for(let j=0;j<=nv;j++){const a=j*(nu+1),b=a+nu,s=Math.abs(p[a*3]-p[b*3])+Math.abs(p[a*3+1]-p[b*3+1])+Math.abs(p[a*3+2]-p[b*3+2]);if(s<1e-5){const v=new THREE.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}}return g}
// Rumpfform: Ringe [y, halbe Breite, halbe Tiefe, z], von unten nach oben, geglättet
function rumpf(r,nu,nv){const n=r.length-1,at=(k,t)=>{const x=t*n,i=Math.min(n-1,Math.floor(x)),f=x-i,a=r[Math.max(0,i-1)][k]||0,b=r[i][k]||0,c=r[i+1][k]||0,d=r[Math.min(n,i+2)][k]||0;return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))};
  return haut(nu||36,nv||28,(u,v)=>{const a=(u-.5)*2*Math.PI,s=Math.sin(a),c=Math.cos(a),e=.86,rx=Math.max(0,at(1,v)),rz=Math.max(0,at(2,v));return[rx*Math.sign(s)*Math.pow(Math.abs(s),e),at(0,v),(at(3,v)||0)+rz*Math.sign(c)*Math.pow(Math.abs(c),e)]})}
// Schlauch entlang von Punkten mit Radius je Stelle, runde Enden
function schlauch(pkt,rad,o){o=o||{};const k=new THREE.CatmullRomCurve3(pkt.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),nv=o.nv||18,nu=o.nu||14,fl=o.flach||1;let nrm=null;const F=[];
  for(let j=0;j<=nv;j++){const t=j/nv,tg=k.getTangent(t);if(!nrm){nrm=new THREE.Vector3(o.n?o.n[0]:0,o.n?o.n[1]:0,o.n?o.n[2]:1);if(Math.abs(nrm.dot(tg))>.95)nrm.set(1,0,0)}nrm.sub(tg.clone().multiplyScalar(nrm.dot(tg))).normalize();F.push([k.getPoint(t),nrm.clone(),tg.clone().cross(nrm),tg])}
  const R_=t=>{const n=rad.length-1,x=t*n,i=Math.min(n-1,Math.floor(x));return misch(rad[i],rad[i+1],sm(0,1,x-i)*.5+(x-i)*.5)};
  const ex=o.spitz?0:4;return haut(nu,nv+ex*2,(u,v)=>{let j=v*(nv+ex*2)-ex,off=0,sc=1;if(j<0){const w=-j/ex*Math.PI/2;off=-Math.sin(w);sc=Math.cos(w);j=0}else if(j>nv){const w=(j-nv)/ex*Math.PI/2;off=Math.sin(w);sc=Math.cos(w);j=nv}
    const f=F[Math.round(j)],r=R_(Math.round(j)/nv),a=u*2*Math.PI,x=Math.cos(a)*r*sc*fl,y=Math.sin(a)*r*sc;return[f[0].x+f[1].x*x+f[2].x*y+f[3].x*off*r,f[0].y+f[1].y*x+f[2].y*y+f[3].y*off*r,f[0].z+f[1].z*x+f[2].z*y+f[3].z*off*r]})}
const kugel=(a,b,c,n)=>new THREE.SphereGeometry(1,n||20,(n||20)*.7|0).scale(a,b,c);

// ---------- Kopf ----------
// [Breite, Höhe, Kiefer schmal, Kinn eckig, Wangen]
const KOPF=[[1,1,.30,.0,.02],[.98,.99,.18,.0,.07],[.94,1.05,.34,.0,0],[1.01,1,.12,.35,0],[1.01,.99,.46,-.1,.04],[1.05,.98,.08,.15,.09]];
function kopfPunkt(K,x,y,z,d){let w=.365*K[0],h=.43*K[1],t=.375;const u=Math.max(0,-y),q=Math.pow(u,1.35);
  let px=x*w*(1-K[2]*q)*(1+K[4]*Math.exp(-Math.pow((y+.38)/.3,2))),py=y*h,pz=z*t;
  if(K[3]>0)px*=1+K[3]*.42*sm(.35,.8,u);if(z>0){pz*=misch(1,.93,sm(0,1,z)*(1-u));pz*=1-.10*q*(1-Math.abs(x))+.0;if(u>.55)pz+=.035*sm(.55,.85,u)*(1-Math.abs(x))}else{pz*=1.07;if(u>.3)pz*=1-.34*sm(.3,1,u)}
  if(d){px+=x*d;py+=y*d*.9;pz+=z*d}return[px,py,pz]}
const kugelNetz=(nu,nv,f)=>haut(nu,nv,(u,v)=>{const a=(u-.5)*2*Math.PI,b=(v-.5)*Math.PI,c=Math.cos(b);return f(Math.sin(a)*c,Math.sin(b),Math.cos(a)*c,Math.abs(a),a)});
function linie(P,a){for(let i=1;i<P.length;i++)if(a<=P[i][0])return misch(P[i-1][1],P[i][1],sm(P[i-1][0],P[i][0],a));return P[P.length-1][1]}
const ANSATZ=[[0,.56],[.45,.55],[.8,.42],[1.05,.2],[1.2,-.08],[1.36,-.06],[1.5,.16],[1.75,.12],[2.05,-.38],[3.2,-.55]];
function gesicht(o,F){return tex(1024,1024,(c,W)=>{const S=W/.84,X=x=>W/2+x*S,Y=y=>W/2-y*S,H=HAUT[o.h],tief=dunkel(H,.62),haarf=HAAR[o.rf],bf=o.rf==9||o.rf==5||o.rf==4?dunkel(haarf,.72):dunkel(haarf,.8);c.lineCap=c.lineJoin='round';
  const fleck=(x,y,r,f,al,e)=>{c.save();c.translate(X(x),Y(y));c.scale(1,e||1);const g=c.createRadialGradient(0,0,0,0,0,r*S);g.addColorStop(0,f);g.addColorStop(1,f+'00');c.globalAlpha=al;c.fillStyle=g;c.beginPath();c.arc(0,0,r*S,0,7);c.fill();c.restore()};
  const rot=o.h<4?'#e8694e':o.h<8?'#a8402c':dunkel(H,.75);
  // Hautverlauf
  [-1,1].forEach(s=>fleck(s*.2,-.13,.13,rot,o.x==2?.42:.17,.8));fleck(0,-.1,.08,rot,.12);
  const gap=[.128,.146,.166][o.ab],gr=[.95,1.12,1.28][o.ag],ey=.005,schmink=o.x==7;
  if(o.x==1){c.fillStyle=o.h<8?mischf(H,'#a0522d',.55):dunkel(H,.7);[[.1,-.09],[.14,-.115],[.18,-.09],[.12,-.14],[.165,-.145],[.21,-.12],[.05,-.1],[.225,-.085]].forEach((p,i)=>[-1,1].forEach(s=>{c.globalAlpha=.6;c.beginPath();c.arc(X(s*(p[0]+(s>0?.006:0))),Y(p[1]+(s>0?.007:0)),(i%3+2.3)*W/1024*1.5,0,7);c.fill()}));c.globalAlpha=1}
  if(o.x==4){c.strokeStyle=tief;c.globalAlpha=.42;c.lineWidth=W*.005;[-1,1].forEach(s=>{c.beginPath();c.moveTo(X(s*.085),Y(-.12));c.quadraticCurveTo(X(s*.15),Y(-.17),X(s*.135),Y(-.225));c.stroke();[[.02,.028],[0,.006],[-.02,-.018]].forEach(p=>{c.beginPath();c.moveTo(X(s*(gap+.085)),Y(ey+p[0]*.7));c.lineTo(X(s*(gap+.115)),Y(ey+p[1]*1.3));c.stroke()});c.beginPath();c.moveTo(X(s*(gap-.045)),Y(-.075));c.quadraticCurveTo(X(s*gap),Y(-.095),X(s*(gap+.05)),Y(-.07));c.stroke()});[.17,.205].forEach(y=>{c.beginPath();c.moveTo(X(-.12),Y(y));c.quadraticCurveTo(X(0),Y(y+.014),X(.12),Y(y));c.stroke()});c.globalAlpha=1}
  if(o.x==6){c.strokeStyle=mischf(H,'#b33a3a',.55);c.lineWidth=W*.008;c.beginPath();c.moveTo(X(.215),Y(-.05));c.lineTo(X(.165),Y(-.17));c.stroke();c.lineWidth=W*.005;[-.08,-.11,-.14].forEach(y=>{const x=.19+(y+.11)*.42;c.beginPath();c.moveTo(X(x-.02),Y(y+.006));c.lineTo(X(x+.02),Y(y-.006));c.stroke()})}
  if(o.x==3){c.fillStyle=dunkel(H,.35);c.beginPath();c.arc(X(.125),Y(-.185),W*.0085,0,7);c.fill()}
  // Augen: [halbe Breite, oben, unten, Neigung außen, Lid, Wimpern]
  const A=[[.058,.036,.027,.006,.0,0],[.058,.05,.036,0,0,0],[.066,.032,.022,.016,0,0],[.06,.02,.016,.008,0,0],[.06,.036,.028,-.008,.45,0],[.062,.044,.03,.012,0,1],null,'p',[.058,.036,.027,.006,0,0],[.062,.03,.026,.02,.3,0]][o.a];
  [-1,1].forEach(s=>{const zu=!A||(o.a==8&&s==1);c.save();c.translate(X(s*gap),Y(ey));c.scale(s*S*gr,-S*gr);
    if(A=='p'){c.fillStyle='#19141a';c.beginPath();c.ellipse(0,0,.024,.034,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-.007*s,.013,.0085,0,7);c.fill();c.restore();return}
    if(zu){c.strokeStyle='#2a1a16';c.lineWidth=.0135;c.beginPath();c.moveTo(-.054,-.01);c.quadraticCurveTo(0,.044,.056,-.008);c.stroke();c.restore();return}
    const[w,ob,un,ne,li,wi]=A,form=()=>{c.beginPath();c.moveTo(-w,-.004);c.bezierCurveTo(-w*.6,ob*1.25,w*.45,ob*1.35+ne,w,ne);c.bezierCurveTo(w*.6,-un*1.2,-w*.5,-un*1.35,-w,-.004)};
    if(schmink){c.globalAlpha=.55;c.fillStyle=o.zf==0?'#b04a9c':STOFF[o.of]=='#f7f6f2'?'#9a5bb0':STOFF[o.of];c.beginPath();c.moveTo(-w,0);c.bezierCurveTo(-w*.6,ob*2.1,w*.6,ob*2.3+ne,w*1.18,ne+.012);c.lineTo(w,ne);c.fill();c.globalAlpha=1}
    c.save();form();c.clip();c.fillStyle='#fffdf9';c.fillRect(-.1,-.1,.2,.2);const ir=Math.max(.026,Math.min(.034,ob*.92)),iy=.003,af=AUGE[o.af],g=c.createRadialGradient(0,iy-.008,ir*.15,0,iy,ir);g.addColorStop(0,mischf(af,'#ffffff',.35));g.addColorStop(.6,af);g.addColorStop(1,dunkel(af,.42));c.fillStyle=g;c.beginPath();c.arc(-.002,iy,ir,0,7);c.fill();c.fillStyle='#0c0a0c';c.beginPath();c.arc(-.002,iy,ir*.46,0,7);c.fill();
      const sg=c.createLinearGradient(0,ob*1.1,0,ob*.15);sg.addColorStop(0,'rgba(60,30,30,.5)');sg.addColorStop(1,'rgba(60,30,30,0)');c.fillStyle=sg;c.fillRect(-.1,-.1,.2,.2);
      c.fillStyle='#fff';c.beginPath();c.arc(-.011*s-.002,iy+.012,ir*.25,0,7);c.fill();c.globalAlpha=.55;c.beginPath();c.arc(.012*s-.002,iy-.013,ir*.13,0,7);c.fill();c.globalAlpha=1;
      if(li){c.fillStyle=dunkel(H,.9);c.beginPath();c.moveTo(-.1,.1);c.lineTo(-.1,ob*(1-li)*.8);c.quadraticCurveTo(0,ob*(1-li)*1.05,.1,ob*(1-li)*.8+ne*1.5);c.lineTo(.1,.1);c.fill();c.strokeStyle='#33201b';c.lineWidth=.008;c.beginPath();c.moveTo(-.1,ob*(1-li)*.8);c.quadraticCurveTo(0,ob*(1-li)*1.05,.1,ob*(1-li)*.8+ne*1.5);c.stroke()}c.restore();
    c.strokeStyle='#2a1814';c.lineWidth=wi||schmink?.0125:.0088;c.beginPath();c.moveTo(-w,-.004);c.bezierCurveTo(-w*.6,ob*1.25,w*.45,ob*1.35+ne,w,ne);c.stroke();if(wi||schmink){c.lineWidth=.0072;[[1,0,.026,.012],[.82,.42,.024,.02],[.55,.74,.017,.025]].forEach(q=>{c.beginPath();c.moveTo(w*q[0],ne+ob*q[1]);c.lineTo(w*q[0]+q[2],ne+ob*q[1]+q[3]);c.stroke()})}
    c.globalAlpha=.4;c.strokeStyle=tief;c.lineWidth=.0045;c.beginPath();c.moveTo(-w*.8,-un*.7);c.quadraticCurveTo(0,-un*1.35,w*.85,-un*.55);c.stroke();c.beginPath();c.moveTo(-w*.75,ob*.95+.006);c.quadraticCurveTo(w*.1,ob*1.35+.017,w*.95,ob*.62+ne+.012);c.stroke();c.globalAlpha=1;c.restore()});
  // Brauen: [Dicke, Bogen, innen, außen]
  const B=[[.019,.02,0,-.004],[.010,.024,0,-.006],[.031,.014,0,-.004],[.014,.036,-.006,-.006],[.022,.006,-.022,.012],[.017,.012,.022,-.018],[.021,.003,0,.002],[.026,.01,-.004,0]][o.b],by=.088+(o.ag-1)*.008+(o.a==1?.012:0);c.fillStyle=bf;
  [-1,1].forEach(s=>{c.save();c.translate(X(s*gap),Y(by));c.scale(s*S,-S);const i=o.b==7?-gap-.002:-.062;c.beginPath();c.moveTo(i,B[2]-B[0]*.45);c.quadraticCurveTo(0,B[1]*1.3-B[0]*.3,.078,B[3]-.004);c.quadraticCurveTo(.01,B[1]*1.7+B[0]*.95,i,B[2]+B[0]*.6);c.closePath();c.fill();c.restore()});
  // Mund
  const my=-.212,lip=schmink?'#c2183f':o.h<4?mischf(H,'#c04848',.55):o.h<8?mischf(H,'#7d2a2a',.5):dunkel(H,.62),str=dunkel(lip,.5),zg='#fffaf2';c.save();c.translate(X(0),Y(my));c.scale(S,-S);
  const lippen=(w,b,ob,un)=>{c.fillStyle=lip;c.beginPath();c.moveTo(-w,b);c.bezierCurveTo(-w*.5,ob,-w*.2,ob*1.3,0,ob*.85);c.bezierCurveTo(w*.2,ob*1.3,w*.5,ob,w,b);c.bezierCurveTo(w*.5,-un*1.3,-w*.5,-un*1.3,-w,b);c.fill()},strich=(p,l)=>{c.strokeStyle=str;c.lineWidth=l||.009;c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[2],p[3],p[4],p[5]);c.stroke()};
  const offen=(w,b,t,zahn,zunge)=>{const pf=()=>{c.beginPath();c.moveTo(-w,b);c.quadraticCurveTo(0,b-.022,w,b);c.bezierCurveTo(w*.75,-t,-w*.75,-t,-w,b)};c.fillStyle=lip;c.save();c.translate(0,-.002);c.scale(1.09,1.16);pf();c.fill();c.restore();c.save();pf();c.clip();c.fillStyle='#5a1420';c.fillRect(-.2,-.2,.4,.4);if(zunge){c.fillStyle='#e2697a';c.beginPath();c.ellipse(0,-t*.78,w*.55,t*.35,0,0,7);c.fill()}c.fillStyle=zg;c.beginPath();c.moveTo(-w,b+.01);c.lineTo(w,b+.01);c.lineTo(w,b-zahn*.5);c.quadraticCurveTo(0,b-.022-zahn*1.1,-w,b-zahn*.5);c.fill();c.restore();[-1,1].forEach(s=>{c.strokeStyle=str;c.lineWidth=.006;c.globalAlpha=.6;c.beginPath();c.moveTo(s*(w+.006),b+.012);c.quadraticCurveTo(s*(w+.014),b,s*(w+.006),b-.012);c.stroke();c.globalAlpha=1})};
  switch(o.m){case 0:lippen(.072,.014,.013,.02);strich([-.08,.018,0,-.022,.08,.018]);break;case 1:offen(.088,.02,.034,.028,0);break;case 2:offen(.084,.024,.075,.02,1);break;case 3:lippen(.06,0,.016,.019);strich([-.064,.001,0,-.003,.064,.001]);break;case 4:c.save();c.rotate(.1);lippen(.066,.01,.013,.019);strich([-.07,-.004,.02,-.022,.078,.024]);c.restore();break;case 5:lippen(.07,.006,.029,.034);strich([-.07,.006,0,-.008,.07,.006],.007);c.globalAlpha=.4;c.fillStyle='#fff';c.beginPath();c.ellipse(.012,-.02,.02,.005,0,0,7);c.fill();c.globalAlpha=1;break;case 6:c.fillStyle='#5a1420';c.strokeStyle=lip;c.lineWidth=.013;c.beginPath();c.ellipse(0,-.004,.026,.031,0,0,7);c.fill();c.stroke();break;case 7:offen(.08,.022,.05,.018,0);c.fillStyle='#ee7488';c.strokeStyle='#b23c52';c.lineWidth=.005;c.beginPath();c.moveTo(-.034,-.012);c.lineTo(-.032,-.058);c.quadraticCurveTo(0,-.098,.032,-.058);c.lineTo(.034,-.012);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(0,-.018);c.lineTo(0,-.058);c.stroke();break;case 8:c.fillStyle=zg;c.strokeStyle=str;c.lineWidth=.009;c.beginPath();c.moveTo(-.08,.022);c.quadraticCurveTo(0,.006,.08,.022);c.quadraticCurveTo(.084,-.03,.06,-.034);c.quadraticCurveTo(0,-.05,-.06,-.034);c.quadraticCurveTo(-.084,-.03,-.08,.022);c.fill();c.stroke();c.lineWidth=.004;c.globalAlpha=.6;[-.048,-.024,0,.024,.048].forEach(x=>{c.beginPath();c.moveTo(x,.012);c.lineTo(x,-.04);c.stroke()});c.beginPath();c.moveTo(-.076,-.012);c.quadraticCurveTo(0,-.024,.076,-.012);c.stroke();c.globalAlpha=1;break;default:lippen(.06,-.012,.018,.014);strich([-.068,-.02,0,.024,.068,-.02])}
  c.restore();
  if(o.bt==1||o.bt==5||o.bt==6||o.bt==4){c.fillStyle=bf;let h=7;const z=()=>(h=(h*16807)%2147483647)/2147483647;const n=o.bt==1?2600:900;for(let i=0;i<n;i++){const x=(z()-.5)*.7,y=-.12-z()*.3;if(F(x,y)<=0)continue;c.globalAlpha=.32;c.fillRect(X(x),Y(y),3.2,5.5)}c.globalAlpha=1}
  if(o.br==6){c.fillStyle='#16151a';c.strokeStyle='#16151a';c.lineWidth=W*.012;c.beginPath();c.moveTo(X(-.36),Y(.02));c.lineTo(X(.3),Y(.25));c.stroke();c.beginPath();c.ellipse(X(-gap),Y(ey+.006),W*.088,W*.083,0,0,7);c.fill()}
})}
const RAND={full(x,y){const a=Math.abs(x),ob=a<.11?-.135:misch(-.135,.0,sm(.11,.3,a));let d=ob-y;const m=Math.pow(x/.098,2)+Math.pow((y+.214)/.046,2);if(m<1.25)d=Math.min(d,(m-1.25)*.05);return d},kinn(x,y){return Math.min(-.262-y,.075-Math.abs(x))},rund(x,y){const a=Math.abs(x);let d=Math.min(-.148-y,.122-a);const m=Math.pow(x/.09,2)+Math.pow((y+.214)/.042,2);if(m<1.2)d=Math.min(d,(m-1.2)*.05);return d},kot(x,y){const a=Math.abs(x);return Math.min(a-.235,.0-y,y+.24)}};
function kopfBauen(o,G,A){const K=KOPF[o.k],H=mat(HAUT[o.h],{roughness:.62}),hf=HAAR[o.rf],HM=mat(hf,{roughness:.58});HM.side=THREE.DoubleSide;const bk=new THREE.Group();G.add(bk);
  netz(kugelNetz(48,36,(x,y,z)=>kopfPunkt(K,x,y,z)),H,bk);
  const bart=[null,RAND.full,null,RAND.kinn,RAND.rund,RAND.full,RAND.full,RAND.kot][o.bt];
  const fm=mat(null,{map:gesicht(o,bart||(()=>0)),transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const fg=haut(40,40,(u,v)=>{const a=(u-.5)*2.5,b=(v-.5)*2.5,c=Math.cos(b);return kopfPunkt(K,Math.sin(a)*c,Math.sin(b),Math.cos(a)*c,.0025)});{const p=fg.attributes.position,uv=fg.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/.84+.5,p.getY(i)/.84+.5)}const fn=netz(fg,fm,bk);fn.castShadow=false;fn.renderOrder=2;
  // Ohren
  const oh=mat(mischf(HAUT[o.h],dunkel(HAUT[o.h],.7),.35),{roughness:.7});[-1,1].forEach(s=>{const e=netz(kugel(.045,.092,.062),H,bk,s*.362*K[0],-.035,-.015);e.rotation.set(0,s*-.35,s*-.12);const i=netz(kugel(.03,.06,.036),oh,bk,s*.385*K[0],-.033,.012);i.rotation.copy(e.rotation)});
  // Nase: [Breite, Höhe, vor, Rücken, y]
  const N=[[.037,.03,.042,.6,-.105],[.028,.024,.034,.4,-.1],[.052,.036,.042,.6,-.108],[.036,.032,.066,1,-.115],[.032,.03,.05,.3,-.09],[.046,.052,.06,1,-.11],[.06,.046,.05,.4,-.105],[.03,.026,.046,1.25,-.112]][o.n],zn=kopfPunkt(K,0,-.24,.97)[2];
  if(o.x==5)netz(kugel(.082,.08,.08),mat('#e8222e',{roughness:.22}),bk,0,-.1,zn+.045);
  else{netz(kugel(N[0],N[1],N[2]),H,bk,0,N[4],zn+.004);[-1,1].forEach(s=>netz(kugel(N[0]*.6,N[1]*.66,N[2]*.55),H,bk,s*N[0]*.7,N[4]-.004,zn-.004));netz(schlauch([[0,.03,zn-.034],[0,-.04,zn-.018+N[3]*.012],[0,N[4]+.004,zn+N[2]*.42]],[.012,.019*misch(.8,1.2,N[3]/1.25),N[0]*.72]),H,bk)}
  // Bart
  if(bart&&o.bt!=1){const d=o.bt==6?.085:o.bt==7?.03:.034;netz(kugelNetz(110,84,(x,y,z)=>{const p=kopfPunkt(K,x,y,z);let e=z>-.12?bart(p[0],p[1]):-1;const s=e>0?sm(0,.045,e):-1;let r=s<0?-.02:(o.bt==6?misch(.03,d,sm(-.08,-.3,p[1])):d)*s+.004*Math.sin(x*70+y*22)*s;const q=kopfPunkt(K,x,y,z,r);if(o.bt==6&&e>0&&y<-.55)q[1]-=.17*sm(.55,1,-y)*s;return q}),HM,bk)}
  if(o.bt==2||o.bt==4||o.bt==5||o.bt==6)[-1,1].forEach(s=>netz(schlauch([[s*.006,-.148,zn+.012],[s*.05,-.15,zn+.004],[s*(o.bt==2?.105:.092),-.178,zn-.042]],[.02,.022,.007]),HM,bk));
  haare(o,bk,K,HM,A);hut(o,bk,K,HM);brille(o,bk,K);return bk}

// ---------- Frisuren ----------
function haare(o,bk,K,M,A){const hut=o.hu,deck=hut==1||hut==2||hut==3||hut==4||hut==5||hut==8||hut==9||hut==12,r=o.r;if(!r)return;
  const kappe=(P,f,nu,nv)=>netz(kugelNetz(nu||90,nv||60,(x,y,z,a,az)=>{const s=y-linie(P,a);let d=s<0?-.03:f(x,y,z,a,az,s)*sm(0,.13,s)-.012*(1-sm(0,.05,s));if(deck&&y>.2)d=Math.min(d,misch(d,.022,sm(.2,.42,y)));return kopfPunkt(K,x,y,z,d)}),M,bk);
  const str=(az,y,n,a)=>a*(Math.sin(az*n+y*3)*.6+Math.sin(az*n*2.3+y*5)*.4);
  const mit=(d)=>ANSATZ.map(p=>[p[0],p[1]+(d||0)]);
  const PONY=[[0,.24],[.5,.2],[.85,.12],[1.05,-.1],[1.25,-.3],[1.36,-.2],[1.5,.1],[1.75,.1],[2.05,-.4],[3.2,-.6]];
  const SEITE=(p,rad,o2)=>netz(schlauch(p,rad,o2),M,bk);
  // hängende Strähnen rund um den Kopf: von Winkel a0 nach hinten bis Länge
  const lang=(a0,len,o2)=>{o2=o2||{};const n=o2.n||11;for(let i=0;i<n;i++)[-1,1].forEach(s=>{const a=misch(a0,Math.PI-.02,i/(n-1)),sx=Math.sin(a)*s,cz=Math.cos(a),vorn=sm(1.9,1.1,a),w=o2.welle||0,L=len*(o2.stufe?misch(o2.stufe,1,sm(a0,2,a)):1)+.018*((i*7)%3-1),p=[],k=o2.k||6;
      for(let j=0;j<=k;j++){const t=j/k,y=misch(.36,-L,t),br=o2.breit||0;let rx=misch(.27,.40+br,sm(0,.26,t)),rz=misch(.29,.40+br*.5,sm(0,.26,t));if(L>.5){const b=sm(.45,.75,t*L/.75);rz+=b*(cz<0?.0:-.05);rx+=b*.02*(1-vorn)}if(o2.ein)rx-=o2.ein*sm(.55,1,t),rz-=o2.ein*sm(.55,1,t);
        const ww=w*Math.sin(t*(o2.wf||9)+i*1.3)*sm(.1,.4,t);p.push([sx*(rx+ww),y,cz*(rz+ww)-.01])}
      SEITE(p,o2.rad||[.07,.082,.085,.078,.045],{nv:20,nu:9,flach:.62,n:[sx,0,cz]})})};
  const locken=(P,rad,abst,mitte)=>{const g=new THREE.IcosahedronGeometry(1,2),pos=[];const N=rad>.095?230:150;for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,q=Math.sqrt(1-y*y),a=i*2.39996,x=Math.sin(a)*q,z=Math.cos(a)*q,az=Math.abs(Math.atan2(x,z));if(y<linie(P,az)+.03||(deck&&y>.3))continue;const p=kopfPunkt(K,x,y,z,abst+(i*7%5)*.008);pos.push(p)}pos.concat(mitte||[]).forEach((p,i)=>{const s=(p[3]||rad)*(.88+(i*13%7)*.04);const m=netz(g,M,bk,p[0],p[1],p[2]);m.scale.set(s,s,s);m.rotation.set(i,i*2,0)})};
  const glatt=(d,n,a)=>(x,y,z,w,az)=>d+str(az,y,n||26,a||.006);
  if(r==1)kappe(mit(),()=>.012);
  if(r==2)kappe(mit(-.02),(x,y,z,a,az,s)=>.048+.03*sm(.3,1,y)+str(az+y*2,y,17,.011)+(z>.3&&y>.45?.02:0));
  if(r==3){kappe(mit(-.03).map(p=>p),(x,y,z,a,az)=>{const t=x-.14,f=Math.exp(-t*t/.0016)*.05*sm(.2,.6,y)*(z>-.5?1:0);return .055+.05*sm(.2,.8,y)*(t<0?1:.45)-f+str(x*4+z*2,y,9,.007)});if(!deck)SEITE([[.12,.40,.24],[-.05,.405,.33],[-.23,.31,.31],[-.345,.14,.19]],[.045,.07,.07,.02],{flach:.7})}
  if(r==4||r==20){kappe(mit(),(x,y,z,a,az)=>.03+(.05*sm(.45,.9,y))+str(az,y,24,.004));if(!deck)for(let i=-3;i<=3;i++){const x=i*.062;SEITE([[x*1.15,.27,.30],[x*1.2,.43,.36-Math.abs(x)*.3],[x*1.1+.02,.55-Math.abs(x)*.35,.22],[x,.47,-.02],[x*.9,.40,-.2]],[.035,.066,.075,.065,.025],{flach:.85})}if(r==20)lang(1.75,.62,{n:7,welle:.012})}
  if(r==5){kappe(mit(),(x,y)=>.035);if(!deck)for(let i=0;i<110;i++){const y=1-1.3*(i+.5)/110,q=Math.sqrt(1-y*y),a=i*2.39996,x=Math.sin(a)*q,z=Math.cos(a)*q,az=Math.abs(Math.atan2(x,z));if(y<linie(ANSATZ,az)+.1)continue;const p=kopfPunkt(K,x,y,z,0),l=.13+.1*sm(.2,.9,y)+(i%3)*.02;SEITE([p,[p[0]+x*l*.6,p[1]+y*l*.6+.05,p[2]+z*l*.6+.02],[p[0]+x*l,p[1]+y*l+.11,p[2]+z*l+.05]],[.066,.046,.004],{nv:7,nu:8})}}
  if(r==6){kappe(mit(),()=>.03);locken(mit(),.078,.045)}
  if(r==7){const P=mit(.0);kappe(P,(x,y,z,a,az,s)=>.02);if(deck)locken(P,.09,.05);else{kappe(P,()=>.12);locken(P,.1,.13,[])}}
  if(r==8)kappe(PONY,(x,y,z,a,az)=>.07+.02*sm(0,.7,y)+str(az,0,30,.007),110,70);
  if(r==9||r==10||r==12||r==13||r==14||r==15||r==16||r==19){const zur=r==14||r==16||r==19,P=mit(r==19?.02:0);
    kappe(P,(x,y,z,a,az)=>{const t=x-(zur?9:.02),f=zur||r==15&&z<0?0:Math.exp(-t*t/.0012)*.035*sm(.3,.7,y);return(zur?.034:.058)+.02*sm(.3,1,y)-f+(zur?.006*Math.sin(Math.atan2(x,y+.2)*22):str(x*5,y,8,.006))})}
  if(r==9){lang(1.12,.40,{ein:.05,n:10});[-1,1].forEach(s=>SEITE([[s*.03,.42,.27],[s*.2,.33,.335],[s*.34,.12,.23],[s*.385,-.1,.13]],[.03,.07,.07,.05],{flach:.6}))}
  if(r==10){lang(1.15,.86,{n:12});[-1,1].forEach(s=>SEITE([[s*.03,.42,.27],[s*.2,.34,.33],[s*.34,.12,.22],[s*.39,-.15,.12]],[.03,.07,.07,.06],{flach:.6}))}
  if(r==11){kappe(PONY,(x,y,z,a,az)=>.066+.016*sm(0,.7,y)+str(az,0,30,.006),110,70);lang(1.12,.86,{n:12})}
  if(r==12){lang(1.12,.82,{n:11,welle:.03,wf:10,breit:.03});[-1,1].forEach(s=>SEITE([[s*.03,.42,.27],[s*.2,.35,.34],[s*.36,.12,.24],[s*.41,-.12,.14],[s*.38,-.3,.17]],[.03,.075,.08,.075,.05],{flach:.65}))}
  if(r==13){const z=[];for(let i=0;i<96;i++){const t=(i+.5)/96,a=1.05+(i*.618%1)*(Math.PI*2-2.1),y=.3-t*1.0,q=.43+.05*Math.sin(i*3.1)+.05*sm(0,.4,t);z.push([Math.sin(a)*q,y,Math.cos(a)*q*.92-.02,.105])}locken(mit(),.088,.06,z)}
  if(r==14){if(!deck)netz(new THREE.TorusGeometry(.06,.026,10,20),mat(STOFF[o.zf]),bk,0,.3,-.40).rotation.x=-.5;SEITE([[0,deck?.02:.29,-.40],[0,deck?-.02:.36,-.56],[.02,.05,-.64],[0,-.3,-.56],[.03,-.56,-.5]],[.055,.1,.115,.095,.015],{nv:26})}
  if(r==15)[-1,1].forEach(s=>{for(let i=0;i<8;i++){const t=i/7,b=netz(kugel(.075-.02*t,.062,.07-.018*t,14),M,bk,s*(.37+.075*sm(0,.4,t)-.04*sm(.6,1,t))+(i%2?.013:-.013),-.12-t*.52,.03+.13*sm(.2,.7,t));b.rotation.z=(i%2?.5:-.5)}netz(new THREE.TorusGeometry(.045,.019,8,16),mat(STOFF[o.zf]),bk,s*.405,-.675,.16).rotation.x=1.57;SEITE([[s*.405,-.68,.16],[s*.4,-.79,.17]],[.04,.012],{nv:6});SEITE([[s*.05,.4,.22],[s*.25,.28,.26],[s*.37,.05,.12],[s*.37,-.12,.03]],[.03,.06,.07,.06],{flach:.6})});
  if((r==16||r==19)&&!deck){const y=r==16?.52:.44,z=r==16?-.1:-.28;netz(kugelNetz(36,24,(x,yy,zz,a,az)=>{const q=(r==16?.155:.115)*(1+.05*Math.sin(az*5+yy*9));return[x*q,yy*q*.88,zz*q]}),M,bk,0,y,z);netz(new THREE.TorusGeometry(r==16?.095:.07,.022,8,20),mat(STOFF[o.zf]),bk,0,y-.1,z+.03).rotation.x=1.3}
  if(r==17){kappe(mit(),()=>.01);if(!deck)for(let i=0;i<13;i++){const a=misch(-.75,1.95,i/12),p=[0,Math.cos(a)*.41,-Math.sin(a)*.39],l=.27-.1*Math.abs(i-5)/7;SEITE([p,[0,p[1]*(1+l*1.2),p[2]*(1+l*1.2)],[0,p[1]*(1+l*2.3)+.02,p[2]*(1+l*2.3)-.03]],[.062,.055,.006],{nv:8,nu:10,n:[1,0,0],flach:.8})}}
  if(r==18)kappe([[0,2],[1.0,2],[1.18,-.08],[1.36,-.06],[1.5,.2],[1.75,.14],[2.05,-.38],[3.2,-.55]],(x,y,z,a,az)=>misch(.045+str(az,y,24,.005),-.05,sm(.12,.42,y)));
  if(r==21){kappe(mit(-.02),(x,y,z,a,az)=>.05+.04*sm(.3,.9,y)+str(az,y,14,.012));if(!deck)for(let i=0;i<9;i++){const x=(i-4)*.07;SEITE([[x*.9,.40,.1],[x*1.05,.41,.29],[x*1.15+.02*(i%2?1:-1),.25-(i%3)*.03,.385-Math.abs(x)*.35]],[.05,.062,.008],{nv:10,nu:8})}}
}
function hut(o,bk,K,HM){const h=o.hu;if(!h)return;const f=STOFF[o.huf],M=mat(f,{roughness:.85}),D=mat(dunkel(f,.72),{roughness:.85}),b=K[0];M.side=D.side=THREE.DoubleSide;const g=new THREE.Group();bk.add(g);
  const kap=(y0,d,hoch)=>netz(kugelNetz(48,30,(x,y,z)=>{const p=kopfPunkt(K,x,y,z,d);if(y<y0){const q=kopfPunkt(K,x/Math.sqrt(1-y*y||1)*Math.sqrt(1-y0*y0),y0,z/Math.sqrt(1-y*y||1)*Math.sqrt(1-y0*y0),d);return[q[0]*.9,q[1]+.01,q[2]*.9]}p[1]+=(hoch||0)*sm(y0,1,y);return p}),M,g);
  if(h==1||h==2){kap(.24,.07,-.015);const s=h==1?1:-1;const br=haut(48,8,(u,v)=>{const a=(u-.5)*2.5,r=.40+v*.36*Math.pow(Math.max(0,Math.cos(a*1.1)),.6);return[Math.sin(a)*Math.min(r,.435+v*.02)*b,.135-.07*v*v-Math.pow(Math.sin(a),2)*.05*(.4+v*.6),s*Math.cos(a)*r]});const m=netz(br,D,g);const m2=netz(br.clone().translate(0,-.014,0),D,g);m2.castShadow=m.castShadow=true;netz(kugel(.03,.02,.03),D,g,0,.485,0);if(h==1){const t=netz(new THREE.CircleGeometry(.085,28),mat(null,{map:motivTex(o.mo&&o.mo!=1&&o.mo!=6&&o.mo!=7?o.mo:2,f),transparent:true}),g,0,.29,.405);t.rotation.x=-.42;t.castShadow=false}}
  if(h==3){kap(.3,.082,.10);const g2=kugelNetz(64,10,(x,y,z,a,az)=>{const r=.095+.022*Math.cos(y*1.57)+.006*Math.sin(az*44),p=kopfPunkt(K,Math.sin(az)*.94,.3+y*.17,Math.cos(az)*.94,r);return p});netz(g2,D,g);netz(kugelNetz(24,16,(x,y,z,a,az)=>{const r=.095*(1+.08*Math.sin(az*9)*Math.sin(y*14));return[x*r,y*r,z*r]}),mat('#f7f6f2',{roughness:1}),g,0,.63,0)}
  const krempe=(r0,r1,y,hoch,M2)=>netz(haut(56,8,(u,v)=>{const a=u*2*Math.PI,r=misch(r0,r1,v),s=Math.sin(a);return[s*r*b,y+hoch*v*v*Math.pow(Math.abs(s),2)-.02*v+(hoch?0:.02*Math.sin(v*3)),Math.cos(a)*r*1.03]}),M2||M,g);
  const krone=(l,M2)=>netz(new THREE.LatheGeometry(l.map(p=>new THREE.Vector2(p[0],p[1])),44),M2||M,g);
  if(h==4){krempe(.40,.60,.2,0);krone([[.425,.18],[.41,.36],[.375,.50],[.30,.555],[.18,.53],[0,.50]]);krone([[.43,.195],[.428,.275]],D)}
  if(h==5){krempe(.40,.74,.2,.24);krone([[.425,.18],[.40,.40],[.345,.58],[.25,.63],[.12,.585],[0,.57]]);krone([[.432,.2],[.424,.27]],mat('#3b2417'))}
  if(h==6){const go=mat('#f6bf2c',{metalness:.55,roughness:.28});go.side=THREE.DoubleSide;netz(haut(80,4,(u,v)=>{const a=u*2*Math.PI,z=Math.abs(((u*8)%1)*2-1),y=.27+v*(.1+.17*z);return[Math.sin(a)*(.395+v*.045)*b,y,Math.cos(a)*(.40+v*.045)]}),go,g);for(let i=0;i<8;i++){const a=i/8*2*Math.PI;netz(kugel(.026,.026,.026,12),go,g,Math.sin(a)*.445*b,.55,Math.cos(a)*.448);const e=(i+.5)/8*2*Math.PI;netz(kugel(.027,.034,.02,12),mat(i%2?'#d92b3c':'#2a61d8',{roughness:.15}),g,Math.sin(e)*.408*b,.33,Math.cos(e)*.412)}}
  if(h==7){const s=mat('#23242b',{roughness:.4});const p=[];for(let i=0;i<=12;i++){const a=misch(-1.62,1.62,i/12);p.push([Math.sin(a)*.44*b,-.02+Math.cos(a)*.545,-.02])}netz(schlauch(p,[.03,.034,.03],{nv:36}),M,g);[-1,1].forEach(q=>{const c=netz(new THREE.CylinderGeometry(.115,.125,.085,28),M,g,q*.425*b,-.035,-.01);c.rotation.z=1.57;const d=netz(new THREE.TorusGeometry(.085,.04,12,26),s,g,q*.385*b,-.035,-.01);d.rotation.y=1.57})}
  if(h==8){const m2=mat(null,{map:tex(256,256,(c,w)=>{c.fillStyle=f;c.fillRect(0,0,w,w);[['#fff',0],[hell(f)>.6?'#d92b3c':'#ffd23f',5]].forEach((q,k)=>{c.fillStyle=q[0];for(let i=0;i<16;i++){c.beginPath();c.arc((i*61+q[1]*9)%w,(i*97+k*40)%w,9,0,7);c.fill()}})}),roughness:.6});m2.side=THREE.DoubleSide;const k=netz(new THREE.ConeGeometry(.27,.62,40,1,true),m2,g,.03,.66,0);k.rotation.z=-.07;netz(kugel(.07,.07,.07),mat('#ffd23f',{roughness:.9}),g,.055,.98,0)}
  if(h==9){const ro=o.huf==0?mat('#d3202f',{roughness:.9}):M,w=mat('#ffffff',{roughness:1});netz(haut(64,14,(u,v)=>{const a=u*2*Math.PI,r=(.115+.012*Math.sin(a*13))*1,t=v*2*Math.PI;const q=.425+Math.cos(t)*.075;return[Math.sin(a)*q*b,.225+Math.sin(t)*r*.72+.03*-Math.cos(a),Math.cos(a)*q]}),w,g);netz(schlauch([[0,.40,0],[0,.52,-.02],[.08,.68,-.05],[.27,.72,-.08],[.42,.55,-.05],[.47,.36,0]],[.41,.36,.24,.15,.09,.05],{nv:30,nu:26}),ro,g);netz(kugel(.095,.095,.095),w,g,.48,.30,.01)}
  if(h==10){[-1,1].forEach(s=>{const e=netz(kugelNetz(24,16,(x,y,z)=>{const q=.05+.115*Math.max(0,x*s);return[x*.15+s*.03,y*q,z*.06]}),M,g,s*.115+.2,.43,.17);e.rotation.z=-.45});netz(kugel(.05,.055,.055),D,g,.2,.43,.19)}
  if(h==11)netz(haut(64,8,(u,v)=>{const a=(u-.5)*2*Math.PI,p=kopfPunkt(K,Math.sin(a)*.92,.33+v*.2,Math.cos(a)*.92,(o.r>1?misch(.105,.045,sm(.2,.85,Math.cos(a))):.03)+.02*Math.sin(v*3.14));return p}),M,g);
  if(h==12){const s=o.huf==0?mat('#1d1e24',{roughness:.45}):M;s.side=THREE.DoubleSide;krempe(.36,.56,.24,.07,s);krone([[.385,.24],[.36,.5],[.39,.82],[.36,.845],[0,.85]],s);krone([[.394,.255],[.378,.35]],mat('#d92b3c',{roughness:.5}))}
  if(h==13||h==14){const p=[];for(let i=0;i<=10;i++){const a=misch(-1.5,1.5,i/10);p.push([Math.sin(a)*.415*b,Math.cos(a)*.475,.03])}netz(schlauch(p,[.02,.022,.02],{nv:30}),mat('#23242b'),g);const ro=mat('#ff9fb5',{roughness:.8});[-1,1].forEach(s=>{if(h==13){const e=netz(new THREE.ConeGeometry(.125,.26,24),M,g,s*.24,.53,.03);e.scale.z=.5;e.rotation.z=-s*.33;const i=netz(new THREE.ConeGeometry(.078,.17,20),ro,g,s*.238,.515,.068);i.scale.z=.45;i.rotation.z=-s*.33}else{netz(schlauch([[s*.13,.42,.02],[s*.17,.68,.0],[s*(s>0?.32:.2),.98,s>0?.05:-.02]],[.06,.095,.05],{flach:.45,n:[0,0,1]}),M,g);netz(schlauch([[s*.135,.5,.045],[s*.172,.68,.04],[s*(s>0?.29:.193),.90,s>0?.08:.02]],[.03,.055,.025],{flach:.3,n:[0,0,1]}),ro,g)}})}
}
function brille(o,bk,K){const b=o.br;if(!b||b==6)return;const gap=[.128,.146,.166][o.ab],z=kopfPunkt(K,.4,0,.9)[2]+.055,sun=b==3||b==4||b==5,rf=b==4?'#c9a24a':b==5?'#e8306a':b==1?'#5b3a22':'#1b1b20',M=mat(rf,b==4?{metalness:.6,roughness:.3}:{roughness:.35}),g=new THREE.Group();bk.add(g);
  const F=b==1?a=>[Math.cos(a)*.088,Math.sin(a)*.088]:b==2?a=>{const c=Math.cos(a),s=Math.sin(a);return[Math.sign(c)*Math.pow(Math.abs(c),.45)*.092,Math.sign(s)*Math.pow(Math.abs(s),.5)*.062]}:b==5?a=>{const x=Math.pow(Math.sin(a),3),y=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16;return[x*.1,y*.1+.01]}:b==4?a=>{const c=Math.cos(a),s=Math.sin(a);return[c*.098*(1+.1*s),s*(s<0?.09:.058)]}:a=>{const c=Math.cos(a),s=Math.sin(a);return[Math.sign(c)*Math.pow(Math.abs(c),.55)*.1,Math.sign(s)*Math.pow(Math.abs(s),.6)*(s<0?.066:.056)]};
  [-1,1].forEach(s=>{const p=[];for(let i=0;i<=40;i++){const q=F(i/40*2*Math.PI);p.push([s*gap*1.06+s*q[0],.0+q[1],z-Math.pow(Math.abs(gap+q[0]),2)*.55])}netz(schlauch(p,[b==4?.006:.0105,b==4?.006:.0105],{nv:60,nu:8}),M,g);
    const gl=haut(40,3,(u,v)=>{const q=F(u*2*Math.PI);return[s*gap*1.06+s*q[0]*v,q[1]*v,z-Math.pow(Math.abs(gap+q[0]*v),2)*.55]}),gm=mat(sun?(b==5?'#a0184a':'#15161c'):'#dff1ff',{roughness:.08,transparent:true,opacity:sun?.9:.16});gm.side=THREE.DoubleSide;const m=netz(gl,gm,g);m.castShadow=false;m.renderOrder=4;
    if(sun){const w=netz(haut(8,2,(u,v)=>[s*gap*1.06-.05+u*.022+v*.045,-.028+v*.062,z+.004]),mat('#ffffff',{transparent:true,opacity:.28}),g);w.castShadow=false;w.renderOrder=5}
    netz(schlauch([[s*(gap*1.06+.09),.018,z-.035],[s*.345*K[0],.02,z-.16],[s*.375*K[0],.012,-.02]],[.009,.0095,.009],{nu:8}),M,g)});
  netz(schlauch([[-gap*1.06+.088,.012,z-.004],[0,.026,z+.012],[gap*1.06-.088,.012,z-.004]],[.0095,.0095,.0095],{nu:8}),M,g)}

// ---------- Kleidung ----------
function motiv(c,k,x,y,r,f){c.save();c.translate(x,y);c.scale(r,r);c.fillStyle=f;c.strokeStyle=f;c.lineCap=c.lineJoin='round';c.beginPath();
  if(k==2){for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?.42:1;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fill()}
  if(k==3){c.moveTo(0,.9);c.bezierCurveTo(-1.5,-.1,-.75,-1.15,0,-.4);c.bezierCurveTo(.75,-1.15,1.5,-.1,0,.9);c.fill()}
  if(k==4){c.moveTo(.25,-1);c.lineTo(-.6,.15);c.lineTo(-.05,.15);c.lineTo(-.28,1);c.lineTo(.62,-.2);c.lineTo(.05,-.2);c.closePath();c.fill()}
  if(k==5){c.font='900 2.1px "Arial Black",Arial,sans-serif';c.textAlign='center';c.fillText('7',0,.75)}
  if(k==8){c.fillStyle='#ffd23f';c.arc(0,0,.95,0,7);c.fill();c.fillStyle='#22203a';c.beginPath();c.arc(-.33,-.25,.12,0,7);c.arc(.33,-.25,.12,0,7);c.fill();c.strokeStyle='#22203a';c.lineWidth=.13;c.beginPath();c.arc(0,.05,.5,.35,2.8);c.stroke()}
  if(k==9){c.lineWidth=.17;c.beginPath();c.moveTo(-.35,.6);c.lineTo(-.35,-.7);c.lineTo(.65,-.9);c.lineTo(.65,.4);c.stroke();c.lineWidth=.3;c.beginPath();c.moveTo(-.3,-.6);c.lineTo(.6,-.78);c.stroke();[[-.58,.62],[.42,.42]].forEach(p=>{c.beginPath();c.ellipse(p[0],p[1],.3,.22,-.3,0,7);c.fill()})}
  if(k==10){c.moveTo(0,.75);c.bezierCurveTo(-.2,.35,-.35,.2,-.55,.2);c.lineTo(-.5,.38);c.bezierCurveTo(-.8,.2,-.95,.05,-1.05,.05);c.bezierCurveTo(-1.35,-.3,-1.5,-.6,-1.55,-.9);c.bezierCurveTo(-1,-.65,-.5,-.55,-.2,-.25);c.bezierCurveTo(-.2,-.6,0,-.75,.22,-.62);c.lineTo(.4,-.5);c.lineTo(.2,-.42);c.lineTo(.2,-.25);c.bezierCurveTo(.5,-.55,1,-.65,1.55,-.9);c.bezierCurveTo(1.5,-.6,1.35,-.3,1.05,.05);c.bezierCurveTo(.95,.05,.8,.2,.5,.38);c.lineTo(.55,.2);c.bezierCurveTo(.35,.2,.2,.35,0,.75);c.fill()}
  if(k==11){c.arc(0,-.1,.72,0,7);c.fill();c.fillRect(-.42,.3,.84,.5);c.fillStyle=hell(f)>.5?'#22203a':'#fff';c.beginPath();c.ellipse(-.28,-.05,.2,.24,0,0,7);c.ellipse(.28,-.05,.2,.24,0,0,7);c.fill();c.fillRect(-.16,.5,.07,.3);c.fillRect(.09,.5,.07,.3)}
  c.restore()}
const kontrast=f=>hell(f)>.55?'#22274a':'#ffffff';
const motivTex=(k,f)=>tex(128,128,c=>motiv(c,k,64,66,k==10?38:48,k==2?(hell(f)>.7?'#d92b3c':'#ffd23f'):k==3?(f=='#d92b3c'?'#fff':'#ff4d6d'):kontrast(f)));
function stoffTex(o){const f=STOFF[o.of],k=kontrast(f);return tex(1024,512,(c,W,H)=>{const M=W/2;c.fillStyle=f;c.fillRect(0,0,W,H);const m=o.mo;
  if(o.o==10){c.globalAlpha=.16;c.strokeStyle='#000';c.lineWidth=3;for(let y=6;y<H;y+=15)for(let x=0;x<W;x+=18){c.beginPath();c.moveTo(x,y);c.lineTo(x+9,y+9);c.lineTo(x+18,y);c.stroke()}c.globalAlpha=1}
  if(o.o==8){c.fillStyle='#fbfaf7';c.beginPath();c.moveTo(M-66,0);c.lineTo(M,H*.62);c.lineTo(M+66,0);c.fill();c.fillStyle=STOFF[o.zf]==f?'#d92b3c':STOFF[o.zf];c.beginPath();c.moveTo(M-13,30);c.lineTo(M+13,30);c.lineTo(M+9,58);c.lineTo(M+21,H*.46);c.lineTo(M,H*.56);c.lineTo(M-21,H*.46);c.lineTo(M-9,58);c.fill();[-1,1].forEach(s=>{c.fillStyle=dunkel(f,hell(f)<.2?1.5:.86);c.beginPath();c.moveTo(M+s*62,0);c.lineTo(M+s*112,95);c.lineTo(M+s*80,120);c.lineTo(M+s*98,142);c.lineTo(M+s*2,H*.63);c.fill()});c.strokeStyle=dunkel(f,.6);c.lineWidth=4;c.beginPath();c.moveTo(M,H*.62);c.lineTo(M,H);c.stroke();c.fillStyle='#22222a';[.70,.82].forEach(y=>{c.beginPath();c.arc(M+13,H*y,8,0,7);c.fill()});return}
  if(m==1)for(let i=0;i<7;i+=1){c.fillStyle=k;c.fillRect(0,H*(.16+i*.13),W,H*.06)}
  if(m==6){for(let x=0;x<W;x+=64){c.globalAlpha=.3;c.fillStyle='#000';c.fillRect(x,0,30,H);c.fillStyle='#fff';c.fillRect(x+44,0,5,H)}for(let y=0;y<H;y+=52){c.fillStyle='#000';c.fillRect(0,y,W,25);c.fillStyle='#fff';c.fillRect(0,y+36,W,4)}c.globalAlpha=1}
  if(m==7){c.fillStyle=k;for(let j=0;j<9;j++)for(let i=0;i<17;i++){c.beginPath();c.arc(i*62+(j%2)*31,j*60+20,11,0,7);c.fill()}}
  const bild=m>1&&m!=6&&m!=7,offen=o.o==4;
  if(o.o==6){c.fillStyle=k;c.fillRect(0,H*.70,W,H*.06);if(!bild){c.font='900 190px "Arial Black",Arial';c.textAlign='center';c.fillText('10',M,H*.60)}}
  if(offen){c.fillStyle=hell(f)>.7?'#d92b3c':'#fbfaf7';c.fillRect(M-62,0,124,H);if(bild)motiv(c,m,M,H*.36,44,m==2?'#f8c62c':m==3?'#ff4d6d':'#22274a');c.strokeStyle='#c9ccd4';c.lineWidth=7;c.setLineDash([6,5]);[-1,1].forEach(s=>{c.beginPath();c.moveTo(M+s*62,0);c.lineTo(M+s*62,H);c.stroke()});c.setLineDash([]);[-1,1].forEach(s=>{c.strokeStyle=dunkel(f,.6);c.lineWidth=5;c.beginPath();c.moveTo(M+s*110,H*.62);c.lineTo(M+s*150,H*.80);c.stroke()})}
  else if(bild&&o.o!=9)motiv(c,m,M,H*(o.o==2?.34:.40),o.o==2?62:78,m==2?(hell(f)>.7||f=='#f8c62c'?'#d92b3c':'#ffd23f'):m==3?(f=='#d92b3c'||f=='#f57fb4'?'#ffffff':'#ff4d6d'):k);
  if(o.o==3){c.strokeStyle=dunkel(f,.78);c.lineWidth=4;c.beginPath();c.moveTo(M-15,0);c.lineTo(M-15,H);c.stroke();for(let i=0;i<6;i++){c.fillStyle=hell(f)>.8?'#8a8f9c':'#fff';c.beginPath();c.arc(M,40+i*82,7.5,0,7);c.fill()}c.strokeRect(M+62,H*.27,62,64)}
  if(o.o==2){c.strokeStyle=dunkel(f,.76);c.lineWidth=6;c.beginPath();c.moveTo(M-120,H*.62);c.lineTo(M-155,H*.88);c.moveTo(M+120,H*.62);c.lineTo(M+155,H*.88);c.moveTo(M-120,H*.62);c.lineTo(M+120,H*.62);c.stroke()}
  if(o.o!=7&&o.o!=9){c.fillStyle='rgba(0,0,0,.13)';c.fillRect(0,H-(o.o==2||o.o==10?48:12),W,o.o==2||o.o==10?5:4)}
  if(o.o==9){const j=STOFF[o.hof];c.fillStyle=j;c.fillRect(0,H*.56,W,H);c.fillRect(M-108,H*.24,216,H);[-1,1].forEach(s=>{c.lineWidth=36;c.strokeStyle=j;c.beginPath();c.moveTo(M+s*88,H*.28);c.lineTo(M+s*112,0);c.stroke();c.lineWidth=36;c.beginPath();c.moveTo(s>0?W:0,H*.6);c.lineTo(M+s*300,0);c.stroke();c.fillStyle='#f3c64a';c.beginPath();c.arc(M+s*84,H*.29,13,0,7);c.fill();c.fillStyle=j});c.strokeStyle=hell(j)>.6?dunkel(j,.75):'#e8c07a';c.lineWidth=3;c.setLineDash([9,6]);c.strokeRect(M-56,H*.38,112,86);c.setLineDash([]);if(bild)motiv(c,m,M,H*.465,28,'#ffd23f')}
})}
// Körperformen: [Schulter, Brust, Taille, Hüfte, Tiefe, Bauch, Arm, Bein]
const FORM=[[.335,.30,.27,.285,.2,.0,1,1],[.40,.345,.265,.27,.215,-.01,1.18,1.05],[.31,.30,.235,.325,.2,.0,.9,1.08],[.355,.35,.375,.365,.27,.085,1.16,1.18],[.285,.25,.225,.24,.17,0,.8,.82],[.40,.375,.355,.335,.25,.03,1.26,1.2]];
function koerper(o,G){const F=FORM[o.f],H=mat(HAUT[o.h],{roughness:.62}),of=STOFF[o.of],hof=STOFF[o.hof],kleid=o.o==7,latz=o.o==9,S=mat(null,{map:stoffTex(o),roughness:o.o==10||o.o==2?.95:.8}),SF=mat(of,{roughness:.85}),HM=mat(hof,{roughness:.9}),BL=.98,dick=o.o==2||o.o==4||o.o==10||o.o==8?.018:0;SF.side=S.side=THREE.DoubleSide;
  const t=dick,sh=F[0],y=BL;
  const ring=[[y-.05,0,0],[y-.05,F[3]*.8+t,F[4]*.86+t],[y+.02,F[3]+t,F[4]+t,F[5]*.3],[y+.20,misch(F[3],F[2],.75)+t,F[4]*.97+t+F[5]*.5,F[5]*.55],[y+.36,F[2]+t,F[4]*.93+t+F[5]*.45,F[5]*.5],[y+.54,F[1]+t,F[4]+t,.01],[y+.68,misch(F[1],sh,.55)+t,F[4]*.98+t,.0],[y+.765,sh*.93,F[4]*.84],[y+.825,sh*.66,F[4]*.66],[y+.865,.14,.125],[y+.867,.115,.108]];
  const tr=o.o==5,tg=rumpf(ring,56,44);{const p=tg.attributes.position,uv=tg.attributes.uv;for(let i=0;i<p.count;i++)uv.setY(i,klemm((p.getY(i)-(y-.03))/.86,0,1))}
  if(tr){netz(rumpf(ring.map(r=>[r[0],Math.max(0,r[1]-.008),Math.max(0,r[2]-.008),r[3]]),44,34),H,G);const g2=rumpf(ring.slice(0,7).map((r,i)=>i==6?[r[0]-.02,r[1]*.98,r[2],r[3]]:r),56,34);const p=g2.attributes.position,uv=g2.attributes.uv;for(let i=0;i<p.count;i++)uv.setY(i,klemm((p.getY(i)-(y-.03))/.86,0,1));netz(g2,S,G);[-1,1].forEach(s=>netz(schlauch([[s*.16,y+.60,F[4]*1.0],[s*.17,y+.73,F[4]*.95],[s*.175,y+.835,F[4]*.45],[s*.175,y+.855,-.02],[s*.17,y+.80,-F[4]*.66],[s*.16,y+.60,-F[4]*1.0]],[.034,.034,.034],{flach:.45,nv:22,n:[0,.3,1]}),SF,G))}else netz(tg,S,G);
  netz(new THREE.CylinderGeometry(.105,.125,.26,24),H,G,0,y+.90,-.01);
  // Kragen
  const ringK=(r,d,yy,m)=>{const n=netz(new THREE.TorusGeometry(r,d,12,40),m,G,0,yy,.005);n.rotation.x=1.45;return n};
  if(o.o==0||o.o==1||o.o==6||o.o==10||latz)ringK(.128,o.o==10?.034:.019,y+.852,o.o==6?mat(kontrast(of)):mat(dunkel(of,.88),{roughness:.9}));
  if(o.o==2){const k=netz(haut(40,14,(u,v)=>{const a=(u-.5)*2*Math.PI,b=v*2*Math.PI,h=sm(-.4,-1,Math.cos(a)),r=.165+Math.cos(b)*(.052+h*.05);return[Math.sin(a)*r*1.12,y+.86+Math.sin(b)*(.058+h*.05)-.05*Math.cos(a)-h*.03,Math.cos(a)*r-.02-h*.07]}),SF,G);[-1,1].forEach(s=>netz(schlauch([[s*.055,y+.80,F[4]*.86],[s*.062,y+.70,F[4]*1.05+t],[s*.058,y+.58,F[4]*1.08+t]],[.0095,.0095,.013],{nu:7}),mat('#f7f6f2'),G))}
  if(o.o==3||o.o==4||o.o==8){const kf=o.o==8?mat('#fbfaf7'):SF;[-1,1].forEach(s=>{const k=netz(haut(12,6,(u,v)=>{const a=misch(.12,Math.PI,u)*s,r=.125+v*.055+.02*Math.sin(v*3.14);return[Math.sin(a)*r*1.05,y+.925-v*(.085+.05*sm(.5,0,u))-.03*sm(.6,0,u),Math.cos(a)*r]}),kf,G);kf.side=THREE.DoubleSide})}
  // Beine
  const rock=o.ho==2&&!kleid&&!latz,kurz=o.ho==1&&!kleid,eng=o.ho==4||kleid,bf=F[7],lx=.135*misch(1,1.12,(F[3]-.24)/.13);
  if(rock||kleid){const m=kleid?mat(null,{map:S.map,roughness:.8}):HM,top=kleid?F[2]:misch(F[3],F[2],.6);const y0=kleid?y+.32:y+.17,y1=kleid?.52:.6;m.side=THREE.DoubleSide;const g2=haut(72,16,(u,v)=>{const a=(u-.5)*2*Math.PI,w=sm(0,1,v),r=misch(top+.012,F[3]+(kleid?.17:.13),Math.pow(v,.8)),f=1+.035*w*Math.sin(a*9);return[Math.sin(a)*r*f,misch(y0,y1,v),Math.cos(a)*(r*.78+F[5]*.4*(1-v))*f+F[5]*.3]});const uv=g2.attributes.uv;if(kleid)for(let i=0;i<uv.count;i++)uv.setY(i,.0+.35*(1-uv.getY(i)));netz(g2,m,G);if(kleid)netz(haut(60,3,(u,v)=>{const a=u*2*Math.PI;return[Math.sin(a)*(F[2]+.018),y+.30+v*.055,Math.cos(a)*(F[4]*.95+F[5]*.9+.018)+F[5]*.02]}),mat(dunkel(of,.65)),G)}
  if(!kleid&&!rock&&!latz){netz(rumpf([[y-.12,0,0],[y-.12,.12,.1],[y-.06,F[3]*.93,F[4]*.93],[y+.02,F[3]+.004,F[4]+.004,F[5]*.3],[y+.07,F[3]*.97,F[4]*.98,F[5]*.3]],44,16),HM,G)}else netz(rumpf([[y-.12,0,0],[y-.12,.12,.1],[y-.05,F[3]*.93,F[4]*.93],[y+.04,F[3]*.9,F[4]*.9]],36,12),latz?HM:kleid?SF:HM,G);
  [-1,1].forEach(s=>{const x=s*lx,B=(m,yo,yu,r,off)=>netz(schlauch([[x*.98,yo,.0],[x*1.03,misch(yo,yu,.5),.012],[x*1.07,yu,0]],r.map(q=>q*bf),{nv:16,nu:20,spitz:off}),m,G);
    if(rock||kleid)B(o.ho==4?HM:H,y-.05,.13,[.115,.092,.082,.062]);
    else if(kurz){B(H,y-.1,.13,[.11,.09,.08,.062]);const g2=haut(24,8,(u,v)=>{const a=u*2*Math.PI,r=misch(.15,.158,v)*bf;return[x*.98+Math.sin(a)*r,misch(y-.03,.56,v),Math.cos(a)*r]});HM.side=THREE.DoubleSide;netz(g2,HM,G)}
    else{B(HM,y-.03,o.s==1?.3:o.s==4?.2:.15,o.s==1||o.s==4?[.146,.115,.1,.075]:eng?[.14,.108,.09,.068]:o.ho==3?[.15,.135,.125,.085]:[.148,.122,.112,.108]);if(o.ho==3)netz(schlauch([[x+s*.142*bf,y-.06,.0],[x*1.03+s*.128*bf,.55,.012],[x*1.07+s*(o.s==1||o.s==4?.075:.09)*bf,o.s==1?.33:o.s==4?.24:.17,0]],[.016,.016,.012],{nu:8,flach:.6}),mat(kontrast(hof)),G);else if(!eng&&o.ho==0&&o.s!=1&&o.s!=4){const u=netz(new THREE.TorusGeometry(.104*bf,.014,8,28),mat(dunkel(hof,1.25)),G,x*1.07,.15,0);u.rotation.x=1.57}}
    // Schuhe
    const sf=STOFF[o.sf],SM=mat(sf,{roughness:o.s==3?.3:.7}),so=mat(o.s==0||o.s==4?'#fbfaf7':dunkel(sf,.45),{roughness:.9}),fx=x*1.1,dr=s*.16,schuh=new THREE.Group();schuh.position.set(fx,0,0);schuh.rotation.y=dr;G.add(schuh);
    const form=(b,h,l,z,m,y0)=>netz(kugelNetz(26,18,(X,Y,Z)=>[X*b*(1+.12*Z),y0+Math.max(0,Y)*h*(Z>.2?1-.34*sm(.2,1,Z):1),z+Z*l]),m,schuh);
    if(o.s==2){form(.078,.10,.155,.05,H,.022);const b=netz(rumpf([[0,0,0],[0,.086,.17],[.026,.086,.17],[.026,0,0]],28,9),so,schuh,0,0,.05);b.scale.x=1;[.10,-.0].forEach(z=>netz(schlauch([[-.085,.02,z],[-.055,.095+(z<.05?.03:0),z],[.055,.095+(z<.05?.03:0),z],[.085,.02,z]],[.016,.018,.016],{nu:8}),SM,schuh))}
    else{form(.094,o.s==3?.105:.12,.18,.055,SM,.03);netz(rumpf([[0,0,0],[0,.098,.186],[.02,.102,.192],[.045,.10,.188],[.045,0,0]],32,12),so,schuh,0,0,.055);
      if(o.s==1||o.s==4){const h=o.s==1?.36:.24;netz(haut(26,8,(u,v)=>{const a=u*2*Math.PI,r=misch(.086,.098*bf+(o.s==1?.026:.018),sm(0,.6,v));return[Math.sin(a)*r,misch(.06,h,v),Math.cos(a)*r*1.05-.01]}),SM,schuh);SM.side=THREE.DoubleSide}
      if(o.s==0||o.s==4)for(let i=0;i<3;i++)netz(schlauch([[-.04,.118-i*.014,.10+i*.034],[0,.137-i*.016,.105+i*.034],[.04,.118-i*.014,.10+i*.034]],[.0075,.0075,.0075],{nu:6,nv:8}),mat(hell(sf)>.8?'#8a8f9c':'#ffffff'),schuh)}
  });
  // Arme mit Gelenken
  const A={},lang=o.o==1||o.o==2||o.o==3||o.o==4||o.o==8||o.o==10,ar=F[6],AM=mat(of,{roughness:.88});if(o.mo==6&&(o.o==3||o.o==1))AM.map=S.map,AM.color.set('#ffffff');
  [-1,1].forEach(s=>{const sg=new THREE.Group(),eg=new THREE.Group();sg.position.set(s*(sh*.90+t*.5),y+.70,-.005);G.add(sg);sg.add(eg);eg.position.y=-.34;A[s]={s:sg,e:eg};const q=lang?1.12:1;
    netz(schlauch([[0,0,0],[0,-.17,0],[0,-.34,0]],[.088*ar*q+dick*.6,.083*ar*q+dick,.072*ar*q+dick],{nu:18}),lang?AM:tr?H:H,sg);netz(schlauch([[0,0,0],[0,-.15,0],[0,-.29,0]],lang?[.074*ar*q+dick,.07*ar+dick,.062*ar+dick]:[.071*ar,.066*ar,.05*ar],{nu:18}),lang?AM:H,eg);
    if(!lang&&!tr){const M2=mat(o.o==6&&!o.mo?of:of,{roughness:.88});M2.side=THREE.DoubleSide;netz(kugel(.098*ar,.098*ar,.1*ar),M2,sg,0,-.005,0);netz(haut(24,6,(u,v)=>{const a=u*2*Math.PI,r=misch(.099,.112,v)*ar;return[Math.sin(a)*r,misch(0,-.20,v),Math.cos(a)*r]}),M2,sg);if(o.o==6){const e=netz(new THREE.TorusGeometry(.111*ar,.011,8,26),mat(kontrast(of)),sg,0,-.19,0);e.rotation.x=1.57}}
    if(o.o==2||o.o==10||o.o==4){const e=netz(new THREE.TorusGeometry(.058*ar+dick*.5,.024,10,24),mat(dunkel(of,.88),{roughness:.95}),eg,0,-.285,0);e.rotation.x=1.57}
    if(o.o==8){const e=netz(new THREE.CylinderGeometry(.062*ar,.062*ar,.05,20),mat('#fbfaf7'),eg,0,-.32,0)}
    const h=new THREE.Group();h.position.y=-.375;eg.add(h);A[s].h=h;netz(kugel(.05,.066,.036),H,h);for(let i=0;i<4;i++)netz(schlauch([[(i-1.5)*.0235,-.035,0],[(i-1.5)*.026,-.082+Math.abs(i-1.6)*.006,.004],[(i-1.5)*.025,-.118+Math.abs(i-1.6)*.011,.014]],[.0155,.0155,.0125],{nv:7,nu:9}),H,h);netz(schlauch([[-s*.03,.005,.012],[-s*.066,-.03,.022],[-s*.072,-.066,.03]],[.019,.0175,.014],{nv:7,nu:9}),H,h)});
  // Zubehör
  const zf=STOFF[o.zf],ZM=mat(zf,{roughness:.9});ZM.side=THREE.DoubleSide;
  if(o.z==1){const st=mat(null,{map:tex(256,64,(c,W,h)=>{c.fillStyle=zf;c.fillRect(0,0,W,h);c.fillStyle=kontrast(zf);for(let i=0;i<W;i+=64)c.fillRect(i,0,18,h)}),roughness:.95});netz(haut(48,12,(u,v)=>{const a=u*2*Math.PI,b=v*2*Math.PI,r=.17+Math.cos(b)*.058;return[Math.sin(a)*r*1.05,y+.885+Math.sin(b)*.066-.022*Math.cos(a),Math.cos(a)*r]}),st,G);const e=mat(zf,{roughness:.95});netz(schlauch([[.09,y+.86,.19],[.115,y+.70,F[4]+t+.045],[.10,y+.42,F[4]*1.02+F[5]+t+.045]],[.055,.066,.07],{flach:.35,nv:18}),e,G)}
  if(o.z==2){netz(haut(40,18,(u,v)=>{const a=misch(Math.PI*.5,Math.PI*1.5,u),w=Math.pow(v,.7),r=misch(sh*.8,sh+.26,w)+.018*w*Math.sin(u*Math.PI*9);return[Math.sin(a)*r,misch(y+.83,.28,v),Math.cos(a)*misch(F[4]*.7+.03,F[4]+.24,w)+(Math.abs(u-.5)>.46?.03:0)]}),ZM,G);netz(schlauch([[-sh*.8,y+.80,.02],[-.12,y+.80,F[4]*.8],[.12,y+.80,F[4]*.8],[sh*.8,y+.80,.02]],[.02,.022,.02],{nv:20}),ZM,G);netz(kugel(.036,.036,.02),mat('#f6bf2c',{metalness:.5,roughness:.3}),G,0,y+.80,F[4]*.86+.02)}
  if(o.z==3){const go=mat('#f6bf2c',{metalness:.55,roughness:.25});netz(schlauch([[-.13,y+.87,-.05],[-.135,y+.80,F[4]*.62],[-.07,y+.68,F[4]+t+.02],[0,y+.63,F[4]+t+.028],[.07,y+.68,F[4]+t+.02],[.135,y+.80,F[4]*.62],[.13,y+.87,-.05]],[.012,.012,.012],{nv:46,nu:8}),go,G);netz(kugel(.045,.045,.018),go,G,0,y+.60,F[4]+t+.034)}
  if(o.z==4){[-1,1].forEach(s=>netz(kugelNetz(20,14,(X,Y,Z)=>[X*.062+s*.055,Y*(.03+.042*Math.max(0,X*s)),Z*.03]),ZM,G,0,y+.83,F[4]*.66+.035));netz(kugel(.023,.027,.028),mat(dunkel(zf,.75)),G,0,y+.83,F[4]*.66+.045)}
  if(o.z==5){netz(kugelNetz(32,24,(X,Y,Z)=>{const e=.55,p=v=>Math.sign(v)*Math.pow(Math.abs(v),e);return[p(X)*.225,p(Y)*.29,p(Z)*.115]}),ZM,G,0,y+.46,-F[4]-.115);netz(kugelNetz(24,18,(X,Y,Z)=>{const e=.6,p=v=>Math.sign(v)*Math.pow(Math.abs(v),e);return[p(X)*.16,p(Y)*.11,p(Z)*.05]}),mat(dunkel(zf,.8)),G,0,y+.33,-F[4]-.235);[-1,1].forEach(s=>netz(schlauch([[s*.19,y+.70,-F[4]-.01],[s*.2,y+.835,-.02],[s*.195,y+.74,F[4]*.86],[s*.21,y+.52,F[4]*1.0+t],[s*(F[2]+t),y+.30,.03]],[.03,.034,.034,.03],{flach:.42,nv:26,n:[0,1,0]}),mat(dunkel(zf,.8)),G))}
  return A}
// Haltung: je Arm [Schulter seitlich, Schulter vor, Schulter dreh, Ellbogen vor, Ellbogen seitlich]
const POSE=[[[.16,.05,0,.22,0],[.16,.05,0,.22,0]],[[.16,.05,0,.22,0],[2.05,.12,0,.12,.75]],[[.78,-.1,0,.25,-1.62],[.78,-.1,0,.25,-1.62]],[[2.55,.1,0,.1,.12],[2.55,.1,0,.1,.12]],[[1.5,.05,0,.1,2.0],[1.5,.05,0,.1,2.0]]];
function haltung(f,t){const o=f.o,P=POSE[o.p],a=t==null?0:t;if(f.A)[-1,1].forEach((s,i)=>{const p=P[i].slice(),g=f.A[s],w=a?Math.sin(a*1.9+i)*.025:0;if(a&&o.p==1&&i==1)p[4]+=Math.sin(a*6.5)*.28;if(a&&o.p==3)p[0]+=Math.sin(a*5+i*3)*.12;g.s.rotation.set(-p[1],0,s*(p[0]+w));g.e.rotation.set(-p[3],0,s*p[4])});
  const z=t==null?0:1;f.kopf.rotation.set(z*Math.sin(a*1.1)*.025,z*Math.sin(a*.7+f.ph)*.12,z*Math.sin(a*.9+f.ph)*.03);f.kopf.position.y=2.28+z*Math.sin(a*1.9)*.006;if(o.p==3)f.G.position.y=z*Math.abs(Math.sin(a*5))*.06}
function bauen(c,nur){const o=lies(c),G=new THREE.Group(),A=nur=='kopf'?null:koerper(o,G),kopf=new THREE.Group();G.add(kopf);kopf.position.set(0,2.28,.03);if(nur!='rumpf')kopfBauen(o,kopf);const sk=[.80,.88,.95,1.02,1.09][o.g],W=new THREE.Group();W.add(G);G.scale.set(misch(sk,1,.35),sk,misch(sk,1,.35));const q=misch(1,1/sk,.62);kopf.scale.set(q*sk/misch(sk,1,.35),q,q*sk/misch(sk,1,.35));
  const f={o,G,W,A,kopf,sk,ph:(o.r+o.of)%6,at:0};haltung(f);return f}
function figur(c){const e=R.fig[c];if(e){e.at=++figur.n;return e}const f=bauen(c);f.at=++figur.n;R.fig[c]=f;
  const l=Object.keys(R.fig);if(l.length>(figur.max||10)){const k=l.sort((x,y)=>R.fig[x].at-R.fig[y].at)[0];weg(R.fig[k]);delete R.fig[k]}return f}
figur.n=0;
function weg(f){f.W.traverse(n=>{if(n.geometry)n.geometry.dispose();if(n.material){if(n.material.map)n.material.map.dispose();n.material.dispose()}})}
// Ausschnitte: ganz = ganzer Körper, kopf = Porträt, oben = Oberkörper
function rahmen(art,x){const f=x.f,ks=2.28*f.sk;return{kopf:[ks+.05,1.42],gesicht:[ks+.06,1.55],augen:[ks+.06,.62],mund:[ks-.17,.66],rumpf:[1.38*f.sk,1.45],bein:[.62*f.sk,1.5],fuss:[.2,.72]}[art]||[1.53,3.4]}
function knips(ziel,c,art,w,h,o){o=o||{};const f=o.klein?bauen(c,{gesicht:1,augen:1,mund:1}[art]?'kopf':{rumpf:1,bein:1,fuss:1}[art]?'rumpf':''):figur(c),r=R.r;haltung(f,o.t);if(o.vor)o.vor(f);f.W.rotation.y=o.dreh==null?(art=='kopf'?-.22:-.16):o.dreh;R.s.add(f.W);const cam=R.cam;const rz=rahmen(art,{f});let m=o.m||rz[0],hoch=o.h||rz[1];
  const d=hoch/2/Math.tan(11*Math.PI/180);cam.aspect=w/h;cam.position.set(0,m+(hoch>2?.42:.12),d);cam.lookAt(0,m,0);cam.updateProjectionMatrix();
  r.setViewport(0,0,w,h);r.setScissor(0,0,w,h);r.setClearColor(0,0);r.clear();r.render(R.s,cam);R.s.remove(f.W);if(o.nach)o.nach(f);if(o.klein)weg(f);
  if(ziel.width!=w)ziel.width=w;if(ziel.height!=h)ziel.height=h;const x=ziel.getContext('2d');x.clearRect(0,0,w,h);
  if(art=='ganz'&&!o.ohneSchatten){x.save();x.translate(w/2,h*.955);x.scale(1,.24);const g=x.createRadialGradient(0,0,0,0,0,h*.15);g.addColorStop(0,'rgba(20,14,40,.42)');g.addColorStop(1,'rgba(20,14,40,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,h*.15,0,7);x.fill();x.restore()}
  if(o.grund){x.fillStyle=GRUND[f.o.bg];x.fillRect(0,0,w,h)}x.drawImage(R.c,0,HOCH-h,w,h,0,0,w,h)}

