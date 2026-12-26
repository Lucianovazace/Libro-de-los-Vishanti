// ============================================================
// SLEEPWALKER (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver quicksilver-data.js / beta-ray-bill-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "sw-"; constantes: SLEEPWALKER_*.
// Ya cargado en otro archivo: nada de Sleepwalker (verificado con grep en script.js, index.html y *-data.js).
// Numeración de volúmenes = Comic Vine: Sleepwalker 1991-94 (4050-4600, #1-33), Sleepwalker Holiday Special 1993 (4050-18688), Infinity Wars: Sleepwalker 2018-19 (4050-114061, #1-4).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: Infinity Wars: Sleepwalker TPB (CV 4050-117341, recopilatorio), tomos, apariciones invitadas (Marvel Comics Presents, Spider-Man, etc.).
// ============================================================
const _CLSW = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const SLEEPWALKER_PORTADAS_REL = {
    "sw-v1":{"#1":"3/31666/1079139-sw1.jpg","#2":"0/4/44954-4600-52007-1-sleepwalker.jpg","#3":"0/4/44955-4600-52008-1-sleepwalker.jpg","#4":"0/4/44956-4600-52009-1-sleepwalker.jpg","#5":"0/4/44957-4600-52010-1-sleepwalker.jpg","#6":"0/4/44958-4600-52011-1-sleepwalker.jpg","#7":"0/4/44959-4600-52012-1-sleepwalker.jpg","#8":"0/4/44960-4600-52013-1-sleepwalker.jpg","#9":"0/4/44961-4600-52014-1-sleepwalker.jpg","#10":"0/4/44962-4600-52015-1-sleepwalker.jpg","#11":"0/4/44963-4600-52016-1-sleepwalker.jpg","#12":"0/4/44964-4600-52017-1-sleepwalker.jpg","#13":"0/4/44965-4600-52018-1-sleepwalker.jpg","#14":"0/4/44966-4600-52019-1-sleepwalker.jpg","#15":"0/4/44967-4600-52020-1-sleepwalker.jpg","#16":"0/4/44968-4600-52021-1-sleepwalker.jpg","#17":"0/4/44969-4600-52022-1-sleepwalker.jpg","#18":"0/4/44970-4600-52023-1-sleepwalker.jpg","#19":"0/4/44971-4600-52024-1-sleepwalker.jpg","#20":"0/4/44972-4600-52025-1-sleepwalker.jpg","#21":"0/4/44973-4600-52026-1-sleepwalker.jpg","#22":"0/4/44974-4600-52027-1-sleepwalker.jpg","#23":"0/4/44975-4600-52028-1-sleepwalker.jpg","#24":"0/4/44976-4600-52029-1-sleepwalker.jpg","#25":"0/4/44977-4600-52030-1-sleepwalker.jpg","#26":"0/4/44978-4600-52031-1-sleepwalker.jpg","#27":"0/4/44979-4600-52032-1-sleepwalker.jpg","#28":"0/4/44980-4600-52033-1-sleepwalker.jpg","#29":"0/4/44981-4600-52034-1-sleepwalker.jpg","#30":"0/4/44982-4600-52035-1-sleepwalker.jpg","#31":"0/4/44983-4600-52036-1-sleepwalker.jpg","#32":"0/4/44984-4600-52037-1-sleepwalker.jpg","#33":"0/4/44985-4600-52038-1-sleepwalker.jpg"},
    "sw-hs":{"#1":"0/3125/134771-18688-110444-1-sleepwalker-holiday.jpg"},
    "sw-iw":{"#1":"6/67663/6632891-01.jpg","#2":"6/67663/6658480-02.jpg","#3":"6/67663/6695428-03.jpg","#4":"6/67663/6722407-04.jpg"}
};
const SLEEPWALKER_PORTADAS = {};
Object.keys(SLEEPWALKER_PORTADAS_REL).forEach(v => { SLEEPWALKER_PORTADAS[v] = {}; Object.keys(SLEEPWALKER_PORTADAS_REL[v]).forEach(k => { SLEEPWALKER_PORTADAS[v][k] = _CLSW + SLEEPWALKER_PORTADAS_REL[v][k]; }); });
const SLEEPWALKER_EM1 = "marvel-edad-moderna-1", SLEEPWALKER_EA = "marvel-actualidad";
const SLEEPWALKER_SERIES = [
    {"vol":"sw-v1","nombre":"Sleepwalker","anios":"1991-1994","era":SLEEPWALKER_EM1,"rangos":[[1,33]],"verificado":true},
    {"vol":"sw-hs","nombre":"Sleepwalker Holiday Special","anios":"1993","era":SLEEPWALKER_EM1,"rangos":[[1,1]],"soloNombre":true,"verificado":true},
    {"vol":"sw-iw","nombre":"Infinity Wars: Sleepwalker","anios":"2018-2019","era":SLEEPWALKER_EA,"rangos":[[1,4]],"soloNombre":true,"verificado":true}
];
SLEEPWALKER_SERIES.forEach(s => { s.portadas = SLEEPWALKER_PORTADAS[s.vol]; });
const SLEEPWALKER_ENTRADAS = construirEntradasRun(SLEEPWALKER_SERIES, "sleepwalker-run-usa");
poblarBotonesVolumenRun("sleepwalker-run-usa", SLEEPWALKER_SERIES);
