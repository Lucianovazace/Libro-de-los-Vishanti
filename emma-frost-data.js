// ============================================================
// EMMA FROST (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver colossus-data.js / psylocke-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "ef-"; constantes: EMMAFROST_*.
// Numeración de volúmenes = Comic Vine: Emma Frost 2003-05 (4050-18014, #1-18), X-Men Origins: Emma Frost 2010 (4050-33383, #1), X-Men: Black - Emma Frost 2018 (4050-114923, #1), Giant-Size X-Men: Jean Grey and Emma Frost 2020 (4050-125302, #1), Emma Frost: The White Queen 2025 (4050-165085, #1-5).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: TPB/recopilatorios (Emma Frost: Higher Learning, Bloom, Mind Games, Ultimate Collection, 100% Marvel: Emma Frost de Panini España, True Believers Kitty Pryde & Emma Frost, The White Queen: All Hail the Queen 2026), apariciones en New X-Men / Generation X / Uncanny X-Men / X-Men (quedan en esos runs).
// ============================================================
const _CLEF = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const EMMAFROST_PORTADAS_REL = {
    "ef-03":{"#1":"0/77/6774056-emma_frost_vol_1_1.jpg","#2":"0/3133/102776-18014-107660-2-emma-frost.jpg","#3":"0/3133/102784-18014-107661-2-emma-frost.jpg","#4":"0/3133/102785-18014-107662-2-emma-frost.jpg","#5":"0/3133/102786-18014-107663-2-emma-frost.jpg","#6":"0/3133/102787-18014-107664-2-emma-frost.jpg","#7":"11/118064/3821191-emmafrost7.jpg","#8":"0/3133/102444-18014-107671-1-emma-frost.jpg","#9":"0/3133/102440-18014-107667-1-emma-frost.jpg","#10":"0/3133/102447-18014-107674-1-emma-frost.jpg","#11":"0/3133/102446-18014-107673-1-emma-frost.jpg","#12":"0/3133/102443-18014-107670-1-emma-frost.jpg","#13":"0/3133/102451-18014-107676-1-emma-frost.jpg","#14":"0/3133/102438-18014-107665-1-emma-frost.jpg","#15":"0/3133/102442-18014-107669-1-emma-frost.jpg","#16":"0/3133/102445-18014-107672-1-emma-frost.jpg","#17":"0/3133/102439-18014-107666-1-emma-frost.jpg","#18":"0/3133/102450-18014-107675-1-emma-frost.jpg"},
    "ef-xo":{"#1":"0/5344/1243705-emma_frost__kingpin__pg01.jpg"},
    "ef-xb":{"#1":"6/67663/6666615-01.jpg"},
    "ef-gs":{"#1":"6/67663/7259077-01.jpg"},
    "ef-25":{"#1":"11/110017/9757099-wwww.jpg","#2":"11/110017/9799298-wwww.jpg","#3":"11161/111615891/9842963-cover.jpg","#4":"11/110017/9875476-wwww.jpg","#5":"11/110017/9902669-wwww.jpg"}
};
const EMMAFROST_PORTADAS = {};
Object.keys(EMMAFROST_PORTADAS_REL).forEach(v => { EMMAFROST_PORTADAS[v] = {}; Object.keys(EMMAFROST_PORTADAS_REL[v]).forEach(k => { EMMAFROST_PORTADAS[v][k] = _CLEF + EMMAFROST_PORTADAS_REL[v][k]; }); });
const EMMAFROST_EM2 = "marvel-edad-moderna-2", EMMAFROST_EA = "marvel-actualidad";
const EMMAFROST_SERIES = [
    {"vol":"ef-03","nombre":"Emma Frost","anios":"2003-2005","era":EMMAFROST_EM2,"rangos":[[1,18]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"ef-xo","nombre":"X-Men Origins: Emma Frost","anios":"2010","era":EMMAFROST_EM2,"rangos":[],"extras":["#1"],"unico":true,"alias":["X-Men Origins - Emma Frost"],"estricto":true,"verificado":true},
    {"vol":"ef-xb","nombre":"X-Men: Black - Emma Frost","anios":"2018","era":EMMAFROST_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["X-Men Black: Emma Frost","X-Men: Black: Emma Frost"],"estricto":true,"verificado":true},
    {"vol":"ef-gs","nombre":"Giant-Size X-Men: Jean Grey and Emma Frost","anios":"2020","era":EMMAFROST_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["Giant-Size X-Men: Jean Grey, Emma Frost"],"estricto":true,"verificado":true},
    {"vol":"ef-25","nombre":"Emma Frost: The White Queen","anios":"2025","era":EMMAFROST_EA,"rangos":[[1,5]],"alias":["Emma Frost - The White Queen"],"estricto":true,"verificado":true}
];
EMMAFROST_SERIES.forEach(s => { s.portadas = EMMAFROST_PORTADAS[s.vol]; });
const EMMAFROST_ENTRADAS = construirEntradasRun(EMMAFROST_SERIES, "emma-frost-run-usa");
poblarBotonesVolumenRun("emma-frost-run-usa", EMMAFROST_SERIES);
