// Genera embed/ovni-data.js: solo los tomos de OVNI Press de Marvel y DC, en el orden de lectura del sitio.
// Uso: node tools/build-embed-ovni.js
const fs = require('fs');
const s = fs.readFileSync(__dirname + '/../script.js', 'utf8');
const ev = txt => (0, eval)('(' + txt + ')');
const eras = ev(s.match(/const LT_ERAS = (\{[\s\S]*?\n\});/)[1]);
const hitos = ev(s.match(/const LT_HITOS = (\[[\s\S]*?\n\]);/)[1]);
const rec = {};
for (const nombre of ['RECOPILA_DC', 'RECOPILA_MARVEL', 'RECOPILA_OVNI']) {
  const m = s.match(new RegExp('const ' + nombre + ' = \\{([\\s\\S]*?)\\n\\};'));
  if (!m) continue;
  for (const x of m[1].matchAll(/^\s*"([^"]+)":\s*"([^"]*)"/gm)) if (!rec[x[1]]) rec[x[1]] = x[2];
}
const hito = t => { if (/Universo Araña|Clarín/.test(t)) return ''; for (const [re, e] of hitos) if (re.test(t)) return e; return ''; };
const claves = Object.keys(eras).filter(k => !/run-usa$/.test(k));
const eraIdx = {}; const listaEras = [];
claves.forEach(k => { eraIdx[k] = listaEras.length; listaEras.push({ u: eras[k].u, r: eras[k].r, n: eras[k].n.replace(/^Línea aparte: /, ''), s: eras[k].s || 0, aparte: eras[k].r >= 20 }); });
const items = [];
const re = /^    \{ titulo: "([^"]+)", categoria: "([^"]+)", editorial: "ovni"(?:, subtipo: "([^"]*)")?[^\n]*?poster: "([^"]*)"/gm;
let m;
while ((m = re.exec(s))) {
  const [, t, cat, sub, poster] = m;
  if (!(cat in eraIdx)) continue;
  const limpio = t.replace(/ \(Ovni\)$/, '');
  items.push({ t, e: eraIdx[cat], p: poster, c: (rec[t] || '').replace(/ \(deducido\)/g, '').replace(/ \(sin confirmar\)/g, ''), h: hito(t), n: (sub || '').split(',')[0] });
}
// Dentro de cada era se respeta el orden de carga del sitio (que ya es el de lectura).
const enTienda = items.filter(x => /mitiendanube/.test(x.p));
const gen = new Date().toISOString().slice(0, 10);
// ovni-data.js = solo los tomos que figuran en ovnipress.net (estén o no en stock); ovni-data-completo.js = todos los tomos de OVNI del sitio.
const salida = 'window.OVNI_TL = ' + JSON.stringify({ generado: gen, eras: listaEras, items: enTienda }) + ';\n';
fs.writeFileSync(__dirname + '/../embed/ovni-data.js', salida);
fs.writeFileSync(__dirname + '/../embed/ovni-data-completo.js', 'window.OVNI_TL = ' + JSON.stringify({ generado: gen, eras: listaEras, items }) + ';\n');
console.log('tomos de OVNI:', items.length, '· en la tienda:', enTienda.length, '· eras:', listaEras.length, '· KB:', Math.round(salida.length / 1024));
