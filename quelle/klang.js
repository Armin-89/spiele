// Klänge der Dorfkapelle, alles live berechnet. Tiefe Instrumente haben Obertöne, damit man sie auch aus Handylautsprechern hört.
function Klang(ac){
const aus=ac.createDynamicsCompressor();aus.threshold.value=-14;aus.ratio.value=5;aus.attack.value=.004;aus.release.value=.18;const laut=ac.createGain();laut.gain.value=.72;aus.connect(laut);const gr=ac.createDynamicsCompressor();gr.threshold.value=-4;gr.knee.value=0;gr.ratio.value=20;gr.attack.value=.001;gr.release.value=.08;laut.connect(gr);gr.connect(ac.destination);
// kleiner Raumhall
const hall=ac.createConvolver(),hl=Math.floor(ac.sampleRate*1.1),hb=ac.createBuffer(2,hl,ac.sampleRate);for(let c=0;c<2;c++){const d=hb.getChannelData(c);for(let i=0;i<hl;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/hl,3.2)}hall.buffer=hb;const hg=ac.createGain();hg.gain.value=.16;hall.connect(hg);hg.connect(laut);
const well=l=>ac.createPeriodicWave(new Float32Array(l.length+1),new Float32Array([0].concat(l)));
const W={tr:well([.7,1,.9,.75,.6,.45,.35,.25,.18,.12,.08]),kl:well([1,.05,.75,.05,.5,.07,.28,.06,.14,.05,.08]),th:well([1,.75,.45,.25,.14,.08,.05]),tu:well([.8,1,.8,.55,.35,.22,.14,.08,.05]),po:well([1,.6,.7,.4,.45,.25,.3,.15,.18,.1])};
const P={tr:[.30,.025,2600,5200,.09,5.4,.006],kl:[.34,.03,2300,2600,.07,5,.003],th:[.44,.04,1000,1900,.1,5,.004],tu:[.60,.03,700,1300,.09,0,0],po:[.15,.02,2400,2800,.06,0,0]};
// ---------- echte Aufnahmen (FluidR3, MIT-Lizenz), je Instrument ein paar Töne, dazwischen wird leicht gestimmt ----------
const CDN='https://cdn.jsdelivr.net/npm/',ECHT=n=>CDN+'tonejs-instrument-'+n+'-mp3@1.1.2/',FLUID=CDN+'soundfont-for-samplers@0.0.3/FluidR3_GM/',NT={C:0,Cs:1,Db:1,D:2,Ds:3,Eb:3,E:4,F:5,Fs:6,Gb:6,G:7,Gs:8,Ab:8,A:9,As:10,Bb:10,B:11},GROSS=typeof SATZ!='undefined'&&SATZ=='gross';
// [Ordner, Töne, Lautstärke, Tiefpass, Stimmen (Verstimmung in Cent, Verzögerung in s, Anteil)]
const REG=[[0,0,1]],PAAR=[[-4,0,.75],[6,.013,.6]],AUF={tr:[[ECHT('trumpet'),'As3 Ds4 F4 G4 D5 F5 A5 C6',.19,0,GROSS?PAAR:REG]],kl:[typeof SATZ!='undefined'&&SATZ=='k2'?[FLUID+'clarinet-mp3/','G3 Bb3 Db4 E4 G4 Bb4',.12,2300,REG]:[ECHT('clarinet'),'F3 As3 D4 F4 As4',.13,3000,GROSS?[[3,0,.75],[-6,.017,.55]]:REG]],th:[[ECHT('trombone'),'F2 As2 D3 F3 C4 F4',.16,1900,REG],[ECHT('french-horn'),'D3 F3 A3 C4',.07,0,REG]],tu:[[ECHT('tuba'),'As1 Ds2 F2 As2 D3',.24,0,REG]],po:[[ECHT('trombone'),'As2 D3 F3 C4 F4',.075,2600,REG]]},DA={},WART={};
function lade(ins){if(!AUF[ins]||WART[ins])return;WART[ins]=1;AUF[ins].forEach((a,ei)=>{const l=[];a[1].split(' ').forEach(n=>{const g=n.slice(0,-1),z=+n.slice(-1);fetch(a[0]+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ja,nein)=>ac.decodeAudioData(b,ja,nein))).then(b=>{const d=b.getChannelData(0),sr=b.sampleRate;let pk=0;for(let i=0;i<d.length;i++)pk=Math.max(pk,Math.abs(d[i]));let on=0;while(on<d.length&&Math.abs(d[on])<pk*.05)on++;let s=0,k=0;for(let i=on+Math.floor(sr*.3);i<on+sr*.7&&i<d.length;i++){s+=d[i]*d[i];k++}l.push({m:NT[g]+12*(z+1),b,ab:Math.max(0,on/sr-.004),g:a[2]/Math.max(.005,Math.sqrt(s/Math.max(1,k)))});DA[ins]=DA[ins]||[];DA[ins][ei]=l}).catch(()=>{})})})}
// Tuba: Obertöne dazu, sonst hört man sie aus dem Handy nicht
const wsh=ac.createWaveShaper(),kur=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;kur[i]=Math.tanh(x*7+.5)-Math.tanh(.5)}wsh.curve=kur;const hoch=ac.createBiquadFilter();hoch.type='highpass';hoch.frequency.value=230;const hochg=ac.createGain();hochg.gain.value=.4;const tief=ac.createBiquadFilter();tief.type='lowpass';tief.frequency.value=1500;wsh.connect(hoch);hoch.connect(tief);tief.connect(hochg);hochg.connect(aus);
const mensch=()=>(Math.random()-.5);
function aufnahme(ins,p,t,d,v){const g=ac.createGain(),kurz=d<.36,bis=t+Math.max(.09,kurz?d*.8:d),O=[],r={tr:.045,kl:.05,th:.07,tu:.06,po:.05}[ins],vv=v*(1+.14*mensch());if(ins=='kl'){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vv,t+.03)}else g.gain.setValueAtTime(vv,t);
  // lange Töne: kurz ansetzen, dann leicht zurück, wie beim Blasen
  if(d>.5){g.gain.setValueAtTime(vv,t+.09);g.gain.linearRampToValueAtTime(vv*.82,t+.3)}g.gain.setTargetAtTime(0,bis,r);
  p.forEach(x=>DA[ins].forEach((l,ei)=>{if(!l||!l.length)return;const a=AUF[ins][ei];let b=l[0];l.forEach(q=>{if(Math.abs(q.m-x-.3)<Math.abs(b.m-x-.3))b=q});let z=g;if(a[3]){z=ac.createBiquadFilter();z.type='lowpass';z.frequency.value=a[3];z.Q.value=.3;z.connect(g)}
    a[4].forEach(q=>{const s=ac.createBufferSource(),h=ac.createGain(),t0=t+q[1]*(1+mensch()*.6);s.buffer=b.b;s.playbackRate.value=Math.pow(2,(x-b.m)/12+(q[0]+mensch()*5)/1200);h.gain.setValueAtTime(b.g*q[2],t0);s.connect(h);h.connect(z);s.start(t0,b.ab);s.stop(bis+r*7+.03);O.push(s)})}));raus(g);if(ins=='tu')g.connect(wsh);
  return{ende(){const n=ac.currentTime;if(n>bis)return;try{const m=Math.max(n,t+.07);g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(vv*.85,n);g.gain.setTargetAtTime(0,m,r);O.forEach(o=>o.stop(m+r*7+.03))}catch(e){}}}}
const rl=Math.floor(ac.sampleRate*1.2),rb=ac.createBuffer(1,rl,ac.sampleRate),rd=rb.getChannelData(0);for(let i=0;i<rl;i++)rd[i]=Math.random()*2-1;
const raus=(g,pan)=>{g.connect(aus);g.connect(hall)};
function rausch(t,d,typ,f,q,v){const n=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();n.buffer=rb;b.type=typ;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(b);b.connect(g);raus(g);n.start(t,Math.random()*.1);n.stop(t+d+.02)}
function dum(t,f1,f2,d,v,typ){const o=ac.createOscillator(),g=ac.createGain();o.type=typ||'sine';o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d*.5);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);raus(g);o.start(t);o.stop(t+d+.02)}
const LEER={ende(){}};
// spielt Töne (Midi) ab Zeit t für d Sekunden; ende() lässt sie früher ausklingen
function spiel(ins,p,t,d,v){v=v==null?1:v;t=Math.max(t,ac.currentTime+.002);
  if(ins=='sz'){p.forEach(x=>{if(x==0){dum(t,170,58,.26,.95*v);dum(t,420,120,.05,.4*v,'triangle')}else if(x==1){rausch(t,.17,'highpass',1500,.7,.42*v);dum(t,250,170,.1,.45*v,'triangle')}else if(x==2){rausch(t,1.1,'highpass',5200,.5,.34*v);rausch(t,.35,'bandpass',8200,2,.3*v)}else rausch(t,.07,'highpass',7600,.8,.32*v)});return LEER}
  if(ins=='gl'){p.forEach(x=>{const f=440*Math.pow(2,(x-69)/12);[[1,.34,1.5],[2.76,.12,.7],[5.4,.05,.3]].forEach(a=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*a[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a[1]*v,t+.003);g.gain.exponentialRampToValueAtTime(.0008,t+a[2]);o.connect(g);raus(g);o.start(t);o.stop(t+a[2]+.02)})});return LEER}
  if(DA[ins]&&DA[ins][0])return aufnahme(ins,p,t,d,v);
  const q=P[ins]||P.tr,g=ac.createGain(),fi=ac.createBiquadFilter(),O=[];fi.type='lowpass';fi.Q.value=.8;const bis=t+Math.max(.09,d);fi.frequency.setValueAtTime(q[2]*.45,t);fi.frequency.linearRampToValueAtTime(q[3],t+q[1]*1.6);fi.frequency.linearRampToValueAtTime(q[2],t+q[1]*1.6+.16);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(q[0]*v,t+q[1]);g.gain.linearRampToValueAtTime(q[0]*v*.74,t+q[1]+.13);g.gain.setTargetAtTime(0,bis,q[4]*.45);
  p.forEach(x=>{const f=440*Math.pow(2,(x-69)/12);[0].forEach(c=>{const o=ac.createOscillator();o.setPeriodicWave(W[ins]||W.tr);o.frequency.value=f;o.detune.value=c;if(ins=='tr'||ins=='th'||ins=='tu'){o.frequency.setValueAtTime(f*.985,t);o.frequency.linearRampToValueAtTime(f,t+.035)}
    if(q[6]&&d>.45){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=q[5];lg.gain.setValueAtTime(0,t+.22);lg.gain.linearRampToValueAtTime(f*q[6],t+.5);l.connect(lg);lg.connect(o.frequency);l.start(t);O.push(l)}
    o.connect(fi);o.start(t);O.push(o)})});fi.connect(g);raus(g);O.forEach(o=>o.stop(bis+q[4]*4));
  return{ende(){const n=ac.currentTime;if(n>bis)return;try{g.gain.cancelScheduledValues(n);g.gain.setTargetAtTime(0,Math.max(n,t+.06),q[4]*.45);O.forEach(o=>o.stop(Math.max(n,t)+q[4]*4+.08))}catch(e){}}}}
// daneben getippt: kurzer Schnarrton, leise
const quak=()=>{const t=ac.currentTime;dum(t,150,95,.13,.2,'sawtooth')};
const klick=(t,hoch)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=hoch?1500:1050;g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g);g.connect(aus);o.start(t);o.stop(t+.08)};
const jubel=()=>{const t=ac.currentTime+.05;for(let i=0;i<60;i++)rausch(t+Math.random()*2.6,.05,'bandpass',900+Math.random()*1700,1.3,.10+.12*Math.random())};
return{lade,echt:ins=>!!DA[ins],spiel,quak,klick,jubel,laut}}
