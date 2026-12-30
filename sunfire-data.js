// ============================================================
// SUNFIRE (MARVEL) - RUN EN USA (series propias de Shiro Yoshida). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver angel-data.js / iceman-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "sfb-"; constantes: SUNFIRE_*.
// Numeración de volúmenes = Comic Vine: Sunfire & Big Hero 6 1998 (4050-22616, #1-3).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y a ojo).
// Sin cargar: Giant-Size X-Men: Thunderbird, Big Hero 6 (2008, 2012; otro equipo), apariciones en X-Men / Uncanny X-Men / Alpha Flight / X-Force (quedan en esos runs). Sunfire no tiene otra serie propia en Comic Vine.
// ============================================================
const _CLSF = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const SUNFIRE_PORTADAS_REL = {
    "sfb-98":{"#1":"2/26954/500101-sunfire___big_hero_6_1.jpg","#2":"2/26954/500108-sunfire___big_hero_6_2.jpg","#3":"2/26954/500113-sunfire___big_hero_6_3.jpg"}
};
const SUNFIRE_PORTADAS = {};
Object.keys(SUNFIRE_PORTADAS_REL).forEach(v => { SUNFIRE_PORTADAS[v] = {}; Object.keys(SUNFIRE_PORTADAS_REL[v]).forEach(k => { SUNFIRE_PORTADAS[v][k] = _CLSF + SUNFIRE_PORTADAS_REL[v][k]; }); });
const SUNFIRE_EM1 = "marvel-edad-moderna-1";
const SUNFIRE_SERIES = [
    {"vol":"sfb-98","nombre":"Sunfire & Big Hero 6","anios":"1998","era":SUNFIRE_EM1,"rangos":[[1,3]],"alias":["Sunfire and Big Hero 6"],"soloNombre":true,"estricto":true,"verificado":true}
];
SUNFIRE_SERIES.forEach(s => { s.portadas = SUNFIRE_PORTADAS[s.vol]; });
const SUNFIRE_ENTRADAS = construirEntradasRun(SUNFIRE_SERIES, "sunfire-run-usa");
poblarBotonesVolumenRun("sunfire-run-usa", SUNFIRE_SERIES);
