// Uso: node tools/apply-dc.js <parche.json>  — reparte un parche {vol:{clave:ruta}} por prefijo de vol a cada *-data.js de DC (merge-portadas-tail).
const fs=require('fs'),cp=require('child_process');
const MAP={bm:['batman','BATMAN'],swt:['swamp-thing','SWAMP_THING'],dpt:['doom-patrol','DOOM_PATROL'],sm:['superman','SUPERMAN'],flash:['flash','FLASH'],ds:['deathstroke','DEATHSTROKE'],ww:['wonder-woman','WONDER_WOMAN'],ga:['green-arrow','GREEN_ARROW'],edc:['eventos-dc','EVENTOS_DC'],hk:['hawkman','HAWKMAN'],jk:['joker','JOKER'],ss:['suicide-squad','SUICIDE_SQUAD'],jl:['justice-league','JUSTICE_LEAGUE'],sg:['supergirl','SUPERGIRL'],jsa:['jsa','JSA'],snd:['sandman','SANDMAN']};
const p=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const by={};
for(const [v,o] of Object.entries(p)){const k=v.split('-')[0];if(!MAP[k]){console.error('prefijo desconocido',v);process.exit(1)}(by[k]=by[k]||{})[v]=o}
for(const [k,o] of Object.entries(by)){const tmp=process.argv[2]+'.'+k+'.json';fs.writeFileSync(tmp,JSON.stringify(o));
 console.log(MAP[k][0],cp.execSync(`node tools/merge-portadas-tail.js ${MAP[k][0]}-data.js ${MAP[k][1]}_PORTADAS ${tmp}`).toString().trim());fs.unlinkSync(tmp)}
console.log('archivos:',Object.keys(by).map(k=>MAP[k][0]+'-data.js').join(' '));
