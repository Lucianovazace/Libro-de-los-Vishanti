// ============================================================
// THUNDERBIRD (MARVEL) - RUN EN USA (Neal Shaara: Giant-Size X-Men: Thunderbird, 2022). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver emma-frost-data.js / sunfire-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "tb-"; constantes: THUNDERBIRD_*.
// Numeración de volúmenes = Comic Vine: Giant-Size X-Men: Thunderbird 2022 (4050-142761, #1 "And When There Was One", jul. 2022).
// Portadas: Comic Vine (hotlink scale_medium; verificada con Image.onload y a ojo).
// Sin cargar: John Proudstar (Thunderbird original) no tiene serie propia; apariciones en X-Men / Uncanny X-Men / Alpha Flight / X-Force (quedan en esos runs); Sunfire & Big Hero 6 (en el run de Sunfire).
// ============================================================
const _CLTB = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const THUNDERBIRD_PORTADAS_REL = {
    "tb-gs":{"#1":"6/67663/8522276-1372908433-20832.jpg"}
};
const THUNDERBIRD_PORTADAS = {};
Object.keys(THUNDERBIRD_PORTADAS_REL).forEach(v => { THUNDERBIRD_PORTADAS[v] = {}; Object.keys(THUNDERBIRD_PORTADAS_REL[v]).forEach(k => { THUNDERBIRD_PORTADAS[v][k] = _CLTB + THUNDERBIRD_PORTADAS_REL[v][k]; }); });
const THUNDERBIRD_EA = "marvel-actualidad";
const THUNDERBIRD_SERIES = [
    {"vol":"tb-gs","nombre":"Giant-Size X-Men: Thunderbird","anios":"2022","era":THUNDERBIRD_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["Giant-Size X-Men: Thunderbird (2022-23)"],"estricto":true,"verificado":true}
];
THUNDERBIRD_SERIES.forEach(s => { s.portadas = THUNDERBIRD_PORTADAS[s.vol]; });
const THUNDERBIRD_ENTRADAS = construirEntradasRun(THUNDERBIRD_SERIES, "thunderbird-run-usa");
poblarBotonesVolumenRun("thunderbird-run-usa", THUNDERBIRD_SERIES);
