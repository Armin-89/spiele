// Übersetzt den lesbaren Quellcode für alte Handys (ES5) und legt die fertigen Dateien in den Zielordner.
// Aufruf in diesem Ordner:  npm install  und dann  node bau.js [Zielordner]   (ohne Angabe: ein Ordner höher)
const path=require('path'),ZIEL=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const lies=n=>n=='figur.js'?lies('figur.teil1.js')+lies('figur.teil2.js'):require('fs').readFileSync(path.join(__dirname,n),'utf8');
const b=require('@babel/core'),fs=require('fs'),ac=require('acorn');
for(const f of ['alle-gegen-alle','turmzoff','taktlos','blitzbirne','statistik','zack','rausda','krakel','werbin','wuerfel','kapelle','schubser','triathlon','index']){const s=lies(f=='index'?'index.src.html':f+'.html'),i=s.lastIndexOf('<script>')+8,j=s.lastIndexOf('</script>');
const r=b.transformSync(s.slice(i,j),{sourceType:'script',configFile:false,babelrc:false,compact:false,comments:false,presets:[['@babel/preset-env',{targets:{ie:'11'},modules:false}]]}).code;
let c=r;try{ac.parse(c,{ecmaVersion:5})}catch(e){console.log(f,e.message,c.slice(e.pos-60,e.pos+60))}
if(/regeneratorRuntime\b/.test(c)&&!/function _regenerator/.test(c))console.log('regenerator fehlt');
c=require('esbuild').transformSync(c,{minifyWhitespace:true,target:'es5',charset:'utf8',legalComments:'none',lineLimit:300}).code;const out=s.slice(0,i)+'\n// Automatisch für alte Handys übersetzt. Lesbare Fassung: Ordner quelle\n'+c.replace(/<\/script/g,'<\\/script')+'\n'+s.slice(j);
fs.writeFileSync(`${ZIEL}/${f}.html`,out);console.log(f,Buffer.byteLength(out))}
// alle anderen Inline-Skripte müssen ES5 sein
for(const f of ['alle-gegen-alle','turmzoff','taktlos','blitzbirne','statistik','zack','rausda','krakel','werbin','wuerfel','kapelle','schubser','triathlon','index'])for(const m of fs.readFileSync(`${ZIEL}/${f}.html`,'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g))try{ac.parse(m[1],{ecmaVersion:5});console.log('ES5')}catch(e){console.log('nicht ES5',e.message,m[1].length)}

for(const F of ['fragen','musik','blitz','tisch','figur','spieler','solo','buehne','turm3d','kanone','bilder','malwoerter','bilder2','wuerfel3d','lieder','klang','kapelle3d','wiese','tri3d']){const s=lies(F+'.js');let c=b.transformSync(s,{sourceType:'script',configFile:false,babelrc:false,comments:false,presets:[['@babel/preset-env',{targets:{ie:'11'},modules:false}]]}).code;c=require('esbuild').transformSync(c,{minifyWhitespace:true,minifyIdentifiers:F=='figur',minifySyntax:F=='figur',target:'es5',charset:'utf8',lineLimit:300}).code;ac.parse(c,{ecmaVersion:5});fs.writeFileSync(ZIEL+'/'+F+'.js',c);console.log(F,Buffer.byteLength(c),Buffer.byteLength(s))}
fs.copyFileSync(path.join(__dirname,'tisch.css'),path.join(ZIEL,'tisch.css'));
