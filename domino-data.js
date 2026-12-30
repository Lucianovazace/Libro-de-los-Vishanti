// ============================================================
// DOMINO (MARVEL) - RUN EN USA (series propias de Domino / Neena Thurman). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver iceman-data.js / jean-grey-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "dm-"; constantes: DOMINO_*.
// Numeración de volúmenes = Comic Vine: Domino 1997 (4050-22683, #1-3), Domino 2003 (4050-10904, #1-4), Domino 2018 (4050-109761, #1-10), Domino Annual 2018 (4050-113865), Domino: Hotshots 2019 (4050-117444, #1-5).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: TPB/recopilatorios (Domino: Killer Instinct, Domino: Soldier of Fortune, Domino: Hotshots TPB, X-Men: Domino, 100% Marvel Dominó de Panini España), apariciones en X-Force / Deadpool / Uncanny X-Men (quedan en esos runs).
// ============================================================
const _CLID = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const DOMINO_PORTADAS_REL = {
    "dm-97":{"#1":"2/26954/507455-1997_domino_1.jpg","#2":"2/26954/507456-1997_domino_2.jpg","#3":"2/26954/507457-1997_domino_3.jpg"},
    "dm-03":{"#1":"0/4/61159-10904-94154-1-domino.jpg","#2":"0/4/61160-10904-94155-1-domino.jpg","#3":"0/4/61161-10904-94156-1-domino.jpg","#4":"0/4/61162-10904-94157-1-domino.jpg"},
    "dm-18":{"#1":"6/67663/6374040-01.jpg","#2":"6/67663/6419484-02.jpg","#3":"6/67663/6468800-03.jpg","#4":"6/67663/6508768-04.jpg","#5":"6/67663/6550716-05.jpg","#6":"6/67663/6606797-06.jpg","#7":"6/67663/6641759-07.jpg","#8":"6/67663/6685999-08.jpg","#9":"6/67663/6730717-09.jpg","#10":"6/67663/6754316-10.jpg"},
    "dm-an":{"#1":"6/67663/6623608-01.jpg"},
    "dm-hs":{"#1":"6/67663/6828904-01.jpg","#2":"6/67663/6875365-02.jpg","#3":"6/67663/6913191-03.jpg","#4":"6/67663/6959434-04.jpg","#5":"6/67663/7009263-05.jpg"}
};
const DOMINO_PORTADAS = {};
Object.keys(DOMINO_PORTADAS_REL).forEach(v => { DOMINO_PORTADAS[v] = {}; Object.keys(DOMINO_PORTADAS_REL[v]).forEach(k => { DOMINO_PORTADAS[v][k] = _CLID + DOMINO_PORTADAS_REL[v][k]; }); });
const DOMINO_EM1 = "marvel-edad-moderna-1", DOMINO_EM2 = "marvel-edad-moderna-2", DOMINO_EA = "marvel-actualidad";
const DOMINO_SERIES = [
    {"vol":"dm-97","nombre":"Domino (1997)","anios":"1997","era":DOMINO_EM1,"rangos":[[1,3]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"dm-03","nombre":"Domino (2003)","anios":"2003","era":DOMINO_EM2,"rangos":[[1,4]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"dm-18","nombre":"Domino (2018)","anios":"2018-2019","era":DOMINO_EA,"rangos":[[1,10]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"dm-an","nombre":"Domino Annual","anios":"2018","era":DOMINO_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true},
    {"vol":"dm-hs","nombre":"Domino: Hotshots","anios":"2019","era":DOMINO_EA,"rangos":[[1,5]],"alias":["Domino - Hotshots"],"estricto":true,"verificado":true}
];
DOMINO_SERIES.forEach(s => { s.portadas = DOMINO_PORTADAS[s.vol]; });
const DOMINO_ENTRADAS = construirEntradasRun(DOMINO_SERIES, "domino-run-usa");
poblarBotonesVolumenRun("domino-run-usa", DOMINO_SERIES);
