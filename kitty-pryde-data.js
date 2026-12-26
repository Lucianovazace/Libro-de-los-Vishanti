// ============================================================
// KITTY PRYDE / SHADOWCAT (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver quicksilver-data.js / sleepwalker-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "kp-"; constantes: KITTY_*.
// Ya cargado en otro archivo: Star-Lord and Kitty Pryde #1-3 (2015) en guardianes-data.js (no se repite). Sus apariciones en X-Men/Excalibur quedan en esos runs.
// Numeración de volúmenes = Comic Vine: Kitty Pryde and Wolverine 1984-85 (4050-3348, #1-6), X-Men: Kitty Pryde - Shadow & Flame 2005-06 (4050-20131, #1-5), Wolverine and Kitty Pryde 2025 (4050-164007, #1-5).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: TPB Wolverine and Kitty Pryde (CV 4050-169798), TPB Shadow & Flame (29732) y Kitty Pryde and Wolverine (29714), Marvel Milestones: Beast & Kitty Pryde (reimpresión), True Believers: Kitty Pryde & Emma Frost (reimpresión).
// ============================================================
const _CLKP = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const KITTY_PORTADAS_REL = {
    "kp-kw":{"#1":"0/4/22311-3348-24893-1-kitty-pryde-and-wolv.jpg","#2":"0/4/22406-3348-24997-1-kitty-pryde-and-wolv.jpg","#3":"0/4/22557-3348-25166-1-kitty-pryde-and-wolv.jpg","#4":"0/4/22648-3348-25265-1-kitty-pryde-and-wolv.jpg","#5":"0/4/22671-3348-25290-1-kitty-pryde-and-wolv.jpg","#6":"0/4/22765-3348-25394-1-kitty-pryde-and-wolv.jpg"},
    "kp-sf":{"#1":"1/10135/258057-20131-120170-1-x-men-kitty-pryde.jpg","#2":"1/10135/258365-20131-120189-1-x-men-kitty-pryde.jpg","#3":"1/10135/258378-20131-120192-1-x-men-kitty-pryde.jpg","#4":"1/10135/258396-20131-120190-1-x-men-kitty-pryde.jpg","#5":"1/10135/258409-20131-120193-1-x-men-kitty-pryde.jpg"},
    "kp-wk":{"#1":"11/110017/9708194-wwww.jpg","#2":"11/110017/9736831-wwww.jpg","#3":"11/110017/9764065-wwww.jpg","#4":"11/110017/9785102-wwww.jpg","#5":"11161/111615891/9843159-cover.jpg"}
};
const KITTY_PORTADAS = {};
Object.keys(KITTY_PORTADAS_REL).forEach(v => { KITTY_PORTADAS[v] = {}; Object.keys(KITTY_PORTADAS_REL[v]).forEach(k => { KITTY_PORTADAS[v][k] = _CLKP + KITTY_PORTADAS_REL[v][k]; }); });
const KITTY_EB = "marvel-edad-bronce", KITTY_EM2 = "marvel-edad-moderna-2", KITTY_EA = "marvel-actualidad";
const KITTY_SERIES = [
    {"vol":"kp-kw","nombre":"Kitty Pryde and Wolverine","anios":"1984-1985","era":KITTY_EB,"rangos":[[1,6]],"alias":["Kitty Pryde & Wolverine"],"estricto":true,"verificado":true},
    {"vol":"kp-sf","nombre":"X-Men: Kitty Pryde - Shadow & Flame","anios":"2005-2006","era":KITTY_EM2,"rangos":[[1,5]],"soloNombre":true,"verificado":true},
    {"vol":"kp-wk","nombre":"Wolverine and Kitty Pryde","anios":"2025","era":KITTY_EA,"rangos":[[1,5]],"soloNombre":true,"verificado":true}
];
KITTY_SERIES.forEach(s => { s.portadas = KITTY_PORTADAS[s.vol]; });
const KITTY_ENTRADAS = construirEntradasRun(KITTY_SERIES, "kitty-pryde-run-usa");
poblarBotonesVolumenRun("kitty-pryde-run-usa", KITTY_SERIES);
