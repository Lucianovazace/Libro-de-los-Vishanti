// ============================================================
// QUICKSILVER (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver howard-the-duck-data.js / silver-sable-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "qs-"; constantes: QUICKSILVER_*.
// Ya cargado en otro archivo (no se duplica): Quicksilver (1997) #11-13 y Heroes for Hire/Quicksilver Annual '98 (otras-series-marvel-data.js), Scarlet Witch & Quicksilver 2024 (scarlet-witch-data.js). Este run suma Quicksilver #1-10 con el mismo nombre de serie.
// Numeración de volúmenes = Comic Vine: Quicksilver 1997-98 (#1-13), Quicksilver: No Surrender 2018 (#1-5).
// Portadas: Comic Vine (hotlink scale_medium; las 15 verificadas con Image.onload, todas verticales).
// Sin cargar: tomos (Avengers: Quicksilver TPB 2015, No Surrender TPB 2018), apariciones invitadas.
// ============================================================
const _CLQS = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const QUICKSILVER_PORTADAS_REL = {
    "qs-v1":{"#1":"11/117763/2594178-quicks.png","#2":"11/117763/2594173-199712_quicksilver___02__covers_v1__2__of_2____page_1.jpg","#3":"11/117763/2594180-199801_quicksilver_v1__3___page_1.jpg","#4":"11/117763/2594181-199802_quicksilver_v1__4___page_1.jpg","#5":"11/117763/2594187-199803_quicksilver_v1__5___page_1.jpg","#6":"11/117763/2594188-199804_quicksilver_v1__6___page_1.jpg","#7":"11/117763/2594190-199805_quicksilver_v1__7___page_1.jpg","#8":"11/117763/2594191-199806_quicksilver_v1__8___page_1.jpg","#9":"11/117763/2594192-199807_quicksilver_v1__9___page_1.jpg","#10":"11/117763/2594193-199808_quicksilver_v1__10___page_1.jpg"},
    "qs-ns":{"#1":"6/67663/6429662-01.jpg","#2":"6/67663/6468812-02.jpg","#3":"6/67663/6508777-03.jpg","#4":"6/67663/6550720-04.jpg","#5":"6/67663/6596002-05.jpg"}
};
const QUICKSILVER_PORTADAS = {};
Object.keys(QUICKSILVER_PORTADAS_REL).forEach(v => { QUICKSILVER_PORTADAS[v] = {}; Object.keys(QUICKSILVER_PORTADAS_REL[v]).forEach(k => { QUICKSILVER_PORTADAS[v][k] = _CLQS + QUICKSILVER_PORTADAS_REL[v][k]; }); });
const QUICKSILVER_EM1 = "marvel-edad-moderna-1", QUICKSILVER_EA = "marvel-actualidad";
const QUICKSILVER_SERIES = [
    {"vol":"qs-v1","nombre":"Quicksilver","anios":"1997-1998","era":QUICKSILVER_EM1,"rangos":[[1,10]],"verificado":true},
    {"vol":"qs-ns","nombre":"Quicksilver: No Surrender","anios":"2018","era":QUICKSILVER_EA,"rangos":[[1,5]],"soloNombre":true,"verificado":true}
];
QUICKSILVER_SERIES.forEach(s => { s.portadas = QUICKSILVER_PORTADAS[s.vol]; });
const QUICKSILVER_ENTRADAS = construirEntradasRun(QUICKSILVER_SERIES, "quicksilver-run-usa");
poblarBotonesVolumenRun("quicksilver-run-usa", QUICKSILVER_SERIES);
