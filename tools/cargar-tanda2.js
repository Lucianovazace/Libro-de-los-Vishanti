// Carga la tanda 2 de fantasía (tools/tanda2-data.js) en script.js, libros-autores.js y libros-fichas-fantasia.js. Idempotente.
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const D = require('./tanda2-data.js');
const ED = { 'roca-bolsillo': 'roca' };
let js = fs.readFileSync(path.join(raiz, 'script.js'), 'utf8');
const q = s => s.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
const lineas = [];
for (const autor of Object.keys(D)) for (const r of D[autor]) {
  const [es, anio, ed, img] = r;
  const t = autor + ' (' + anio + '): ' + es;
  if (js.includes('titulo: "' + q(t) + '"')) continue;
  const m = img.match(/^(\d)\/(.*)$/);
  lineas.push('    { titulo: "' + q(t) + '", categoria: "libros", editorial: "' + (ED[ed] || ed) + '", tipo: "Libro", poster: "https://images.cdn' + m[1] + '.buscalibre.com/fit-in/400x400/' + m[2] + '" },');
}
if (lineas.length) {
  const re = /(\{ titulo: "[^"]*", categoria: "libros"[^\n]*\},?)\n(?![\s\S]*?categoria: "libros")/;
  const idx = js.lastIndexOf('categoria: "libros"');
  const fin = js.indexOf('\n', idx);
  js = js.slice(0, fin + 1) + lineas.join('\n') + '\n' + js.slice(fin + 1);
  fs.writeFileSync(path.join(raiz, 'script.js'), js);
}
console.log('tarjetas nuevas:', lineas.length);

// Popularidad
let la = fs.readFileSync(path.join(raiz, 'libros-autores.js'), 'utf8');
if (!la.includes('"Brandon Sanderson": {')) {
  const bloques = Object.keys(D).map(a => '        "' + a + '": {\n' + D[a].map(r => '            "' + q(r[0]) + '": ' + r[4]).join(',\n') + '\n        }').join(',\n');
  la = la.replace(/\n        \}\n    \};\n\n    window\.POPULARIDAD_LIBROS/, "\n        },\n" + bloques + "\n    };\n\n    window.POPULARIDAD_LIBROS");
}
la = la.replace("'nova-ar': 'Nova'", "'nova-ar': 'Nova', 'roca': 'Roca', 'artifex': 'Artifex', 'bibliopolis': 'Bibliópolis', 'b-de-bolsillo': 'B de Bolsillo', 'b-de-blok': 'B de Blok'");
fs.writeFileSync(path.join(raiz, 'libros-autores.js'), la);

// Fichas
const V = {
  'J.R.R. Tolkien': {
    'El Hobbit': [{ f: 'the-hobbit-an-unexpected-journey-2012', t: 'Película: El Hobbit: Un viaje inesperado' }, { f: 'hobbit-desolation-of-smaug-2013', t: 'Película: La desolación de Smaug' }, { f: 'hobbit-battle-of-five-armies-2014', t: 'Película: La batalla de los cinco ejércitos' }],
    'La comunidad del anillo': [{ f: 'lotr-fellowship-of-the-ring-2001', t: 'Película: La Comunidad del Anillo' }],
    'Las dos torres': [{ f: 'lotr-two-towers-2002', t: 'Película: Las dos torres' }],
    'El retorno del rey': [{ f: 'lotr-return-of-the-king-2003', t: 'Película: El retorno del rey' }]
  },
  'Neil Gaiman': {
    'Coraline': [{ f: 'coraline', t: 'Película: Los Mundos de Coraline' }],
    'Stardust (El misterio de la estrella)': [{ f: 'stardust-2007', t: 'Película: Stardust (2007)' }]
  }
};
let out = '// Fichas de la tanda 2 de fantasía (generado por tools/cargar-tanda2.js). Mismo formato que libros-fichas.js.\n(function () {\n    \'use strict\';\n    const D = (window.LIBROS_FICHAS = window.LIBROS_FICHAS || {});\n    const VV = (window.LIBROS_VINCULOS = window.LIBROS_VINCULOS || {});\n    function F(autor, filas) {\n        const o = (D[autor] = D[autor] || {});\n        filas.forEach(([titulo, saga, n, s]) => { o[titulo] = { s: s, saga: saga || null, n: n || null }; });\n    }\n';
for (const a of Object.keys(D)) out += '    F(' + JSON.stringify(a) + ', ' + JSON.stringify(D[a].map(r => [r[0], r[5], r[6], r[7]]), null, 4).replace(/\n/g, '\n    ') + ');\n';
out += '    const V = ' + JSON.stringify(V, null, 4).replace(/\n/g, '\n    ') + ';\n    Object.keys(V).forEach(a => { VV[a] = Object.assign(VV[a] || {}, V[a]); });\n})();\n';
fs.writeFileSync(path.join(raiz, 'libros-fichas-fantasia.js'), out);
// index.html
let h = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
if (!h.includes('libros-fichas-fantasia.js')) {
  h = h.replace(/(<script src="libros-fichas\.js\?v=[^"]*"><\/script>)/, '$1\n<script src="libros-fichas-fantasia.js?v=1"></script>');
  fs.writeFileSync(path.join(raiz, 'index.html'), h);
}
