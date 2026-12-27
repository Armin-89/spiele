// Musiker mit 3D-Instrumenten: Figur, Haltung und Instrument werden einmal gezeichnet und dann als Bild bewegt.
var MUSIKER=(function(){
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
// Arm so beugen, dass die Hand am Ziel liegt
function greif(f,s,ziel,pol){const a=f.A[s];a.s.updateMatrix();const S=a.s.position.clone(),Z=V(...ziel),L1=.34,L2=.42,d=Z.clone().sub(S);let l=Math.min(d.length(),L1+L2-.005);d.normalize();const c=(L1*L1+l*l-L2*L2)/(2*L1*l),w=Math.sqrt(Math.max(0,1-c*c)),P=pol?V(...pol):V(s*.7,-1,-.15);P.sub(d.clone().multiplyScalar(P.dot(d))).normalize();
  const o=d.clone().multiplyScalar(c).add(P.multiplyScalar(w)),u=d.clone().multiplyScalar(l).sub(o.clone().multiplyScalar(L1)).normalize(),ab=V(0,-1,0),q1=new THREE.Quaternion().setFromUnitVectors(ab,o),q2=new THREE.Quaternion().setFromUnitVectors(ab,u);a.s.quaternion.copy(q1);a.e.quaternion.copy(q1.clone().invert().multiply(q2))}
const trichter=(T,m,g,prof)=>T.netz(new THREE.LatheGeometry(prof.map(p=>new THREE.Vector2(p[0],p[1])),36),m,g);
const BELL=(r,l,r0)=>{const p=[];for(let i=0;i<=14;i++){const t=i/14;p.push([r0+(r-r0)*Math.pow(t,3.4),t*l])}p.push([r*1.02,l+.012],[r*.97,l+.012]);for(let i=13;i>=4;i--){const t=i/14;p.push([Math.max(.01,r0+(r-r0)*Math.pow(t,3.4)-.012),t*l])}return p};
const BAU={
tr(T,g,k){const m=T.mat('#f3b62e',{metalness:.62,roughness:.24}),s=T.mat('#e9edf2',{metalness:.5,roughness:.25});m.side=THREE.DoubleSide;const h=new THREE.Group();g.add(h);h.position.set(0,2.05,.40);h.rotation.x=-.02-k*.34;
  T.netz(T.schlauch([[0,0,0],[0,0,.1],[0,0,.55]],[.02,.017,.02]),m,h);const mu=T.netz(new THREE.CylinderGeometry(.034,.018,.07,18),s,h,0,0,.0);mu.rotation.x=-Math.PI/2;
  T.netz(T.schlauch([[0,0,.5],[0,-.01,.66],[0,-.075,.70],[0,-.145,.64],[0,-.15,.4],[0,-.15,.16],[0,-.11,.09],[.0,-.055,.12],[0,-.04,.3]],[.022,.022,.022,.022,.022],{nv:50}),m,h);
  const b=trichter(T,m,h,BELL(.18,.62,.024));b.rotation.x=Math.PI/2;b.position.set(0,-.04,.3);
  [.25,.33,.41].forEach((z,i)=>{T.netz(new THREE.CylinderGeometry(.03,.03,.2,18),m,h,.0,-.09,z);T.netz(new THREE.CylinderGeometry(.012,.012,.07,10),s,h,0,.04-(i==(k?0:2)?.03:0),z);T.netz(new THREE.CylinderGeometry(.026,.026,.012,14),s,h,0,.075-(i==(k?0:2)?.03:0),z)});
  const c=Math.cos(h.rotation.x),q=Math.sin(h.rotation.x),pt=(y,z)=>[y*c-z*q+2.05,y*q+z*c+.40];const a=pt(-.12,.29),e=pt(.05,.27);return{L:[-.07,a[0],a[1]],R:[.08,e[0],e[1]],dreh:-.72}},
kl(T,g,k){const m=T.mat('#1d1a22',{roughness:.35}),s=T.mat('#dfe5ec',{metalness:.55,roughness:.25});m.side=THREE.DoubleSide;const h=new THREE.Group();g.add(h);h.position.set(0,2.06,.40);h.rotation.x=-.62-k*.34;
  T.netz(T.schlauch([[0,0,-.02],[0,-.1,0],[0,-.2,.0]],[.014,.027,.032]),m,h);T.netz(T.schlauch([[0,-.18,0],[0,-.5,0],[0,-.92,0]],[.034,.034,.036]),m,h);const b=trichter(T,m,h,BELL(.085,.2,.034));b.rotation.x=Math.PI;b.position.y=-.88;[-.2,-.5,-.86].forEach(y=>{const r=T.netz(new THREE.TorusGeometry(.036,.008,8,22),s,h,0,y,0);r.rotation.x=1.57});
  for(let i=0;i<7;i++){const y=-.27-i*.082;T.netz(new THREE.SphereGeometry(.02,12,8),s,h,0,y,.034).scale.z=.5}T.netz(T.schlauch([[.036,-.24,.01],[.04,-.5,.01],[.036,-.82,.01]],[.007,.007,.007],{nu:7}),s,h);
  const c=Math.cos(h.rotation.x),q=Math.sin(h.rotation.x),pt=y=>[y*c+2.06,y*q+.40];const a=pt(-.38),e=pt(-.63);return{L:[-.05,a[0],a[1]],R:[.05,e[0],e[1]]}},
th(T,g,k){return blech(T,g,k,1)},
tu(T,g,k){return blech(T,g,k,1.42)},
po(T,g,k){const m=T.mat('#f3b62e',{metalness:.62,roughness:.24}),s=T.mat('#e9edf2',{metalness:.5,roughness:.25});m.side=THREE.DoubleSide;const h=new THREE.Group();g.add(h);h.position.set(0,2.05,.40);h.rotation.x=.16-k*.16;const z=1.02+k*.34;
  const mu=T.netz(new THREE.CylinderGeometry(.042,.02,.08,18),s,h,0,0,0);mu.rotation.x=-Math.PI/2;
  T.netz(T.schlauch([[0,0,0],[0,0,.4],[0,0,z]],[.017,.017,.017]),s,h);T.netz(T.schlauch([[0,-.17,.12],[0,-.17,.5],[0,-.17,z]],[.017,.017,.017]),s,h);T.netz(T.schlauch([[0,0,z-.35],[0,0,z+.02],[0,-.085,z+.11],[0,-.17,z+.02],[0,-.17,z-.35]],[.024,.024,.024,.024,.024],{nv:40}),m,h);[.14,z-.36].forEach(q=>T.netz(T.schlauch([[0,.0,q],[0,-.17,q]],[.012,.012],{nu:8,nv:4}),s,h));
  T.netz(T.schlauch([[0,-.17,.14],[-.03,-.17,-.02],[-.17,-.12,-.25],[-.25,.02,-.42],[-.25,.15,-.40],[-.25,.19,-.2],[-.25,.19,.0]],[.02,.02,.022,.024,.026,.028,.03],{nv:60}),m,h);
  const b=trichter(T,m,h,BELL(.22,.74,.031));b.rotation.x=Math.PI/2;b.position.set(-.25,.19,-.02);T.netz(T.schlauch([[-.25,.17,.1],[-.12,.05,.1],[0,-.15,.13]],[.011,.011,.011],{nu:8}),s,h);
  const c=Math.cos(h.rotation.x),q=Math.sin(h.rotation.x),pt=(y,w)=>[y*c-w*q+2.05,y*q+w*c+.40],a=pt(-.1,.14),e=pt(-.12,Math.min(.62,z-.42));return{L:[-.07,a[0],a[1]],R:[.06,e[0],e[1]],dreh:-.8}},
sz(T,g,k){const r=T.mat('#d92b3c',{roughness:.35}),w=T.mat('#fffaf0',{roughness:.7}),go=T.mat('#f3c23c',{metalness:.6,roughness:.25}),st=T.mat('#d9a25c'),h=new THREE.Group();go.side=THREE.DoubleSide;g.add(h);h.position.set(-.05,1.2,.50);h.rotation.x=.34;h.rotation.z=.05;
  T.netz(new THREE.CylinderGeometry(.33,.33,.3,40),r,h);T.netz(new THREE.CylinderGeometry(.32,.32,.31,40),w,h);[.14,-.14].forEach(y=>{const t=T.netz(new THREE.TorusGeometry(.335,.02,10,44),go,h,0,y,0);t.rotation.x=1.57});for(let i=0;i<10;i++){const a=i/10*6.283;T.netz(T.schlauch([[Math.sin(a)*.337,.13,Math.cos(a)*.337],[Math.sin(a+.31)*.34,-.13,Math.cos(a+.31)*.34]],[.007,.007],{nu:6,nv:4}),w,h)}
  // Becken am Ständer
  T.netz(T.schlauch([[.72,.0,.1],[.72,.8,.1],[.72,1.5,.1]],[.016,.014,.012],{nu:8}),T.mat('#aeb5c0',{metalness:.5,roughness:.3}),g);[0,2.1,4.2].forEach(a=>T.netz(T.schlauch([[.72,.3,.1],[.72+Math.sin(a)*.2,.02,.1+Math.cos(a)*.2]],[.013,.013],{nu:7,nv:4}),T.mat('#aeb5c0',{metalness:.5,roughness:.3}),g));
  const b=trichter(T,go,g,[[0,.05],[.05,.045],[.08,.02],[.3,-.015],[.302,-.02],[.08,.01],[0,.035]]);b.position.set(.72,1.52,.1);b.rotation.set(.3,0,k?-.28:.1);
  const stock=(a,b_)=>{T.netz(T.schlauch([a,[(a[0]+b_[0])/2,(a[1]+b_[1])/2,(a[2]+b_[2])/2],b_],[.016,.014,.011],{nu:8}),st,g);T.netz(new THREE.SphereGeometry(.022,12,8),w,g,b_[0],b_[1],b_[2])};
  const L=k?[-.36,1.74,.42]:[-.32,1.45,.52],R=k?[.36,1.46,.5]:[.44,1.78,.36];stock(L,k?[-.16,2.02,.62]:[-.10,1.37,.70]);stock(R,k?[.08,1.36,.68]:[.66,1.98,.5]);return{L,R,dreh:-.1}},
gl(T,g,k){const h=new THREE.Group(),F=['#e8384f','#f58a2c','#f9cf3a','#5cc45a','#27b0a8','#3f8ff0','#7d5be8','#ef6fb0'],st=T.mat('#a86a35'),w=T.mat('#fffaf0');g.add(h);h.position.set(0,1.12,.62);h.rotation.x=.42;
  for(let i=0;i<8;i++){T.netz(new THREE.BoxGeometry(.115,.03,.52-i*.032),T.mat(F[i],{metalness:.25,roughness:.25}),h,(i-3.5)*.135,.04,0);[-1,1].forEach(s=>T.netz(new THREE.SphereGeometry(.011,8,6),w,h,(i-3.5)*.135,.058,s*(.2-i*.013)))}
  [-1,1].forEach(s=>{const q=T.netz(new THREE.BoxGeometry(1.14,.05,.045),st,h,0,-.005,s*.16);q.rotation.y=s*.10});[-1,1].forEach(s=>{T.netz(T.schlauch([[s*.42,1.08,.5],[s*.5,.03,.3]],[.024,.02],{nu:9,nv:6}),st,g);T.netz(T.schlauch([[s*.42,1.05,.72],[s*.5,.03,.95]],[.024,.02],{nu:9,nv:6}),st,g)});
  const s2=(a,b,f)=>{T.netz(T.schlauch([a,b],[.012,.01],{nu:7,nv:4}),st,g);T.netz(new THREE.SphereGeometry(.042,16,12),T.mat(f,{roughness:.4}),g,b[0],b[1],b[2])};const L=k?[-.30,1.42,.5]:[-.30,1.5,.48],R=k?[.30,1.52,.48]:[.30,1.42,.5];s2(L,k?[-.17,1.21,.74]:[-.18,1.62,.76],'#ff5b8a');s2(R,k?[.2,1.64,.76]:[.17,1.21,.74],'#3f8ff0');return{L,R,dreh:-.14}}};
// Tenorhorn und Tuba: ovales Rohr vor dem Bauch, Trichter nach oben
function blech(T,g,k,gr){const m=T.mat('#f3b62e',{metalness:.62,roughness:.24}),s=T.mat('#e9edf2',{metalness:.5,roughness:.25}),h=new THREE.Group();m.side=THREE.DoubleSide;g.add(h);const tu=gr>1.2;h.position.set(tu?.12:.1,tu?1.24:1.34,tu?.46:.42);h.rotation.set(-.06-k*.05,0,(tu?-.12:-.1)-k*.1);
  const o=(a,b,z,r)=>{const p=[];for(let i=0;i<=16;i++){const t=i/16*6.283;p.push([Math.sin(t)*a,Math.cos(t)*b,z+Math.sin(t*.5)*.02])}T.netz(T.schlauch(p,[r,r,r],{nv:54,nu:12,spitz:1}),m,h)};
  const a=tu?.27:.19,b=tu?.46:.35,r=tu?.056:.038;o(a,b,0,r);o(a*.62,b*.66,.03,r*.62);
  // Trichter steigt links hoch (vom Betrachter rechts)
  const be=trichter(T,m,h,BELL(tu?.34:.225,tu?.86:.66,r*1.15));be.position.set(a*.98,tu?.14:.06,0);be.rotation.z=tu?-.34:-.36;
  T.netz(T.schlauch([[a,-.2,0],[a*1.02,0,0],[a*.98,tu?.2:.12,0]],[r,r*1.15,r*1.25]),m,h);
  // Mundrohr
  const mz=V(0,2.05,.44);h.updateMatrix();const inv=new THREE.Matrix4().copy(h.matrix).invert(),q=mz.clone().applyMatrix4(inv);T.netz(T.schlauch([[-a*.7,b*.55,.02],[-a*.65,b*.98,.03],[q.x-.07,q.y-.06,q.z+.05],[q.x,q.y,q.z]],[r*.5,.018,.016,.016],{nv:26}),m,h);const mu=T.netz(new THREE.CylinderGeometry(tu?.044:.038,.02,.07,18),s,h,q.x,q.y,q.z-.02);mu.rotation.x=-1.4;
  [-1,0,1].forEach((x,i)=>{const X=x*(tu?.09:.074)-.02;T.netz(new THREE.CylinderGeometry(tu?.04:.033,tu?.04:.033,tu?.3:.24,18),m,h,X,-.02,.075);T.netz(new THREE.CylinderGeometry(tu?.043:.036,tu?.043:.036,.02,18),s,h,X,tu?.14:.11,.075);T.netz(new THREE.CylinderGeometry(.012,.012,.07,8),s,h,X,(tu?.18:.15)-(i==(k?1:2)?.03:0),.075);T.netz(new THREE.CylinderGeometry(.028,.028,.013,14),s,h,X,(tu?.215:.185)-(i==(k?1:2)?.03:0),.075)});
  const R=V(-.0,tu?.21:.19,.12).applyMatrix4(h.matrix),L=V(a*1.0,-.16,.07).applyMatrix4(h.matrix);return{L:[-(tu?.2:.12),tu?1.12:1.22,.5],R:[R.x-.0,R.y,R.z],Lr:L,dreh:tu?-.16:-.2,tausch:1}}
let laeuft=[];
function weg(g){g.traverse(n=>{if(n.geometry)n.geometry.dispose();if(n.material)n.material.dispose()});g.parent&&g.parent.remove(g)}
// zeichnet Figur c mit Instrument in ein Canvas; k = 0 Ruhe, 1 Schlag
function bild(z,c,ins,k,w,h,nur){let g=null,an=[];return FIG.knips(z,c,'ganz',w,h,{ohneSchatten:nur,dreh:nur?{po:-1.2,tr:-1.25,kl:-1.1,sz:-.1}[ins]||-.2:{po:-.8,tr:-.72,kl:-.42,th:-.2,tu:-.16,sz:-.1,gl:-.14}[ins],m:nur?1.5:1.66,h:nur?1.35:3.7,vor(f){g=new THREE.Group();f.G.add(g);const r=BAU[ins](FIG.teile,g,k);greif(f,-1,r.L,r.PL);greif(f,1,r.R,r.PR);f.kopf.rotation.x=-.04*k;if(nur){f.W.rotation.y=0;f.W.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(g),q=b.getSize(V(0,0,0)),m=b.getCenter(V(0,0,0)),e=({tr:1.05,kl:1.3,gl:1.1}[ins]||1.12)/Math.max(q.x,q.y,q.z),S=f.G.scale;g.scale.setScalar(e);g.position.set(-m.x*e/S.x,1.5/S.y-m.y*e/S.y,-m.z*e/S.z);f.G.children.forEach(x=>{if(x!==g&&x.visible){x.visible=false;an.push(x)}})}},nach(f){an.forEach(x=>{x.visible=true});weg(g)}})}
return{bild,BAU}})();
