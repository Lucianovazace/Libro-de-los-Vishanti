// ============================================================
// PSYLOCKE / BETSY BRADDOCK (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver colossus-data.js / nightcrawler-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "psy-"; constantes: PSYLOCKE_*.
// Numeración de volúmenes = Comic Vine: Psylocke & Archangel: Crimson Dawn 1997 (4050-20650, #1-4), Psylocke 2010 (4050-29299, #1-4), X-Men: Blood Hunt - Psylocke 2024 (4050-158700, #1), Psylocke 2025 (4050-161029, #1-10), Psylocke: Ninja 2026 (4050-170254, #1-5).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: Betsy Braddock: Captain Britain 2023 (ya está en captain-britain-data.js), TPB (X-Men: Psylocke 2010, Psylocke Vol. 1/2 2025, Betsy Braddock Captain Britain TPB), Psylocke Sketchbook 2009 (digital), ediciones extranjeras, apariciones en Uncanny X-Men / X-Force / Exiles / Excalibur (quedan en esos runs).
// ============================================================
const _CLPSY = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const PSYLOCKE_PORTADAS_REL = {
    "psy-97":{"#1":"1/14955/316085-20650-123844-1-psylocke--archangel.jpg","#2":"2/26954/501345-1998__xmn_crimson_dawn_2.jpg","#3":"2/26954/501354-1998__xmn_crimson_dawn_3.jpg","#4":"2/26954/501357-1998__xmn_crimson_dawn_4.jpg"},
    "psy-10":{"#1":"5/52212/1014527-psylocke.jpg","#2":"4/48343/1048934-num_risation0001.jpg","#3":"0/9116/1091180-3.jpg","#4":"4/48343/1131586-num_risation0002.jpg"},
    "psy-bh":{"#1":"11/110017/9403581-wwww.jpg"},
    "psy-25":{"#1":"11/110017/9535015-wwww.jpg","#2":"11/110017/9569196-wwww.jpg","#3":"11161/111615891/9614766-cover.jpg","#4":"11/110017/9627337-wwww.jpg","#5":"11161/111615891/9663851-cover.jpg","#6":"11/110017/9678073-wwww.jpg","#7":"11161/111615891/9716205-cover.jpg","#8":"11/110017/9757113-wwww.jpg","#9":"11/110017/9799313-wwww.jpg","#10":"11161/111615891/9834456-cover.jpg"},
    "psy-26":{"#1":"11161/111615891/9967048-cover.jpg","#2":"11161/111615891/9998177-cover.jpg","#3":"11161/111615891/10023060-cover.jpg","#4":"11161/111615891/10035619-cover.jpg","#5":"11161/111615891/10081127-cover.jpg"}
};
const PSYLOCKE_PORTADAS = {};
Object.keys(PSYLOCKE_PORTADAS_REL).forEach(v => { PSYLOCKE_PORTADAS[v] = {}; Object.keys(PSYLOCKE_PORTADAS_REL[v]).forEach(k => { PSYLOCKE_PORTADAS[v][k] = _CLPSY + PSYLOCKE_PORTADAS_REL[v][k]; }); });
const PSYLOCKE_EM1 = "marvel-edad-moderna-1", PSYLOCKE_EM2 = "marvel-edad-moderna-2", PSYLOCKE_EA = "marvel-actualidad";
const PSYLOCKE_SERIES = [
    {"vol":"psy-97","nombre":"Psylocke & Archangel: Crimson Dawn","anios":"1997","era":PSYLOCKE_EM1,"rangos":[[1,4]],"alias":["Psylocke and Archangel: Crimson Dawn","Psylocke & Archangel - Crimson Dawn"],"estricto":true,"verificado":true},
    {"vol":"psy-10","nombre":"Psylocke (2010)","anios":"2010","era":PSYLOCKE_EM2,"rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"psy-bh","nombre":"X-Men: Blood Hunt - Psylocke","anios":"2024","era":PSYLOCKE_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["X-Men: Blood Hunt: Psylocke"],"estricto":true,"verificado":true},
    {"vol":"psy-25","nombre":"Psylocke (2025)","anios":"2025","era":PSYLOCKE_EA,"rangos":[[1,10]],"estricto":true,"verificado":true},
    {"vol":"psy-26","nombre":"Psylocke: Ninja","anios":"2026","era":PSYLOCKE_EA,"rangos":[[1,5]],"estricto":true,"verificado":false}
];
PSYLOCKE_SERIES.forEach(s => { s.portadas = PSYLOCKE_PORTADAS[s.vol]; });
const PSYLOCKE_ENTRADAS = construirEntradasRun(PSYLOCKE_SERIES, "psylocke-run-usa");
poblarBotonesVolumenRun("psylocke-run-usa", PSYLOCKE_SERIES);
