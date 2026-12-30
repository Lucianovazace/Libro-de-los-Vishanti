// ============================================================
// HAVOK (MARVEL) - RUN EN USA (series propias de Alex Summers / Havok: Mutant X, Tierra-1298). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver dazzler-data.js / angel-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "hv-"; constantes: HAVOK_*.
// Numeración de volúmenes = Comic Vine: Mutant X 1998-2001 (4050-6217, #1-32), Mutant X Annual 1999 (4050-20439), 2000 (4050-39912), 2001 (4050-39914).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y a ojo). #2 usa la imagen de la página de cubiertas alternativas (la única de CV).
// Ya cargado en otro run (no se duplica): Havok & Wolverine: Meltdown 1988 (wolverine-data.js).
// Sin cargar: Mutant X: The Complete Collection (2018, TPB), Mutant X: Origin / Dangerous Decisions (2002, otra obra), apariciones en Uncanny X-Men / X-Factor / X-Men / Uncanny Avengers (quedan en esos runs).
// ============================================================
const _CLHV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const HAVOK_PORTADAS_REL = {
    "hv-mx":{"#1":"11/117763/2430421-mutant_x_vol_1_1.jpg","#2":"11/117763/2499118-199811_mutant_x___02__covers_v1__2__of_2____page_2.jpg","#3":"11/117763/2499149-199812_mutant_x_v1__3___page_1.jpg","#4":"11/117763/2499154-199901_mutant_x_v1__4___page_1.jpg","#5":"11/117763/2499155-199902_mutant_x_v1__5___page_1.jpg","#6":"11/117763/2499157-199903_mutant_x_v1__6___page_1.jpg","#7":"11/117763/2499158-199904_mutant_x_v1__7___page_1.jpg","#8":"11/117763/2499159-199905_mutant_x_v1__8___page_1.jpg","#9":"11/117763/2499160-199906_mutant_x_v1__9___page_1.jpg","#10":"11/117763/2499161-199907_mutant_x_v1__10___page_1.jpg","#11":"11/117763/2499162-199908_mutant_x_v1__11___page_1.jpg","#12":"11/117763/2499163-199909_mutant_x_v1__12___page_1.jpg","#13":"11/117763/2499241-199909_mutant_x_v1__13___page_1.jpg","#14":"11/117763/2499244-199911_mutant_x_v1__14___page_1.jpg","#15":"11/117763/2499245-199912_mutant_x_v1__15___page_1.jpg","#16":"11/117763/2505259-200001_mutant_x_v1__16___page_1.jpg","#17":"11/117763/2499248-200002_mutant_x_v1__17___page_1.jpg","#18":"11/117763/2499267-200004_mutant_x_v1__18___page_1.jpg","#19":"11/117763/2499270-200005_mutant_x_v1__19___page_1.jpg","#20":"11/117763/2499272-200006_mutant_x_v1__20___page_1.jpg","#21":"11/117763/2499273-200007_mutant_x_v1__21___page_1.jpg","#22":"11/117763/2499277-200008_mutant_x_v1__22___page_1.jpg","#23":"11/117763/2499281-200009_mutant_x_v1__23___page_1.jpg","#24":"11/117763/2499297-200010_mutant_x_v1__24___page_1.jpg","#25":"11/117763/2499294-200011_mutant_x_v1__25___page_1.jpg","#26":"11/117763/2499312-200012_mutant_x_v1__26___page_1.jpg","#27":"11/117763/2499314-200101_mutant_x_v1__27___page_1.jpg","#28":"11/117763/2499315-200102_mutant_x_v1__28___page_1.jpg","#29":"11/117763/2499323-200103_mutant_x_v1__29___page_1.jpg","#30":"11/117763/2499332-200104_mutant_x_v1__30___page_1.jpg","#31":"11/117763/2499331-200105_mutant_x_v1__31___page_1.jpg","#32":"11/117763/2499327-200106_mutant_x_v1__32___page_1.jpg"},
    "hv-a99":{"#1":"11/117763/2499168-mutant_x__199905___page_1.jpg"},
    "hv-a00":{"#1":"11/117763/2499238-mutant_x__200004___page_1.jpg"},
    "hv-a01":{"#1":"11/117763/2499317-mutant_x__200100___page_1.jpg"}
};
const HAVOK_PORTADAS = {};
Object.keys(HAVOK_PORTADAS_REL).forEach(v => { HAVOK_PORTADAS[v] = {}; Object.keys(HAVOK_PORTADAS_REL[v]).forEach(k => { HAVOK_PORTADAS[v][k] = _CLHV + HAVOK_PORTADAS_REL[v][k]; }); });
const HAVOK_EM1 = "marvel-edad-moderna-1", HAVOK_EM2 = "marvel-edad-moderna-2";
const HAVOK_SERIES = [
    {"vol":"hv-mx","nombre":"Mutant X","anios":"1998-2001","era":HAVOK_EM1,"rangos":[[1,32]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"hv-a99","nombre":"Mutant X Annual 1999","anios":"1999","era":HAVOK_EM1,"rangos":[],"extras":["#1"],"unico":true,"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"hv-a00","nombre":"Mutant X Annual 2000","anios":"2000","era":HAVOK_EM1,"rangos":[],"extras":["#1"],"unico":true,"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"hv-a01","nombre":"Mutant X Annual 2001","anios":"2001","era":HAVOK_EM2,"rangos":[],"extras":["#1"],"unico":true,"soloNombre":true,"estricto":true,"verificado":true}
];
HAVOK_SERIES.forEach(s => { s.portadas = HAVOK_PORTADAS[s.vol]; });
const HAVOK_ENTRADAS = construirEntradasRun(HAVOK_SERIES, "havok-run-usa");
poblarBotonesVolumenRun("havok-run-usa", HAVOK_SERIES);
