// ============================================================
// ANGEL / ARCHANGEL (MARVEL) - RUN EN USA (series propias de Warren Worthington III). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver iceman-data.js / jean-grey-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "an-"; constantes: ANGEL_*.
// Numeración de volúmenes = Comic Vine: Archangel 1996 (4050-18148, one-shot "Phantom Wings", All-New X-Men Special Event), Angel: Revelations 2008 (4050-21709, #1-5).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y a ojo).
// Sin cargar: Angel: Revelations TPB 2009 (CV 41028), Iceman and Angel 2011 (ya en iceman-data.js), Psylocke & Archangel: Crimson Dawn 1997 (ya en psylocke-data.js), apariciones en X-Men / Uncanny X-Men / X-Factor / X-Force (quedan en esos runs). No existe X-Men Origins: Angel.
// ============================================================
const _CLAN = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const ANGEL_PORTADAS_REL = {
    "an-96":{"#1":"6/67663/2494764-01.jpg"},
    "an-08":{"#1":"1/10390/401223-21709-130968-1-angel-revelations.jpg","#2":"1/15696/466669-ar2p01.jpg","#3":"1/15696/466670-angel3p01.jpg","#4":"0/9241/519318-001.jpg","#5":"0/9241/557433-0003.jpg"}
};
const ANGEL_PORTADAS = {};
Object.keys(ANGEL_PORTADAS_REL).forEach(v => { ANGEL_PORTADAS[v] = {}; Object.keys(ANGEL_PORTADAS_REL[v]).forEach(k => { ANGEL_PORTADAS[v][k] = _CLAN + ANGEL_PORTADAS_REL[v][k]; }); });
const ANGEL_EM1 = "marvel-edad-moderna-1", ANGEL_EM2 = "marvel-edad-moderna-2";
const ANGEL_SERIES = [
    {"vol":"an-96","nombre":"Archangel","anios":"1996","era":ANGEL_EM1,"rangos":[],"extras":["#1"],"unico":true,"alias":["Archangel: Phantom Wings","Archangel - Phantom Wings"],"estricto":true,"verificado":true},
    {"vol":"an-08","nombre":"Angel: Revelations","anios":"2008","era":ANGEL_EM2,"rangos":[[1,5]],"alias":["Angel - Revelations"],"estricto":true,"verificado":true}
];
ANGEL_SERIES.forEach(s => { s.portadas = ANGEL_PORTADAS[s.vol]; });
const ANGEL_ENTRADAS = construirEntradasRun(ANGEL_SERIES, "angel-run-usa");
poblarBotonesVolumenRun("angel-run-usa", ANGEL_SERIES);
