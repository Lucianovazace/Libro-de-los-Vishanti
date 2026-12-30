// ============================================================
// MYSTIQUE / RAVEN DARKHOLME (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver psylocke-data.js / emma-frost-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "mys-"; constantes: MYSTIQUE_*.
// Numeración de volúmenes = Comic Vine: Mystique & Sabretooth 1996 (4050-5787, #1-4), Mystique 2003 (4050-11391, #1-24), X-Men: Black - Mystique 2018 (4050-114428, #1), Mystique 2024 (4050-160407, #1-5).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y hoja de contactos a ojo).
// Sin cargar: Mystique: Drop Dead Gorgeous / Tinker, Tailor, Mutant Spy / Quiet / Unnatural (TPB de la serie 2003), Wolverine: Get Mystique (TPB 2008), Mystique: Most Wanted (TPB 2025), apariciones en X-Men / Uncanny X-Men / X-Factor / Brotherhood / Sabretooth / Rogue & Gambit (quedan en esos runs).
// ============================================================
const _CLMYS = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const MYSTIQUE_PORTADAS_REL = {
    "mys-96":{"#1":"0/4/38382-5787-43117-1-mystique-and-sabreto.jpg","#2":"0/4/38549-5787-43313-1-mystique-and-sabreto.jpg","#3":"0/4/38647-5787-43425-1-mystique-and-sabreto.jpg","#4":"0/4/38728-5787-43519-1-mystique-and-sabreto.jpg"},
    "mys-03":{"#1":"0/4/66866-11391-99863-1-mystique.jpg","#2":"0/4/66867-11391-99864-1-mystique.jpg","#3":"0/4/66868-11391-99865-1-mystique.jpg","#4":"0/4/66869-11391-99866-1-mystique.jpg","#5":"0/4/66870-11391-99867-1-mystique.jpg","#6":"0/4/66871-11391-99868-1-mystique.jpg","#7":"0/4/66872-11391-99869-1-mystique.jpg","#8":"0/4/66873-11391-99870-1-mystique.jpg","#9":"0/4/66874-11391-99871-1-mystique.jpg","#10":"0/4/66875-11391-99872-1-mystique.jpg","#11":"0/4/66876-11391-99873-1-mystique.jpg","#12":"0/4/66877-11391-99874-1-mystique.jpg","#13":"0/4/66878-11391-99875-1-mystique.jpg","#14":"0/4/66879-11391-99876-1-mystique.jpg","#15":"0/4/66880-11391-99877-1-mystique.jpg","#16":"0/4/66881-11391-99878-1-mystique.jpg","#17":"0/4/66882-11391-99879-1-mystique.jpg","#18":"0/4/66883-11391-99880-1-mystique.jpg","#19":"0/4/66884-11391-99881-1-mystique.jpg","#20":"0/4/66885-11391-99882-1-mystique.jpg","#21":"0/4/66886-11391-99883-1-mystique.jpg","#22":"0/4/66887-11391-99884-1-mystique.jpg","#23":"0/4/66888-11391-99885-1-mystique.jpg","#24":"0/4/66889-11391-99886-1-mystique.jpg"},
    "mys-xb":{"#1":"6/67663/6651014-01.jpg"},
    "mys-24":{"#1":"11/110017/9510282-wwww.jpg","#2":"11/110017/9547088-wwww.jpg","#3":"11161/111615891/9577534-cover.jpg","#4":"11/110017/9606486-wwww.jpg","#5":"11/110017/9634756-wwww.jpg"}
};
const MYSTIQUE_PORTADAS = {};
Object.keys(MYSTIQUE_PORTADAS_REL).forEach(v => { MYSTIQUE_PORTADAS[v] = {}; Object.keys(MYSTIQUE_PORTADAS_REL[v]).forEach(k => { MYSTIQUE_PORTADAS[v][k] = _CLMYS + MYSTIQUE_PORTADAS_REL[v][k]; }); });
const MYSTIQUE_EM1 = "marvel-edad-moderna-1", MYSTIQUE_EM2 = "marvel-edad-moderna-2", MYSTIQUE_EA = "marvel-actualidad";
const MYSTIQUE_SERIES = [
    {"vol":"mys-96","nombre":"Mystique & Sabretooth","anios":"1996-1997","era":MYSTIQUE_EM1,"rangos":[[1,4]],"alias":["Mystique and Sabretooth","Sabretooth & Mystique"],"estricto":true,"verificado":true},
    {"vol":"mys-03","nombre":"Mystique (2003)","anios":"2003-2005","era":MYSTIQUE_EM2,"rangos":[[1,24]],"estricto":true,"verificado":true},
    {"vol":"mys-xb","nombre":"X-Men: Black - Mystique","anios":"2018","era":MYSTIQUE_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["X-Men Black: Mystique","X-Men: Black: Mystique"],"estricto":true,"verificado":true},
    {"vol":"mys-24","nombre":"Mystique (2024)","anios":"2024-2025","era":MYSTIQUE_EA,"rangos":[[1,5]],"estricto":true,"verificado":true}
];
MYSTIQUE_SERIES.forEach(s => { s.portadas = MYSTIQUE_PORTADAS[s.vol]; });
const MYSTIQUE_ENTRADAS = construirEntradasRun(MYSTIQUE_SERIES, "mystique-run-usa");
poblarBotonesVolumenRun("mystique-run-usa", MYSTIQUE_SERIES);
