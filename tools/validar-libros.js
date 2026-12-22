// Valida que las fichas, vínculos y popularidad de Libros coincidan con las tarjetas de script.js e index.html.
// Uso: node tools/validar-libros.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.join(__dirname, '..');
const js = fs.readFileSync(path.join(raiz, 'script.js'), 'utf8');
const html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
const titulos = [...js.matchAll(/\{ titulo: "([^"]*)", categoria: "libros"/g)].map(m => m[1]);
const porAutor = {};
titulos.forEach(t => {
  const m = t.match(/^(.+?) \((\d{4})\): (.+)$/);
  if (m) (porAutor[m[1]] = porAutor[m[1]] || new Set()).add(m[3]);
  else if (t === 'It (Libro)') (porAutor['Stephen King'] = porAutor['Stephen King'] || new Set()).add('It');
});
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of fs.readdirSync(raiz).filter(f => /^libros-fichas.*\.js$/.test(f)).sort()) vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx);
const pop = fs.readFileSync(path.join(raiz, 'libros-autores.js'), 'utf8');
const popObj = vm.runInNewContext('(' + pop.match(/const POPULARIDAD_LIBROS = (\{[\s\S]*?\n    \});/)[1] + ')');
let err = 0;
const e = m => { console.log('ERROR', m); err++; };
const F = ctx.window.LIBROS_FICHAS || {}, V = ctx.window.LIBROS_VINCULOS || {};
for (const a of Object.keys(F)) for (const t of Object.keys(F[a])) if (!(porAutor[a] && porAutor[a].has(t))) e('ficha sin tarjeta: ' + a + ' / ' + t);
for (const a of Object.keys(V)) for (const t of Object.keys(V[a])) {
  if (!(porAutor[a] && porAutor[a].has(t))) e('vínculo sin tarjeta: ' + a + ' / ' + t);
  V[a][t].forEach(l => {
    if (l.f && !html.includes('id="seccion-ficha-' + l.f + '"')) e('ficha inexistente: ' + l.f);
    if (l.s && !html.includes('id="' + l.s + '"')) e('sección inexistente: ' + l.s);
  });
}
for (const a of Object.keys(popObj)) for (const t of Object.keys(popObj[a])) if (!(porAutor[a] && porAutor[a].has(t))) e('popularidad sin tarjeta: ' + a + ' / ' + t);
let sinFicha = 0, sinPop = 0;
for (const a of Object.keys(porAutor)) for (const t of porAutor[a]) {
  if (a in F || a in popObj) {
    if (!(F[a] && F[a][t])) { sinFicha++; console.log('sin ficha:', a, '/', t); }
    if (!(popObj[a] && popObj[a][t] != null)) { sinPop++; console.log('sin popularidad:', a, '/', t); }
  }
}
console.log(`tarjetas de libros: ${titulos.length}; errores: ${err}; sin ficha: ${sinFicha}; sin popularidad: ${sinPop}`);
process.exit(err ? 1 : 0);
