// Audita el orden de lectura de DC usando RECOPILA_DC (script.js). Gemelo de auditar-orden-marvel.js.
// Uso: node tools/auditar-orden-dc.js
// Las inversiones se miden dentro de cada bloque de personaje (primer valor de subtipo).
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
  'pre-crisis-dc': [1930, 1986], 'post-crisis-dc': [1986, 2005], 'post-crisis-infinita-dc': [2005, 2011],
  'nuevos-52-orden-lectura': [2011, 2016], 'los-nuevos-52-dc-argentina': [2011, 2016],
  'renacimiento-dc': [2016, 2021], 'infinite-frontier-dc': [2021, 2026],
  'dawn-of-dc': [2023, 2100], 'absolute-dc': [2024, 2100]
};
// Tomos cuya posición sigue la cronología interna y no su fecha de publicación (retrospectivos,
// cierres de una saga, etc.). El auditor usa este año en lugar del que figura en "Contiene".
const ANIO_CRONOLOGICO = {
  'Batman: El Último Halloween': 2004, // cierra la trilogía Largo Halloween / Victoria Oscura / Si Vas a Roma
  // Primeros años de Batman (historias retrospectivas ubicadas junto a Año Uno / Año Dos)
  'DC Coleccion Novelas Graficas #70: Batman: Presagios': 1987,
  'DC Coleccion Novelas Graficas #71: Batman: Forajidos': 1987,
  'Batman: La Historia y la Leyenda #3: El Ojo del Observador': 1987,
  'DC Coleccion Novelas Graficas #28: Batman: El Nacimiento del Demonio - Parte 2': 1989,
  // Bloque de orígenes ("Año Uno", "Origen Secreto")
  'DC Coleccion Novelas Graficas #23: Robin: Año Uno': 2005,
  'Batman: Tiempo Muerto': 2005,
  'DC Coleccion Novelas Graficas #93: Batman: Amantes y Dementes': 2005, // Batman Confidential: primeros años
  'DC Coleccion Novelas Graficas #15: Green Arrow: Año Uno': 1987,
  // Recopilaciones que reúnen material anterior a su fecha de edición
  'Lobo: Greatest Hits': 1990,
  'Liga de La Justicia Internacional #10: Origenes Secretos': 1992, // reúne material de 1988-92
  'Superman / Batman: Los Mejores del Mundo': 1987, // World's Finest (1990), historia ambientada en los primeros años
  'DC Coleccion Novelas Graficas #39: Superman: Origen Secreto': 2005, // relatos de origen: se ubican en su bloque
  'DC Coleccion Novelas Graficas #6: Green Lantern: Origen Secreto': 2005,
  'Sensacional Wonder Woman': 2003, // historia de los primeros años de Wonder Woman
  'DC Colección Heroes y Villanos #24: Canario Negro y Zatanna: Hechizo de Sangre': 2002
};
// Antologías cuyos relatos transcurren en los primeros años de Batman (se ubican por esa cronología)
const ANIO_PREFIJO = [['Batman: Leyendas del Caballero Oscuro #', 1989]];
const orden = {}, heroe = {};
for (const m of s.matchAll(/titulo: "([^"]+)", categoria: "([a-z0-9-]+)"(?:[^\n]*?subtipo: "([^"]*)")?/g)) {
  if (secciones[m[2]]) (orden[m[2]] = orden[m[2]] || []).push(m[1]);
  heroe[m[1]] = (m[3] || '').split(',')[0].trim();
}
let avisos = 0;
for (const sec of Object.keys(secciones)) {
  const [min, max] = secciones[sec];
  const todos = orden[sec] || [];
  const lista = todos.filter(t => rec[t]);
  let maxVisto = 0, tituloMax = '', heroeAct = '';
  console.log(`\n== ${sec} (${min}-${max}): ${lista.length}/${todos.length} tomos con contenido cargado`);
  for (const t of lista) {
    const a = (rec[t].match(/\((?:[^)]*?)(\d{4})/) || [])[1];
    const pref = ANIO_PREFIJO.find(([x]) => t.startsWith(x));
    const anio = ANIO_CRONOLOGICO[t] || (pref ? pref[1] : (a ? +a : null));
    let nota = '';
    // Las secciones se ordenan por bloques de personaje: al cambiar de personaje se reinicia la comparación
    if (heroe[t] !== heroeAct) { heroeAct = heroe[t]; maxVisto = 0; tituloMax = ''; }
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
