// ============================================================
// SENTRY (MARVEL) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver gamora-data.js / rocket-raccoon-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "sty-"; constantes: SENTRY_*.
// Numeración de volúmenes = Comic Vine: The Age of the Sentry 2008 (4050-23088, #1-6), Sentry: Fallen Sun 2010 (33086, #1), Sentry Vol. 3 2018 (111844, #1-5), Sentry 2026 (171026, #1-4).
// Complemento: Sentry 2000 #1-5 y one-shots, Sentry Vol. 2 (2005) #1-8 y The Sentry Vol. 4 (2024) ya están en otras-series-marvel-data.js (ot-sentry-*; no se duplican).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: Sentry: Reborn (2006), Sentry: Age of the Sentry (2009), The Sentry (2001, TPB), Fear Itself: The Sentry y demás tomos/reimpresiones; apariciones en New Avengers, Mighty Avengers, Siege, etc. (otros runs).
// ============================================================
const _CLSY = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const SENTRY_PORTADAS_REL = {
    "sty-aots":{"#1":"0/9241/549004-2s1kbrm.jpg","#2":"0/574/606904-aos_02_01.jpg","#3":"11/110017/2810083-the_age_of_the_sentry__001.jpg","#4":"11/110017/2759839-001.jpg","#5":"2/22277/702969-ageofsentry5.jpg","#6":"2/22277/736790-aos6.jpg"},
    "sty-fs":{"#1":"0/5344/1225523-the_sentry_fallen_sun001.jpg"},
    "sty-18":{"#1":"6/67663/6486545-01.jpg","#2":"6/67663/6529679-02.jpg","#3":"6/67663/6572710-03.jpg","#4":"6/67663/6624962-04.jpg","#5":"6/67663/6658486-05.jpg"},
    "sty-26":{"#1":"11161/111615891/10016749-cover.jpg","#2":"11161/111615891/10048161-cover.jpg","#3":"11161/111615891/10081142-cover.jpg","#4":"11161/111615891/10093891-cover.jpg"}
};
const SENTRY_PORTADAS = {};
Object.keys(SENTRY_PORTADAS_REL).forEach(v => { SENTRY_PORTADAS[v] = {}; Object.keys(SENTRY_PORTADAS_REL[v]).forEach(k => { SENTRY_PORTADAS[v][k] = _CLSY + SENTRY_PORTADAS_REL[v][k]; }); });
const SENTRY_M2 = "marvel-edad-moderna-2", SENTRY_EA = "marvel-actualidad";
const SENTRY_SERIES = [
    {"vol":"sty-aots","nombre":"The Age of the Sentry","anios":"2008-2009","era":SENTRY_M2,"rangos":[[1,6]],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"sty-fs","nombre":"Sentry: Fallen Sun","anios":"2010","era":SENTRY_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"sty-18","nombre":"Sentry Vol. 3","anios":"2018","era":SENTRY_EA,"rangos":[[1,5]],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"sty-26","nombre":"Sentry (2026)","anios":"2026","era":SENTRY_EA,"rangos":[[1,4]],"estricto":true,"soloNombre":true,"verificado":false}
];
SENTRY_SERIES.forEach(s => { s.portadas = SENTRY_PORTADAS[s.vol]; });
const SENTRY_ENTRADAS = construirEntradasRun(SENTRY_SERIES, "sentry-run-usa");
poblarBotonesVolumenRun("sentry-run-usa", SENTRY_SERIES);
