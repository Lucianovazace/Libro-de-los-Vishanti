// ============================================================
// MAGIK (MARVEL) - RUN EN USA (series propias de Illyana Rasputin / Magik). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver angel-data.js / iceman-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "mgk-"; constantes: MAGIK_*.
// Numeración de volúmenes = Comic Vine: Magik (Storm and Illyana Limited Series) 1983-84 (4050-3230, #1-4), X-Men: Magik 2000-01 (4050-11667, #1-4), X-Men: Return of Magik 2008 (4050-22872, one-shot), What If? Magik 2018 (4050-114919, one-shot), X-Men: Blood Hunt - Magik 2024 (4050-158599, one-shot), Magik 2025 (4050-161957, #1-10).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y a ojo).
// Sin cargar: Magik and Colossus 2026 (ya en colossus-data.js), TPB/recopilatorios (X-Men: Magik - Storm & Illyana 2008 y 2013, True Believers: X-Men: Magik 2020, The Quest for Magik), Magik 2025 de CV 166914 (tomos "Unleashed" / "Shadows of Resistance"), apariciones en New Mutants / Uncanny X-Men / X-Men (quedan en esos runs).
// ============================================================
const _CLMGK = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const MAGIK_PORTADAS_REL = {
    "mgk-83":{"#1":"0/4/21289-3230-23731-1-magik.jpg","#2":"0/4/21418-3230-23879-1-magik.jpg","#3":"0/4/21511-3230-23984-1-magik.jpg","#4":"0/4/21610-3230-24100-1-magik.jpg"},
    "mgk-00":{"#1":"0/4/70142-11667-103140-1-magik.jpg","#2":"0/4/70143-11667-103141-1-magik.jpg","#3":"0/4/70144-11667-103142-1-magik.jpg","#4":"0/4/70145-11667-103143-1-magik.jpg"},
    "mgk-rt":{"#1":"0/9241/528159-2mevg4z.jpg"},
    "mgk-wi":{"#1":"6/67663/6666611-01.jpg"},
    "mgk-bh":{"#1":"11/110017/9396867-wwww.jpg"},
    "mgk-25":{"#1":"11/110017/9592176-wwww.jpg","#2":"11/110017/9627317-www.jpg","#3":"11161/111615891/9663823-cover.jpg","#4":"11/110017/9701874-wwww.jpg","#5":"11/110017/9736808-wwww.jpg","#6":"11161/111615891/9751555-cover.jpg","#7":"11/110017/9785086-wwww.jpg","#8":"11/110017/9825214-wwww.jpg","#9":"11161/111615891/9851012-cover.jpg","#10":"11161/111615891/9869494-cover.jpg"}
};
const MAGIK_PORTADAS = {};
Object.keys(MAGIK_PORTADAS_REL).forEach(v => { MAGIK_PORTADAS[v] = {}; Object.keys(MAGIK_PORTADAS_REL[v]).forEach(k => { MAGIK_PORTADAS[v][k] = _CLMGK + MAGIK_PORTADAS_REL[v][k]; }); });
const MAGIK_EB = "marvel-edad-bronce", MAGIK_EM2 = "marvel-edad-moderna-2", MAGIK_EA = "marvel-actualidad";
const MAGIK_SERIES = [
    {"vol":"mgk-83","nombre":"Magik (1983)","anios":"1983-1984","era":MAGIK_EB,"rangos":[[1,4]],"soloNombre":true,"alias":["Magik (Storm and Illyana Limited Series)","Magik (Storm and Illyana)"],"estricto":true,"verificado":true},
    {"vol":"mgk-00","nombre":"X-Men: Magik","anios":"2000-2001","era":MAGIK_EM2,"rangos":[[1,4]],"alias":["X-Men - Magik"],"estricto":true,"verificado":true},
    {"vol":"mgk-rt","nombre":"X-Men: Return of Magik","anios":"2008","era":MAGIK_EM2,"rangos":[],"extras":["#1"],"unico":true,"alias":["X-Men - Return of Magik"],"estricto":true,"verificado":true},
    {"vol":"mgk-wi","nombre":"What If? Magik","anios":"2018","era":MAGIK_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["What If - Magik"],"estricto":true,"verificado":true},
    {"vol":"mgk-bh","nombre":"X-Men: Blood Hunt - Magik","anios":"2024","era":MAGIK_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["Blood Hunt: Magik","X-Men - Blood Hunt - Magik"],"estricto":true,"verificado":true},
    {"vol":"mgk-25","nombre":"Magik (2025)","anios":"2025","era":MAGIK_EA,"rangos":[[1,10]],"soloNombre":true,"estricto":true,"verificado":true}
];
MAGIK_SERIES.forEach(s => { s.portadas = MAGIK_PORTADAS[s.vol]; });
const MAGIK_ENTRADAS = construirEntradasRun(MAGIK_SERIES, "magik-run-usa");
poblarBotonesVolumenRun("magik-run-usa", MAGIK_SERIES);
