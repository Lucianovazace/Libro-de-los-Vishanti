// ============================================================
// NIGHTCRAWLER / KURT WAGNER (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver kitty-pryde-data.js / sleepwalker-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "nc-"; constantes: NIGHTCRAWLER_*.
// Numeración de volúmenes = Comic Vine: Nightcrawler 1985-86 (4050-18835, #1-4), 2002 (4050-9467, #1-4), 2004-06 (4050-18700, #1-12), 2014-15 (4050-72934, #1-12), Giant-Size X-Men: Nightcrawler 2020 (4050-126014, #1).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: TPB Nightcrawler: Homecoming (CV 78137) y Reborn (CV 82250), apariciones en Uncanny X-Men / Excalibur / X-Men (quedan en esos runs; Excalibur sin run propio todavía).
// ============================================================
const _CLNC = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const NIGHTCRAWLER_PORTADAS_REL = {
    "nc-85":{"#1":"0/3016/145095-18835-111255-1-nightcrawler.jpg","#2":"0/3016/147688-18835-111364-1-nightcrawler.jpg","#3":"0/3016/147721-18835-111365-1-nightcrawler.jpg","#4":"0/3016/147722-18835-111366-1-nightcrawler.jpg"},
    "nc-02":{"#1":"0/4/72660-9467-77828-1-nightcrawler.jpg","#2":"0/4/72663-9467-77829-1-nightcrawler.jpg","#3":"0/4/74739-9467-77830-1-nightcrawler.jpg","#4":"0/4/72658-9467-77831-1-nightcrawler.jpg"},
    "nc-04":{"#1":"1/11307/449771-nightcrawler_01_00.jpg","#2":"1/11307/449773-nightcrawler_02_00.jpg","#3":"1/11307/449776-nightcrawler_03_00.jpg","#4":"1/11307/449778-nightcrawler_04_00.jpg","#5":"0/3016/142351-18700-111146-1-nightcrawler.jpg","#6":"0/3016/142353-18700-111147-1-nightcrawler.jpg","#7":"0/3016/145826-18700-111272-1-nightcrawler.jpg","#8":"0/3016/145841-18700-111273-1-nightcrawler.jpg","#9":"0/3016/145842-18700-111274-1-nightcrawler.jpg","#10":"0/3016/147726-18700-111367-1-nightcrawler.jpg","#11":"0/3016/147729-18700-111368-1-nightcrawler.jpg","#12":"11/110017/2763818-nightcrawler_12_00.jpg"},
    "nc-14":{"#1":"6/67663/3748035-01.jpg","#2":"6/67663/3817519-02.jpg","#3":"6/67663/3882773-03.jpg","#4":"6/67663/3945884-04.jpg","#5":"6/67663/4024179-05.jpg","#6":"6/67663/4087882-06.jpg","#7":"6/67663/4143657-07.jpg","#8":"6/67663/4212105-08.jpg","#9":"6/67663/4265331-09.jpg","#10":"6/67663/4326476-10.jpg","#11":"6/67663/4383806-11.jpg","#12":"6/67663/4466408-12.jpg"},
    "nc-gs":{"#1":"6/67663/7293929-01.jpg"}
};
const NIGHTCRAWLER_PORTADAS = {};
Object.keys(NIGHTCRAWLER_PORTADAS_REL).forEach(v => { NIGHTCRAWLER_PORTADAS[v] = {}; Object.keys(NIGHTCRAWLER_PORTADAS_REL[v]).forEach(k => { NIGHTCRAWLER_PORTADAS[v][k] = _CLNC + NIGHTCRAWLER_PORTADAS_REL[v][k]; }); });
const NIGHTCRAWLER_EM1 = "marvel-edad-moderna-1", NIGHTCRAWLER_EM2 = "marvel-edad-moderna-2", NIGHTCRAWLER_EA = "marvel-actualidad";
const NIGHTCRAWLER_SERIES = [
    {"vol":"nc-85","nombre":"Nightcrawler (1985)","anios":"1985-1986","era":NIGHTCRAWLER_EM1,"rangos":[[1,4]],"alias":["Nightcrawler"],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"nc-02","nombre":"Nightcrawler (2002)","anios":"2002","era":NIGHTCRAWLER_EM2,"rangos":[[1,4]],"alias":["Nightcrawler"],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"nc-04","nombre":"Nightcrawler (2004)","anios":"2004-2006","era":NIGHTCRAWLER_EM2,"rangos":[[1,12]],"alias":["Nightcrawler"],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"nc-14","nombre":"Nightcrawler (2014)","anios":"2014-2015","era":NIGHTCRAWLER_EA,"rangos":[[1,12]],"alias":["Nightcrawler"],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"nc-gs","nombre":"Giant-Size X-Men: Nightcrawler","anios":"2020","era":NIGHTCRAWLER_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true}
];
NIGHTCRAWLER_SERIES.forEach(s => { s.portadas = NIGHTCRAWLER_PORTADAS[s.vol]; });
const NIGHTCRAWLER_ENTRADAS = construirEntradasRun(NIGHTCRAWLER_SERIES, "nightcrawler-run-usa");
poblarBotonesVolumenRun("nightcrawler-run-usa", NIGHTCRAWLER_SERIES);
