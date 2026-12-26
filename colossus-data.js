// ============================================================
// COLOSSUS / PIOTR RASPUTIN (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver nightcrawler-data.js / kitty-pryde-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "col-"; constantes: COLOSSUS_*.
// Numeración de volúmenes = Comic Vine: Colossus: God's Country 1994 (4050-29650, #1), Colossus 1997 (4050-22704, #1), X-Men: Colossus Bloodline 2005-06 (4050-18699, #1-5), X-Men Origins: Colossus 2008 (4050-21591, #1), Magik and Colossus 2026 (4050-170477, #1-5).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: TPB X-Men: Colossus - Bloodline (CV 30287), Colossus Battlebook (Battlebooks, no Marvel), apariciones en X-Men / Excalibur / Uncanny X-Men (quedan en esos runs).
// ============================================================
const _CLCOL = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const COLOSSUS_PORTADAS_REL = {
    "col-94":{"#1":"0/1867/1151488-colossusgc.jpg"},
    "col-97":{"#1":"5/52080/1039632-colossus_1.jpg"},
    "col-05":{"#1":"1/15776/9981375-colossus_bloodline1.jpg","#2":"0/3016/137054-18699-110638-1-x-men--colossus-blo.jpg","#3":"11/110017/2764556-colossus___bloodline_03_cover.jpg","#4":"0/3016/137938-18699-110819-1-x-men--colossus-blo.gif","#5":"1/15776/9981377-colossus_bloodline5.jpg"},
    "col-08":{"#1":"6/67663/2207605-01.jpg"},
    "col-26":{"#1":"11161/111615891/9978882-cover.jpg","#2":"11/110017/10009821-wwww.jpg","#3":"11161/111615891/10041749-cover.jpg","#4":"11161/111615891/10067753-cover.jpg","#5":"11/110017/10099361-wwww.jpg"}
};
const COLOSSUS_PORTADAS = {};
Object.keys(COLOSSUS_PORTADAS_REL).forEach(v => { COLOSSUS_PORTADAS[v] = {}; Object.keys(COLOSSUS_PORTADAS_REL[v]).forEach(k => { COLOSSUS_PORTADAS[v][k] = _CLCOL + COLOSSUS_PORTADAS_REL[v][k]; }); });
const COLOSSUS_EM1 = "marvel-edad-moderna-1", COLOSSUS_EM2 = "marvel-edad-moderna-2", COLOSSUS_EA = "marvel-actualidad";
const COLOSSUS_SERIES = [
    {"vol":"col-94","nombre":"Colossus: God's Country","anios":"1994","era":COLOSSUS_EM1,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true},
    {"vol":"col-97","nombre":"Colossus (1997)","anios":"1997","era":COLOSSUS_EM1,"rangos":[],"extras":["#1"],"unico":true,"alias":["Colossus"],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"col-05","nombre":"X-Men: Colossus Bloodline","anios":"2005-2006","era":COLOSSUS_EM2,"rangos":[[1,5]],"alias":["X-Men: Colossus - Bloodline"],"estricto":true,"verificado":true},
    {"vol":"col-08","nombre":"X-Men Origins: Colossus","anios":"2008","era":COLOSSUS_EM2,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true},
    {"vol":"col-26","nombre":"Magik and Colossus","anios":"2026","era":COLOSSUS_EA,"rangos":[[1,5]],"estricto":true,"verificado":false}
];
COLOSSUS_SERIES.forEach(s => { s.portadas = COLOSSUS_PORTADAS[s.vol]; });
const COLOSSUS_ENTRADAS = construirEntradasRun(COLOSSUS_SERIES, "colossus-run-usa");
poblarBotonesVolumenRun("colossus-run-usa", COLOSSUS_SERIES);
