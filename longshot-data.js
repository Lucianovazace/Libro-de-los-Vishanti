// ============================================================
// LONGSHOT (MARVEL) - RUN EN USA (series propias de Longshot). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver iceman-data.js / jean-grey-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "ls-"; constantes: LONGSHOT_*.
// Numeración de volúmenes = Comic Vine: Longshot 1985 (4050-3489, #1-6), Longshot 1998 (4050-31860, one-shot "Fools"), Longshot Saves the Marvel Universe 2014 (4050-68922, #1-4).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y hoja de contactos a ojo de las 11).
// Sin cargar: X-Men: Longshot (2008, HC/TPB), Longshot 1989 (TPB), Marvel Gold: Longshot (Panini), Longshot Comics (SLG, otra editorial), apariciones en X-Men / Excalibur / Ghost Rider (quedan en esos runs).
// ============================================================
const _CLLS = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const LONGSHOT_PORTADAS_REL = {
    "ls-85":{"#1":"8/84205/4197520-longshot1nm92m101.jpg","#2":"8/84205/4197525-longshot2nm94m101.jpg","#3":"0/4/23430-3489-26117-1-longshot.jpg","#4":"8/84205/4197547-longshot4nm94m101.jpg","#5":"8/84205/4197559-longshot5nm92m101.jpg","#6":"0/4/23817-3489-26541-1-longshot.jpg"},
    "ls-98":{"#1":"6/67663/2206045-01_cropped.jpg"},
    "ls-14":{"#1":"6/67663/3423931-01a.jpg","#2":"6/67663/3453881-02.jpg","#3":"6/67663/3482253-03.jpg","#4":"6/67663/3507917-04.jpg"}
};
const LONGSHOT_PORTADAS = {};
Object.keys(LONGSHOT_PORTADAS_REL).forEach(v => { LONGSHOT_PORTADAS[v] = {}; Object.keys(LONGSHOT_PORTADAS_REL[v]).forEach(k => { LONGSHOT_PORTADAS[v][k] = _CLLS + LONGSHOT_PORTADAS_REL[v][k]; }); });
const LONGSHOT_EB = "marvel-edad-bronce", LONGSHOT_EM1 = "marvel-edad-moderna-1", LONGSHOT_EA = "marvel-actualidad";
const LONGSHOT_SERIES = [
    {"vol":"ls-85","nombre":"Longshot (1985)","anios":"1985-1986","era":LONGSHOT_EB,"rangos":[[1,6]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"ls-98","nombre":"Longshot (1998)","anios":"1998","era":LONGSHOT_EM1,"rangos":[],"extras":["#1"],"unico":true,"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"ls-14","nombre":"Longshot Saves the Marvel Universe","anios":"2014","era":LONGSHOT_EA,"rangos":[[1,4]],"estricto":true,"verificado":true}
];
LONGSHOT_SERIES.forEach(s => { s.portadas = LONGSHOT_PORTADAS[s.vol]; });
const LONGSHOT_ENTRADAS = construirEntradasRun(LONGSHOT_SERIES, "longshot-run-usa");
poblarBotonesVolumenRun("longshot-run-usa", LONGSHOT_SERIES);
