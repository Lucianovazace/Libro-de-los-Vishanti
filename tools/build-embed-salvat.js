// Genera embed/salvat-data.js: tomos de The Best of Marvel (Salvat Argentina) cargados en el sitio. Uso: node tools/build-embed-salvat.js
const fs = require('fs');
const s = fs.readFileSync(__dirname + '/../script.js', 'utf8');
const rec = {};
const m0 = s.match(/const RECOPILA_MARVEL = \{([\s\S]*?)\n\};/);
for (const x of m0[1].matchAll(/^\s*"([^"]+)":\s*"([^"]*)"/gm)) rec[x[1]] = x[2];
// Fechas de salida en Argentina (2026) confirmadas
const F = { 1: '24/03', 2: '07/04', 4: '05/05', 5: '19/05', 6: '02/06', 7: '17/06', 8: '01/07', 9: '15/07', 10: '29/07', 11: '14/08', 12: '26/08', 13: '09/09', 14: '23/09', 15: '07/10', 16: '21/10', 17: '06/11', 18: '20/11', 19: '04/12', 20: '18/12' };
const items = [];
for (const m of s.matchAll(/^    \{ titulo: "(The Best of Marvel #(\d+)[^"]*)", categoria: "[^"]+", editorial: "salvat"[^\n]*?poster: "([^"]*)"/gm)) {
  const n = +m[2];
  items.push({ t: m[1], p: m[3], c: (rec[m[1]] || '').replace(/ \(deducido\)/g, '').replace(/ \(sin confirmar\)/g, ''), f: F[n] ? F[n] + '/2026' : '', e: 0, n });
}
items.sort((a, b) => a.n - b.n);
const out = 'window.EMBED_CFG = { titulo: "The Best of Marvel · Salvat Argentina", unica: true };\nwindow.OVNI_TL = ' + JSON.stringify({ generado: new Date().toISOString().slice(0, 10), eras: [{ u: 'Marvel', r: 1, n: 'The Best of Marvel (Salvat)', s: 0, aparte: false }], items }) + ';\n';
fs.writeFileSync(__dirname + '/../embed/salvat-data.js', out);
console.log('tomos:', items.length, items.map(i => i.n).join(','));
