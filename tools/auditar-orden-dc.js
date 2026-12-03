// Audita el orden de lectura de DC usando RECOPILA_DC (script.js). Gemelo de auditar-orden-marvel.js.
// Uso: node tools/auditar-orden-dc.js
// Para cada sección lista los tomos con contenido cargado en el orden en que están en script.js,
// con el año original (primer año entre paréntesis del contenido), y avisa de:
//   - años fuera del rango de la sección
//   - inversiones: un tomo cuyo año es anterior (más de 2 años) al de un tomo que ya apareció antes
// Cuenta también cuántos tomos de cada sección aún no tienen contenido cargado.
const fs = require('fs');
const s = fs.readFileSync(__dirname + '/../script.js', 'utf8');
const bloque = (s.match(/const RECOPILA_DC = \{([\s\S]*?)\n\};/) || [, ''])[1];
const rec = {};
for (const m of bloque.matchAll(/^\s*"([^"]+)":\s*"([^"]*)"/gm)) rec[m[1]] = m[2];
const secciones = {
  'pre-crisis-dc': [1930, 1986], 'post-crisis-dc': [1986, 2011],
  'nuevos-52-orden-lectura': [2011, 2016], 'los-nuevos-52-dc-argentina': [2011, 2016],
  'renacimiento-dc': [2016, 2021], 'infinite-frontier-dc': [2021, 2024],
  'dawn-of-dc': [2023, 2100], 'absolute-dc': [2024, 2100]
};
const orden = {};
for (const m of s.matchAll(/titulo: "([^"]+)", categoria: "([a-z0-9-]+)"/g)) {
  if (secciones[m[2]]) (orden[m[2]] = orden[m[2]] || []).push(m[1]);
}
let avisos = 0;
for (const sec of Object.keys(secciones)) {
  const [min, max] = secciones[sec];
  const todos = orden[sec] || [];
  const lista = todos.filter(t => rec[t]);
  let maxVisto = 0, tituloMax = '';
  console.log(`\n== ${sec} (${min}-${max}): ${lista.length}/${todos.length} tomos con contenido cargado`);
  for (const t of lista) {
    const a = (rec[t].match(/\((?:[^)]*?)(\d{4})/) || [])[1];
    const anio = a ? +a : null;
    let nota = '';
    if (anio) {
      if (anio < min - 1 || anio > max) nota += ' [FUERA DE LA SECCIÓN]';
      if (maxVisto - anio > 2) nota += ` [INVERSIÓN: ${tituloMax.slice(0, 40)} (${maxVisto}) va antes]`;
      if (anio > maxVisto) { maxVisto = anio; tituloMax = t; }
    } else nota = ' [sin año]';
    if (nota) avisos++;
    console.log(`${anio || '----'}  ${t.slice(0, 70)}${nota}`);
  }
}
console.log(`\n${avisos} avisos`);
