// Uso: node tools/merge-portadas-tail.js <data.js> <CONST_PORTADAS> <parche.json>
// Inserta un bloque justo antes de `X_SERIES.forEach(s => { s.portadas = ...` que agrega SOLO claves faltantes (no pisa nada).
// Sirve cuando el mapa se arma en varios bloques (Object.assign de vol completos) y merge-portadas.js queda pisado.
const fs=require('fs');const [file,cname,pf]=process.argv.slice(2);
let src=fs.readFileSync(file,'utf8');const patch=JSON.parse(fs.readFileSync(pf,'utf8'));
const re=new RegExp('^[A-Z_]+_SERIES\\.forEach\\(s => \\{ s\\.portadas = '+cname+'\\[s\\.vol\\]; \\}\\);$','m');
const m=src.match(re);if(!m){console.error('no encuentro la linea SERIES.forEach');process.exit(1)}
let n=0;const lines=Object.entries(patch).map(([v,o])=>{n+=Object.keys(o).length;return '    '+JSON.stringify(v)+': '+JSON.stringify(o)}).join(',\n');
const block='// Portadas Whakoom (DC, 18/12): solo claves que faltaban.\nObject.entries({\n'+lines+'\n}).forEach(([v, m]) => { const t = ('+cname+'[v] = '+cname+'[v] || {}); Object.keys(m).forEach(k => { if (!(k in t)) t[k] = m[k]; }); });\n';
src=src.replace(re,block+m[0]);fs.writeFileSync(file,src);console.log('bloque insertado con',n,'portadas');
