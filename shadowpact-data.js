// ============================================================
// SHADOWPACT - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "shp-"; constantes: SHADOWPACT_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Shadowpact no tenía ninguna serie cargada.
// Cargado (numeración y portadas = Comic Vine, volumen 4050-18693): Shadowpact (2006-07) #1-25, orden de publicación.
// Era: post-crisis.
// Sin cargar: Day of Vengeance #1-6 y su Infinite Crisis Special (ya en eventos-dc-data.js), Shadowpact: Rites of Passage (TPB), Shadowpact: The Burning Age (TPB),
//   apariciones en Spectre, Blue Devil, Countdown, Justice League Dark, etc. (quedan en esos runs).
// verificado:false: ninguna.
// ============================================================
const _CLSH = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _shMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLSH + p.slice(i + 1); }); return o; };
const SHADOWPACT_PORTADAS = {
    "shp-06": _shMapa("1,3/31666/1936952-cover.jpg;2,3/31666/1936991-cover.jpg;3,3/31666/1936996-cover.jpg;4,3/31666/1936997-cover.jpg;5,3/31666/1937124-cover.jpg;6,3/31666/1937228-cover.jpg;7,3/31666/1926722-cover.jpg;8,3/31666/1932705-cover.jpg;9,3/31666/1937305-cover.jpg;10,3/31666/1937343-cover.jpg;11,3/31666/1937358-cover.jpg;12,3/31666/1937391-cover.jpg;13,3/31666/1932646-cover.jpg;14,3/31666/1932653-cover.jpg;15,3/31666/1932806-cover.jpg;16,3/31666/1932824-cover.jpg;17,3/31666/1938469-cover.jpg;18,3/31666/1938505-cover.jpg;19,3/31666/1938563-cover.jpg;20,3/31666/1938648-cover.jpg;21,3/31666/1938715-cover.jpg;22,3/31666/1938720-cover.jpg;23,6/67663/2194358-23.jpg;24,6/67663/2194359-24.jpg;25,6/67663/2194360-25.jpg")
};
const SHADOWPACT_SERIES = [
    { vol: "shp-06", nombre: "Shadowpact", anios: "2006-2007", era: "post-crisis", rangos: [[1, 25]], soloNombre: true, verificado: true }
];
SHADOWPACT_SERIES.forEach(s => { s.portadas = SHADOWPACT_PORTADAS[s.vol]; });
const SHADOWPACT_ENTRADAS = construirEntradasRun(SHADOWPACT_SERIES, "shadowpact-run-usa");
poblarBotonesVolumenRun("shadowpact-run-usa", SHADOWPACT_SERIES);
