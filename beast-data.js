// ============================================================
// BEAST / BESTIA (MARVEL) - RUN EN USA (series propias de Hank McCoy). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver angel-data.js / iceman-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "bs-"; constantes: BEAST_*.
// Numeración de volúmenes = Comic Vine: Amazing Adventures Vol. 2 1970 (4050-2469, la etapa de Beast es #11-17; #18-19 ya están en otras-series-marvel-data.js), The Beast 1997 (4050-22443, #1-3), X-Men Origins: Beast 2008 (4050-22875, one-shot).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y a ojo).
// Sin cargar: TPB/HC (X-Men Origins: The Complete Collection, Beast: Marvel Masterworks), apariciones en X-Men / X-Factor / Avengers / Defenders / Astonishing X-Men (quedan en esos runs), Titans: Beast World (es de DC, Beast Boy).
// ============================================================
const _CLBS = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const BEAST_PORTADAS_REL = {
    "bs-aa":{"#11":"0/4/10919-2469-12046-1-amazing-adventures.jpg","#12":"8/84205/3542272-aa12vf7m054.jpg","#13":"0/4/11140-2469-12331-1-amazing-adventures.jpg","#14":"8/84205/3539809-aa14nm92m062.jpg","#15":"8/84205/4031689-aa15vf8m082.jpg","#16":"8/84205/3542269-aa16vf7m051.jpg","#17":"0/4/11675-2469-12998-1-amazing-adventures.jpg"},
    "bs-97":{"#1":"1/13180/477011-10249_20051224071850_large.jpg","#2":"1/13180/477016-10251_20051224072400_large.jpg","#3":"1/13180/477017-10252_20051224072848_large.jpg"},
    "bs-xo":{"#1":"0/9241/528199-0002.jpg"}
};
const BEAST_PORTADAS = {};
Object.keys(BEAST_PORTADAS_REL).forEach(v => { BEAST_PORTADAS[v] = {}; Object.keys(BEAST_PORTADAS_REL[v]).forEach(k => { BEAST_PORTADAS[v][k] = _CLBS + BEAST_PORTADAS_REL[v][k]; }); });
const BEAST_EB = "marvel-edad-bronce", BEAST_EM1 = "marvel-edad-moderna-1", BEAST_EM2 = "marvel-edad-moderna-2";
const BEAST_SERIES = [
    {"vol":"bs-aa","nombre":"Amazing Adventures Vol. 2","anios":"1972-1973","era":BEAST_EB,"rangos":[[11,17]],"alias":["Amazing Adventures"],"verificado":true},
    {"vol":"bs-97","nombre":"Beast (1997)","anios":"1997","era":BEAST_EM1,"rangos":[[1,3]],"soloNombre":true,"alias":["The Beast","The Beast (1997)"],"estricto":true,"verificado":true},
    {"vol":"bs-xo","nombre":"X-Men Origins: Beast","anios":"2008","era":BEAST_EM2,"rangos":[],"extras":["#1"],"unico":true,"alias":["X-Men Origins - Beast"],"estricto":true,"verificado":true}
];
BEAST_SERIES.forEach(s => { s.portadas = BEAST_PORTADAS[s.vol]; });
const BEAST_ENTRADAS = construirEntradasRun(BEAST_SERIES, "beast-run-usa");
poblarBotonesVolumenRun("beast-run-usa", BEAST_SERIES);
