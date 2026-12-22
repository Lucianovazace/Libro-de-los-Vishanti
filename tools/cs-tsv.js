// Uso: node tools/cs-tsv.js archivo.tsv [lista,de,checksums]  -> compara checksums por linea (verificacion de copia)
const fs=require('fs');const cs=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%1000000007;return h};
const L=fs.readFileSync(process.argv[2],'utf8').split('\n').filter(Boolean);const exp=(process.argv[3]||'').split(',');
let bad=0;L.forEach((l,i)=>{const c=cs(l);if(exp[i]&&String(c)!==exp[i]){bad++;console.log('MISMATCH',i,l.split('\t')[0],c,exp[i])}});
console.log(L.length,'lineas;',bad,'distintas;',exp.length>1&&exp.length!==L.length?'ojo: esperado '+exp.length:'');
