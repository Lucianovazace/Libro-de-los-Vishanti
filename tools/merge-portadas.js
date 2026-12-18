// Uso: node tools/merge-portadas.js <archivo-data.js> <CONST_PORTADAS> <parche.json>
// Agrega SOLO claves faltantes a cada vol del mapa (no toca claves ni títulos existentes). Una línea por vol: `    "vol": {...},`
const fs=require('fs'),vm=require('vm');
const [file,cname,pf,sname]=process.argv.slice(2);
// Si se pasa SERIES (4º arg), se descartan claves que no son tarjetas de esa serie.
let items={};
if(sname){const stub=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='length'?0:k==='forEach'?()=>{}:stub(),apply:()=>stub(),set:()=>true});
const ctx=vm.createContext({console,window:stub(),document:stub(),localStorage:stub(),setTimeout(){},addEventListener(){}});
vm.runInContext(fs.readFileSync('flash-data.js','utf8'),ctx);ctx.sn=sname;
vm.runInContext(fs.readFileSync(file,'utf8')+'\n;globalThis.__S=eval(sn);',ctx);
ctx.__S.forEach(s=>{const it=new Set();(s.numeros||[]).forEach(n=>it.add('#'+(Array.isArray(n)?n[0]:n)));(s.rangos||[]).forEach(([a,b])=>{for(let i=a;i<=b;i++)it.add('#'+i)});(s.extras||[]).forEach(x=>it.add(Array.isArray(x)?x[0]:x));items[s.vol]=it;});}
let src=fs.readFileSync(file,'utf8');const patch=JSON.parse(fs.readFileSync(pf,'utf8'));
const m=src.match(new RegExp('const '+cname+' = \\{'));if(!m){console.error('no const');process.exit(1)}
if(src.includes('const '+cname+' = {};')){src=src.replace('const '+cname+' = {};','const '+cname+' = {\n};');}
const m2=src.match(new RegExp('const '+cname+' = \\{'));const start=m2.index;const end=src.indexOf('\n};',start);
let block=src.slice(start,end);let add=0,skip=0,ign=0;
for(const [vol,o] of Object.entries(patch)){
  const re=new RegExp('^(    "'+vol.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'": )(\\{.*\\})(,?)$','m');
  const mm=block.match(re);let cur={};
  if(mm){cur=JSON.parse(mm[2]);}
  for(const [k,v] of Object.entries(o)){if(sname&&!(items[vol]&&items[vol].has(k))){ign++;continue}if(k in cur)skip++;else{cur[k]=v;add++}}
  const line='    "'+vol+'": '+JSON.stringify(cur);
  if(mm)block=block.replace(re,(a,p,b,c)=>line+c);
  else block=(/\{$/.test(block)?block:block.replace(/,?$/,','))+'\n'+line;
}
src=src.slice(0,start)+block+src.slice(end);fs.writeFileSync(file,src);console.log('agregadas',add,'ya existían',skip,'ignoradas (no son tarjetas)',ign);
