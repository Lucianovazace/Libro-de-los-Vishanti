#!/usr/bin/env node
// Genera la sección MANGA (ediciones argentinas) a partir de tools/manga-data.json
// y la inserta (de forma idempotente) en script.js e index.html entre marcadores.
//   node tools/generar-manga.js
// Estructura: Cómics > Manga (hub) > editorial (contenedor) > serie (contenedor con tomos).
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'manga-data.json'), 'utf8'));
// Series: tools/manga-data/<editorial>-<n>.tsv, una por linea: Titulo<TAB>n:hash,n:hash (hash = ruta whakoom /large/ sin .jpg; o URL completa)
const slug = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
data.series = [];
const dirD = path.join(__dirname, 'manga-data');
for (const f of fs.readdirSync(dirD).filter(f => f.endsWith('.tsv')).sort()) {
  const ed = f.replace(/-\d+\.tsv$|\.tsv$/, '');
  if (!data.eds[ed]) throw new Error('Editorial desconocida: ' + ed);
  fs.readFileSync(path.join(dirD, f), 'utf8').split('\n').filter(Boolean).forEach(l => {
    const [titulo, tomos, extra] = l.split('\t');
    const ts = tomos.split(',').map(x => { const i = x.indexOf(':'); return [x.slice(0, i), x.slice(i + 1)]; });
    const o = { ed, titulo, id: slug(titulo), tomos: ts };
    if (extra) Object.assign(o, JSON.parse(extra));
    data.series.push(o);
  });
}
const idsVistos = new Set();
data.series.forEach(s => { const k = s.ed + '/' + s.id; if (idsVistos.has(k)) throw new Error('Serie duplicada: ' + k); idsVistos.add(k); });
let js = fs.readFileSync(path.join(raiz, 'script.js'), 'utf8');
let html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');

const M = {
  datos: ['    // MANGA-DATA-BEGIN (generado por tools/generar-manga.js)\n', '    // MANGA-DATA-END\n'],
  cols: ['    // MANGA-COLS-BEGIN (generado por tools/generar-manga.js)\n', '    // MANGA-COLS-END\n'],
  mapa: ['        // MANGA-MAP-BEGIN\n', '        // MANGA-MAP-END\n'],
  volver: ['// MANGA-VOLVER-BEGIN (generado por tools/generar-manga.js)\n', '// MANGA-VOLVER-END\n'],
  html: ['<!-- MANGA-HTML-BEGIN (generado por tools/generar-manga.js) -->\n', '<!-- MANGA-HTML-END -->\n']
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const q = s => JSON.stringify(s);
const url = c => /^https?:/.test(c) ? c : c.startsWith('~') ? 'https://acdn-us.mitiendanube.com/stores/001/184/069/products/' + c.slice(1) + '-640-0.webp' : 'https://i1.whakoom.com/large/' + c + '.jpg';
const num = n => { const m = String(n).match(/^\d+(\.\d+)?/); return m ? parseFloat(m[0]) : 1e9; };

function reemplazar(texto, [ini, fin], contenido, ancla, despuesDeAncla) {
  let i = texto.indexOf(ini);
  if (i < 0) {
    const a = texto.indexOf(ancla);
    if (a < 0) throw new Error('Ancla no encontrada: ' + ancla.slice(0, 60));
    const pos = despuesDeAncla ? a + ancla.length : a;
    return texto.slice(0, pos) + ini + contenido + fin + texto.slice(pos);
  }
  const j = texto.indexOf(fin, i);
  return texto.slice(0, i) + ini + contenido + texto.slice(j + 0 === j ? j : j);
}
function reemplazarTodo(texto, par, contenido, ancla, despues) {
  const [ini, fin] = par;
  const i = texto.indexOf(ini);
  if (i < 0) return reemplazar(texto, par, contenido, ancla, despues);
  const j = texto.indexOf(fin, i);
  return texto.slice(0, i) + ini + contenido + texto.slice(j);
}

// ---- Series ordenadas
const eds = Object.entries(data.eds); // orden de definición
const series = data.series.slice();
const porEd = {};
series.forEach(s => { (porEd[s.ed] = porEd[s.ed] || []).push(s); });
Object.values(porEd).forEach(l => l.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es', { sensitivity: 'base' })));
const sid = s => 'mg-' + s.ed + '-' + s.id;
const eid = e => 'mged-' + e;

// ---- Títulos de tomos
const lineas = [];
const titulos = new Set();
const nombreEd = e => data.eds[e].sigla;
for (const [ed] of eds) {
  for (const s of porEd[ed] || []) {
    const tomos = s.tomos.slice().sort((a, b) => num(a[0]) - num(b[0]));
    tomos.forEach(([n, c, tit]) => {
      let t = tit || (s.unico || tomos.length === 1 && !s.numerar ? `${s.titulo} (${nombreEd(ed)})` : `${s.titulo} #${n} (${nombreEd(ed)})`);
      if (titulos.has(t)) throw new Error('Título duplicado dentro de manga: ' + t);
      titulos.add(t);
      lineas.push(`    { titulo: ${q(t)}, categoria: ${q(sid(s))}, editorial: ${q(ed)}, subtipo: "manga", tipo: "Cómic", poster: ${q(url(c))} },\n`);
    });
  }
}

// ---- Colisiones con el resto del sitio
const fuera = js.replace(/\/\/ MANGA-DATA-BEGIN[\s\S]*?\/\/ MANGA-DATA-END/, '');
const existentes = new Set();
[fuera, ...fs.readdirSync(raiz).filter(f => /-data\.js$/.test(f)).map(f => fs.readFileSync(path.join(raiz, f), 'utf8'))]
  .forEach(src => { for (const m of src.matchAll(/titulo:\s*"((?:[^"\\]|\\.)*)"/g)) existentes.add(m[1].replace(/\\"/g, '"')); });
const colis = [...titulos].filter(t => existentes.has(t));
if (colis.length) throw new Error('Colisión de títulos con el sitio: ' + colis.slice(0, 10).join(' | '));

// ---- Colecciones
let cols = '';
const primerPoster = s => url(s.poster || s.tomos.slice().sort((a, b) => num(a[0]) - num(b[0]))[0][1]);
const edPoster = ed => data.eds[ed].poster ? url(data.eds[ed].poster) : primerPoster((porEd[ed] || [])[0]);
cols += `    { id: "manga-hub", etiqueta: "Colección", titulo: "Manga (ediciones argentinas)", categoria: "comics", poster: ${q(url(data.hubPoster))}, esContenedor: true, peliculas: [] },\n`;
for (const [ed, info] of eds) {
  if (!(porEd[ed] || []).length) continue;
  cols += `    { id: ${q(eid(ed))}, etiqueta: "Editorial", titulo: ${q(info.nombre)}, categoria: "manga-hub", poster: ${q(edPoster(ed))}, esContenedor: true, peliculas: [] },\n`;
  for (const s of porEd[ed]) {
    cols += `    { id: ${q(sid(s))}, etiqueta: "Manga", titulo: ${q(s.titulo)}, categoria: ${q(eid(ed))}, poster: ${q(primerPoster(s))}, esContenedor: true, progresoCategoria: ${q(sid(s))}, peliculas: [] },\n`;
  }
}

// ---- Mapas
let mapa = `        "manga-hub": "seccion-manga-hub",\n`;
for (const [ed] of eds) if ((porEd[ed] || []).length) {
  mapa += `        ${q(eid(ed))}: ${q('seccion-' + eid(ed))},\n`;
  for (const s of porEd[ed]) mapa += `        ${q(sid(s))}: ${q('seccion-' + sid(s))},\n`;
}

// ---- Botones "volver"
let volver = `(function () {
    const ir = (idBtn, idSec) => { const b = document.getElementById(idBtn); if (b) b.addEventListener('click', () => cambiarSeccion(document.getElementById(idSec))); };
    ir('btn-volver-manga-hub', 'seccion-comics');
`;
for (const [ed] of eds) if ((porEd[ed] || []).length) {
  volver += `    ir(${q('btn-volver-' + eid(ed))}, 'seccion-manga-hub');\n`;
  for (const s of porEd[ed]) volver += `    ir(${q('btn-volver-' + sid(s))}, ${q('seccion-' + eid(ed))});\n`;
}
volver += '})();\n';

// ---- HTML
let h = `    <section id="seccion-manga-hub" class="oculto">
        <button class="btn-volver" id="btn-volver-manga-hub">← Volver a Cómics</button>
        <h2>Manga (ediciones argentinas)</h2>
        <p style="font-size:12px; color:#aaa; margin-bottom:12px;">Manga publicado en Argentina por Ivrea, Panini, Ovni Press, Distrito Manga y La Nación. Cada serie va en orden de tomo; las series, en orden alfabético.</p>
        <div class="grilla-biblioteca" id="grilla-manga-hub"></div>
    </section>

`;
for (const [ed, info] of eds) if ((porEd[ed] || []).length) {
  h += `    <section id="seccion-${eid(ed)}" class="oculto">
        <button class="btn-volver" id="btn-volver-${eid(ed)}">← Volver a Manga</button>
        <h2>Manga: ${esc(info.nombre)}</h2>
        <p style="font-size:12px; color:#aaa; margin-bottom:12px;">${esc(info.nota || '')}</p>
        <div class="grilla-biblioteca" id="grilla-${eid(ed)}"></div>
    </section>

`;
  for (const s of porEd[ed]) {
    h += `    <section id="seccion-${sid(s)}" class="oculto">
        <button class="btn-volver" id="btn-volver-${sid(s)}">← Volver a ${esc(info.nombre)}</button>
        <h2>${esc(s.titulo)}</h2>
        <div class="grilla-biblioteca" id="grilla-${sid(s)}"></div>
    </section>

`;
  }
}

// ---- Aplicar
const ANCLA_DATOS = '    // --- ROAD TO DOOMSDAY (ordenado por fecha de estreno) ---\n';
js = reemplazarTodo(js, M.datos, lineas.join(''), ANCLA_DATOS, false);
const ANCLA_COLS = `    {
        id: "vertigo-dc-orden",
        etiqueta: "Colección",`;
js = reemplazarTodo(js, M.cols, cols, ANCLA_COLS, false);
// mapas (dos apariciones de "swc-otros": "seccion-swc-otros",)
const ANCLA_MAPA = '        "swc-otros": "seccion-swc-otros",\n';
{
  const [ini, fin] = M.mapa;
  let partes = js.split(ini);
  if (partes.length === 1) {
    // primera vez: insertar tras cada ancla
    js = js.split(ANCLA_MAPA).join(ANCLA_MAPA + ini + mapa + fin);
  } else {
    js = partes[0] + partes.slice(1).map(p => mapa + p.slice(p.indexOf(fin))).join(ini);
  }
}
const ANCLA_VOLVER = "const btnVolver_vertigo_dc_orden = document.getElementById('btn-volver-vertigo-dc-orden');\n";
js = reemplazarTodo(js, M.volver, volver, ANCLA_VOLVER, false);
const ANCLA_HTML = '    <section id="seccion-vertigo-dc-orden" class="oculto">';
html = reemplazarTodo(html, M.html, h, ANCLA_HTML, false);

fs.writeFileSync(path.join(raiz, 'script.js'), js);
fs.writeFileSync(path.join(raiz, 'index.html'), html);
console.log('Series:', series.length, '| Tomos:', lineas.length);
for (const [ed] of eds) console.log(' ', ed, (porEd[ed] || []).length, 'series,', (porEd[ed] || []).reduce((a, s) => a + s.tomos.length, 0), 'tomos');
