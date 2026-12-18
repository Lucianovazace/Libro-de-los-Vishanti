// Uso: node tools/merge-portadas.js <archivo-data.js> <CONST_PORTADAS> <parche.json>
// Agrega SOLO claves faltantes a cada vol del mapa (no toca claves ni títulos existentes). Una línea por vol: `    "vol": {...},`
const fs=require('fs'),vm=require('vm');
const [file,cname,pf]=process.argv.slice(2);
let src=fs.readFileSync(file,'utf8');const patch=JSON.parse(fs.readFileSync(pf,'utf8'));
const m=src.match(new RegExp('const '+cname+' = \\{'));if(!m){console.error('no const');process.exit(1)}
const start=m.index;const end=src.indexOf('\n};',start);
let block=src.slice(start,end);let add=0,skip=0;
for(const [vol,o] of Object.entries(patch)){
  const re=new RegExp('^(    "'+vol.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'": )(\\{.*\\})(,?)$','m');
  const mm=block.match(re);let cur={};
  if(mm){cur=JSON.parse(mm[2]);}
  for(const [k,v] of Object.entries(o)){if(k in cur)skip++;else{cur[k]=v;add++}}
  const line='    "'+vol+'": '+JSON.stringify(cur);
  if(mm)block=block.replace(re,(a,p,b,c)=>line+c);
  else block=block.replace(/,?$/,',')+'\n'+line;
}
src=src.slice(0,start)+block+src.slice(end);fs.writeFileSync(file,src);console.log('agregadas',add,'ya existían',skip);
