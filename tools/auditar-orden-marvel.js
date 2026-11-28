// Audita el orden de lectura de Marvel usando RECOPILA_MARVEL (script.js).
// Uso: node tools/auditar-orden-marvel.js
// Para cada era lista los tomos con contenido conocido en el orden en que están cargados,
// con su año de publicación original (primer año entre paréntesis), y avisa de:
//   - años fuera del rango de la era
//   - inversiones: un tomo cuyo año es anterior al de un tomo que ya apareció antes (más de 2 años de diferencia)
const fs = require('fs');
const s = fs.readFileSync(__dirname + '/../script.js', 'utf8');
const bloque = s.match(/const RECOPILA_MARVEL = \{([\s\S]*?)\n\};/)[1];
const rec = {};
for (const m of bloque.matchAll(/^\s*"([^"]+)":\s*"([^"]*)"/gm)) rec[m[1]] = m[2];
const eras = {
  'marvel-edad-plata': [1961, 1970], 'marvel-edad-bronce': [1970, 1985],
  'marvel-edad-moderna-1': [1986, 1999], 'marvel-edad-moderna-2': [2000, 2010],
  'marvel-actualidad': [2010, 2100]
};
// Estimación del año por serie y número cuando el contenido no trae año (mensual desde el primer número).
const SERIES = {
  'amazing spider-man': [1, 1963], 'fantastic four': [1, 1961.9], 'thor': [83, 1962.5], 'incredible hulk': [1, 1962.4],
  'avengers': [1, 1963.7], 'x-men': [1, 1963.7], 'daredevil': [1, 1964.3], 'tales to astonish': [59, 1964.1], 'tales of suspense': [39, 1963.2]
};
function anioEstimado(txt) {
  const m = txt.replace(/\([^)]*\)/g, ' ').match(/^(.*?)#\s*(\d+)/);
  if (!m) return null;
  let nombre = m[1].trim().toLowerCase().replace(/^the\s+/, '');
  if (/^(journey into mystery|mighty thor)$/.test(nombre)) nombre = 'thor';
  const ser = SERIES[nombre];
  return ser ? Math.floor(ser[1] + (+m[2] - ser[0]) / 12) : null;
}
const orden = {};
for (const m of s.matchAll(/titulo: "([^"]+)", categoria: "(marvel-[a-z0-9-]+)"/g)) {
  (orden[m[2]] = orden[m[2]] || []).push(m[1]);
}
let avisos = 0;
for (const era of Object.keys(eras)) {
  const [min, max] = eras[era];
  let maxVisto = 0, tituloMax = '';
  const lista = (orden[era] || []).filter(t => rec[t]);
  console.log(`\n== ${era} (${min}-${max}): ${lista.length} tomos con contenido cargado`);
  for (const t of lista) {
    const a = (rec[t].match(/\((?:[^)]*?)(\d{4})/) || [])[1];
    const anio = a ? +a : anioEstimado(rec[t]);
    let nota = '';
    if (anio) {
      if (anio < min || anio > max) nota += ' [FUERA DE LA ERA]';
      if (maxVisto - anio > 2) nota += ` [INVERSIÓN: ${tituloMax.slice(0, 40)} (${maxVisto}) va antes]`;
      if (anio > maxVisto) { maxVisto = anio; tituloMax = t; }
    } else nota = ' [sin año]';
    if (nota) avisos++;
    console.log(`${anio || '----'}  ${t.slice(0, 70)}${nota}`);
  }
}
console.log(`\n${avisos} avisos`);
