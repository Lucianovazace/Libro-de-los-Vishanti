// ============================================================
// GAMORA (MARVEL) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver moon-girl-data.js / rocket-raccoon-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "gm-"; constantes: GAMORA_*.
// Numeración de volúmenes = Comic Vine: Gamora: Guardian of the Galaxy 2016 (94272, #1), Gamora: Memento Mori 2017 (102589, #1).
// Complemento: Gamora 2016 (Comic Vine "Gamora" 2017, 97041, #1-5, Perlman/Checchetto) ya está en guardianes-data.js (gdg-gamora; no se duplica).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: True Believers: Avengers - Thanos & Gamora (2019, reimpresión de Avengers Annual #7), "Gamora" 1964 de Sato Pro (manga sin relación) y sus apariciones en Guardianes/Infinity (otros runs).
// ============================================================
const _CLGM = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const GAMORA_PORTADAS_REL = {
    "gm-gg":{"#1":"6/67663/5445041-01.jpg"},
    "gm-mm":{"#1":"6/67663/5935990-01.jpg"}
};
const GAMORA_PORTADAS = {};
Object.keys(GAMORA_PORTADAS_REL).forEach(v => { GAMORA_PORTADAS[v] = {}; Object.keys(GAMORA_PORTADAS_REL[v]).forEach(k => { GAMORA_PORTADAS[v][k] = _CLGM + GAMORA_PORTADAS_REL[v][k]; }); });
const GAMORA_EA = "marvel-actualidad";
const GAMORA_SERIES = [
    {"vol":"gm-gg","nombre":"Gamora: Guardian of the Galaxy","anios":"2016","era":GAMORA_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"soloNombre":true,"verificado":false},
    {"vol":"gm-mm","nombre":"Gamora: Memento Mori","anios":"2017","era":GAMORA_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"soloNombre":true,"verificado":false}
];
GAMORA_SERIES.forEach(s => { s.portadas = GAMORA_PORTADAS[s.vol]; });
const GAMORA_ENTRADAS = construirEntradasRun(GAMORA_SERIES, "gamora-run-usa");
poblarBotonesVolumenRun("gamora-run-usa", GAMORA_SERIES);
