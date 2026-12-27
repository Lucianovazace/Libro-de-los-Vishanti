// ============================================================
// THE CREEPER (JACK RYDER) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "cr-"; constantes: CREEPER_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: The Creeper no tenía ninguna serie cargada
// (solo una línea suelta en una lista de personajes de script.js).
// Cargado (numeración y portadas = Comic Vine, volúmenes 1770 (Showcase), 2389, 5945, 11225, 18140, 146843), orden de publicación:
//   Showcase #73 (1968, debut, Steve Ditko); Beware the Creeper (1968-69) #1-6; The Creeper (1997-98) #1-11 + #1,000,000;
//   Beware the Creeper (2003) #1-5 (Jason Hall y Cliff Chiang); The Creeper (2006-07) #1-6 (Steve Niles); Danger Street (2023) #7 (capítulo The Creeper).
// Era: 1968-69 = pre-crisis; 1997-2007 = post-crisis; 2023 = dawn-of-dc.
// Sin cargar: tomos (Creeper by Steve Ditko 2010, Welcome to Creepsville TPB 2007, Beware the Creeper TPB 2013), Cuidado con Creeper (ECC),
//   Danger Street #1-6 y #8-12 (serie coral; solo el #7 es del Creeper), The Brave and the Bold #80 y #143 (ya en batman-data.js), apariciones en The Outsiders, Action Comics,
//   Eclipso #13, Justice League, etc. (quedan en esos runs). Las series Creeper 2020 (EZU), Creeper Creek y Creeper Tangent son otros personajes.
// verificado:false: The Creeper (1997) (numeración solo de Comic Vine; el #1,000,000 es el tie-in de DC One Million).
// Alias: no se usan; todas las series van soloNombre.
// ============================================================
const _CLCR = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _crMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLCR + p.slice(i + 1); }); return o; };
const CREEPER_PORTADAS = {
    "cr-sc": _crMapa("73,0/8182/193287-1770-114485-1-showcase.jpg"),
    "cr-68": _crMapa("1,0/9241/624741-0001.jpg;2,3/38826/795118-0000000000000000000000000000000.jpg;3,3/38826/795120-00000000000000000000000000000000.jpg;4,3/38826/795121-0000000000000000000000000000000000.jpg;5,0/4/9018-2389-9967-1-beware-the-creeper.jpg;6,0/4/9120-2389-10074-1-beware-the-creeper.jpg"),
    "cr-97": _crMapa("1,0/4/39498-5945-44440-1-creeper-the.jpg;2,0/4/39643-5945-44619-1-creeper-the.jpg;3,0/9241/492806-bg.jpg;4,0/9241/492807-bg.jpg;5,0/9241/492808-bg.jpg;6,0/9241/492809-bg.jpg;7,0/9241/492810-bg.jpg;8,0/9241/492811-bg.jpg;9,0/9241/492812-bg.jpg;10,0/9241/492805-bg.jpg;11,0/9241/492816-bg.jpg"),
    "cr-03": _crMapa("1,0/4/65437-11225-98434-1-beware-the-creeper.jpg;2,0/4/65438-11225-98435-1-beware-the-creeper.jpg;3,0/4/65439-11225-98436-1-beware-the-creeper.jpg;4,0/4/65440-11225-98437-1-beware-the-creeper.jpg;5,0/4/65441-11225-98438-1-beware-the-creeper.jpg"),
    "cr-06": _crMapa("1,0/8182/314533-18140-123608-1-the-creeper.jpg;2,0/9241/493401-scan10087.jpg;3,0/9241/493507-scan10087.jpg;4,0/9241/493579-scan10087.jpg;5,0/9241/493591-scan10087.jpg;6,0/2/89467-18140-106286-1-the-creeper.jpg"),
    "cr-ds": _crMapa("7,11/110017/9013001-wwww.jpg")
};
const CREEPER_SERIES = [
    { vol: "cr-sc", nombre: "Showcase", anios: "1968", era: "pre-crisis", numeros: [73], soloNombre: true, verificado: true },
    { vol: "cr-68", nombre: "Beware the Creeper (1968)", anios: "1968-1969", era: "pre-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "cr-97", nombre: "The Creeper (1997)", anios: "1997-1998", era: "post-crisis", rangos: [[1, 11]], extras: ["#1,000,000"], soloNombre: true, verificado: false },
    { vol: "cr-03", nombre: "Beware the Creeper (2003)", anios: "2003", era: "post-crisis", rangos: [[1, 5]], soloNombre: true, verificado: true },
    { vol: "cr-06", nombre: "The Creeper (2006)", anios: "2006-2007", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "cr-ds", nombre: "Danger Street", anios: "2023", era: "dawn-of-dc", numeros: [7], soloNombre: true, verificado: true }
];
CREEPER_PORTADAS["cr-97"]["#1,000,000"] = _CLCR + "0/9241/492817-bg.jpg";
CREEPER_SERIES.forEach(s => { s.portadas = CREEPER_PORTADAS[s.vol]; });
const CREEPER_ENTRADAS = construirEntradasRun(CREEPER_SERIES, "creeper-run-usa");
poblarBotonesVolumenRun("creeper-run-usa", CREEPER_SERIES);
