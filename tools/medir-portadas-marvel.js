// Mide tarjetas de runs USA sin clave propia en *_PORTADAS. Uso: node tools/medir-portadas-marvel.js [--detalle categoria]
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const src=fs.readFileSync(path.join(root,'script.js'),'utf8');
const ids=eval(src.match(/const RUNS_MARVEL_IDS = (\[[^\]]*\])/)[1]);
const files=['flash-data.js',...fs.readdirSync(root).filter(f=>/-data\.js$/.test(f)&&f!=='flash-data.js')];
const stats={},det={};
const stub=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='length'?0:k==='forEach'?()=>{}:stub(),apply:()=>stub(),set:()=>true});
const sb={console,window:stub(),document:stub(),localStorage:stub(),setTimeout:()=>{},addEventListener:()=>{}};sb.globalThis=sb;vm.createContext(sb);
let code='';
for(const f of files){code+=fs.readFileSync(path.join(root,f),'utf8')+'\n;\n';}
// envolver construirEntradasRun: reemplazar su definición por una versión medidora
code=code.replace('function construirEntradasRun(series, categoria, etiquetaPoster) {','function construirEntradasRun(series, categoria, etiquetaPoster) { __medir(series,categoria);');
sb.__medir=(series,cat)=>{
  series.forEach(s=>{
    const items=[];
    (s.numeros||[]).forEach(n=>items.push('#'+(Array.isArray(n)?n[0]:n)));
    (s.rangos||[]).forEach(([a,b])=>{for(let i=a;i<=b;i++)items.push('#'+i)});
    (s.extras||[]).forEach(x=>items.push(Array.isArray(x)?x[0]:x));
    const m=s.portadas||{};
    items.forEach(t=>{ if(!m[t]){ stats[cat]=(stats[cat]||0)+1; ((det[cat]=det[cat]||{})[s.vol]=det[cat][s.vol]||[]).push(t);} });
  });
};
for(const f of files){try{vm.runInContext(fs.readFileSync(path.join(root,f),'utf8').replace('function construirEntradasRun(series, categoria, etiquetaPoster) {','function construirEntradasRun(series, categoria, etiquetaPoster) { __medir(series,categoria);'),sb,{filename:f});}catch(e){console.error('ERR',f,e.message.slice(0,80))}}
const all=Object.entries(stats).sort((a,b)=>b[1]-a[1]);
const arg=process.argv.indexOf('--detalle');
if(arg>0){const c=process.argv[arg+1];for(const [v,l] of Object.entries(det[c]||{}))console.log(v,l.length,l.slice(0,60).join(' '));}
else{let tm=0;for(const [c,n] of all){const mv=ids.includes(c);if(mv)tm+=n;console.log((mv?'M ':'  ')+c.padEnd(32)+n);}console.log('TOTAL Marvel',tm);}
