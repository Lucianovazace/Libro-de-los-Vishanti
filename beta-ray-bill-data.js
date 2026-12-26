// ============================================================
// BETA RAY BILL (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver quicksilver-data.js / howard-the-duck-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "brb-"; constantes: BRB_*.
// Ya cargado en otro archivo (no se duplica): Beta Ray Bill (2021) #1-5 (otras-series-marvel-data.js, serie completa). Su debut (Thor #337-338, 1983) vive en el run de Thor.
// Numeración de volúmenes = Comic Vine: Stormbreaker 2005 (#1-6), Godhunter 2009 (#1-3), Secret Invasion Aftermath: Green of Eden 2009 (#1), Annihilation - Scourge: Beta Ray Bill 2020 (#1).
// Portadas: Comic Vine (hotlink scale_medium; las 11 verificadas con Image.onload, todas verticales, y hoja de contactos a ojo de 7).
// Sin cargar: tomos (Argent Star TPB 2021, Ballad of Beta Ray Bill, Stormbreaker TPB), True Believers: King in Black: Beta Ray Bill (reedición), apariciones invitadas.
// ============================================================
const _CLBRB = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const BRB_PORTADAS_REL = {
    "brb-sb":{"#1":"1/13340/309687-20565-123207-1-stormbreaker-the-sa.jpg","#2":"1/13340/309694-20565-123209-1-stormbreaker-the-sa.jpg","#3":"1/13340/309695-20565-123210-1-stormbreaker-the-sa.jpg","#4":"1/13340/309698-20565-123211-1-stormbreaker-the-sa.jpg","#5":"1/13340/309703-20565-123212-1-stormbreaker-the-sa.jpg","#6":"1/13340/309705-20565-123213-1-stormbreaker-the-sa.jpg"},
    "brb-gh":{"#1":"0/9116/832660-1.jpg","#2":"3/31666/879055-beta.jpg","#3":"3/31666/931928-prv3240_cov.jpg"},
    "brb-si":{"#1":"0/9241/766895-001.jpg"},
    "brb-sc":{"#1":"6/67663/7175952-01.jpg"}
};
const BRB_PORTADAS = {};
Object.keys(BRB_PORTADAS_REL).forEach(v => { BRB_PORTADAS[v] = {}; Object.keys(BRB_PORTADAS_REL[v]).forEach(k => { BRB_PORTADAS[v][k] = _CLBRB + BRB_PORTADAS_REL[v][k]; }); });
const BRB_EM2 = "marvel-edad-moderna-2", BRB_EA = "marvel-actualidad";
const BRB_SERIES = [
    {"vol":"brb-sb","nombre":"Stormbreaker: The Saga of Beta Ray Bill","anios":"2005","era":BRB_EM2,"rangos":[[1,6]],"soloNombre":true,"verificado":true},
    {"vol":"brb-gh","nombre":"Beta Ray Bill: Godhunter","anios":"2009","era":BRB_EM2,"rangos":[[1,3]],"soloNombre":true,"verificado":true},
    {"vol":"brb-si","nombre":"Secret Invasion Aftermath: Beta Ray Bill - The Green of Eden","anios":"2009","era":BRB_EM2,"rangos":[[1,1]],"soloNombre":true,"verificado":true},
    {"vol":"brb-sc","nombre":"Annihilation - Scourge: Beta Ray Bill","anios":"2020","era":BRB_EA,"rangos":[[1,1]],"soloNombre":true,"verificado":true}
];
BRB_SERIES.forEach(s => { s.portadas = BRB_PORTADAS[s.vol]; });
const BRB_ENTRADAS = construirEntradasRun(BRB_SERIES, "beta-ray-bill-run-usa");
poblarBotonesVolumenRun("beta-ray-bill-run-usa", BRB_SERIES);
