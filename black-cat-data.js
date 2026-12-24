// ============================================================
// BLACK CAT / FELICIA HARDY (MARVEL) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver namor-data.js / captain-britain-data.js / thunderbolts-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "bcat-"; constantes: BLACKCAT_*.
// Numeración de volúmenes = Comic Vine: Black Cat Vol. 1 (2019-20, #1-12), Vol. 2 (2021, #1-10), Vol. 3 (2025, #1-17 al momento de la carga).
// Ya cargado en otro archivo (no se duplica): The Amazing Spider-Man Presents: Black Cat #1-4 (2010) y Spider-Man/Black Cat: The Evil That Men Do #1-6 (spiderman-data.js); Dark Web: Mary Jane/Black Cat #1-5 (eventos-marvel-data.js).
// Portadas: Comic Vine (hotlink scale_medium; cada imagen se cargó con Image.onload y se revisó, dic. 2026). Whakoom no se pudo usar (su buscador no responde a consultas).
// Sin cargar: tomos/TPB (Spider-Man: Black Cat, Spider-Man vs. Black Cat, Return of the Black Cat, Black Cat Strikes TPB, Epic Collection) y apariciones sueltas en Amazing Spider-Man, Silk, Sinister War, etc.
// ============================================================
const _BCV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const BLACKCAT_PORTADAS_REL = {
    "bcat-fh":{"#1":"0/3133/158298-18930-111968-1-felicia-hardy-the-b.jpg","#2":"0/3133/158789-18930-111979-1-felicia-hardy-the-b.jpg","#3":"0/3133/158790-18930-111980-1-felicia-hardy-the-b.jpg","#4":"0/3133/158791-18930-111981-1-felicia-hardy-the-b.jpg"},
    "bcat-v1":{"#1":"6/67663/6958034-01.jpg","#2":"6/67663/7000471-02.jpg","#3":"6/67663/7033143-03.jpg","#4":"6/67663/7068253-04.jpg","#5":"6/67663/7092738-05.jpg","#6":"6/67663/7135799-06.jpg","#7":"6/67663/7169583-07.jpg","#8":"6/67663/7204811-08.jpg","#9":"6/67663/7234754-09.jpg","#10":"6/67663/7267026-10.jpg","#11":"6/67663/7419368-11.jpg","#12":"6/67663/7502943-12.jpg"},
    "bcat-ann20":{"#1":"6/67663/7144085-01.jpg"},
    "bcat-gtm":{"#1":"6/67663/7197046-01.jpg"},
    "bcat-bcs":{"#1":"6/67663/7212655-01.jpg","#2":"6/67663/7242084-02.jpg","#3":"6/67663/7275361-03.jpg","#4":"6/67663/7502766-04.jpg","#5":"6/67663/7561498-05.jpg"},
    "bcat-v2":{"#1":"6/67663/7721953-01.jpg","#2":"6/67663/7772113-02.jpg","#3":"6/67663/7830924-03.jpg","#4":"6/67663/7894319-04.jpg","#5":"6/67663/7914290-05.jpg","#6":"6/67663/7967470-06.jpg","#7":"6/67663/8007551-07.jpg","#8":"6/67663/8077984-08.jpg","#9":"6/67663/8111280-09.jpg","#10":"6/67663/8178833-10.jpg"},
    "bcat-qib":{"#1":"6/67663/8019019-04.jpg"},
    "bcat-ann21":{"#1":"6/67663/8051499-01.jpg"},
    "bcat-v3":{"#1":"11161/111615891/9834359-cover.jpg","#2":"11/110017/9875468-wwww.jpg","#3":"11/110017/9902662-wwww.jpg","#4":"11161/111615891/9922928-cover.jpg","#5":"11161/111615891/9938875-cover.jpg","#6":"11/110017/9961114-wwww.jpg","#7":"11161/111615891/9985127-cover.jpg","#8":"11/110017/10009814-wwww.jpg","#9":"11161/111615891/10035552-cover.jpg","#10":"11161/111615891/10067691-cover.jpg","#11":"11161/111615891/10093818-cover.jpg","#12":"11161/111615891/10119478-cover.jpg","#13":"11161/111615891/10169956-cover.jpg","#14":"11161/111615891/10181966-cover.jpg","#15":"11161/111615891/10211238-cover.jpg","#16":"11161/111615891/10232566-cover.jpg","#17":"11161/111615891/10255169-cover.jpg"}
};
const BLACKCAT_PORTADAS = {};
Object.keys(BLACKCAT_PORTADAS_REL).forEach(v => { BLACKCAT_PORTADAS[v] = {}; Object.keys(BLACKCAT_PORTADAS_REL[v]).forEach(k => { BLACKCAT_PORTADAS[v][k] = _BCV + BLACKCAT_PORTADAS_REL[v][k]; }); });
const BLACKCAT_EM1 = "marvel-edad-moderna-1", BLACKCAT_EA = "marvel-actualidad";
const BLACKCAT_SERIES = [
    {"vol":"bcat-fh","nombre":"Felicia Hardy: The Black Cat","anios":"1994","era":BLACKCAT_EM1,"rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"bcat-v1","nombre":"Black Cat Vol. 1","anios":"2019-2020","era":BLACKCAT_EA,"rangos":[[1,12]],"alias":["Black Cat"],"estricto":true,"verificado":true},
    {"vol":"bcat-ann20","nombre":"Black Cat Annual 2020","anios":"2020","era":BLACKCAT_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["Black Cat Annual"],"estricto":true,"verificado":false},
    {"vol":"bcat-gtm","nombre":"Black Cat: Grand Theft Marvel","anios":"2020","era":BLACKCAT_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true},
    {"vol":"bcat-bcs","nombre":"Marvel's Spider-Man: The Black Cat Strikes","anios":"2020","era":BLACKCAT_EA,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"bcat-v2","nombre":"Black Cat Vol. 2","anios":"2021","era":BLACKCAT_EA,"rangos":[[1,10]],"alias":["Black Cat"],"estricto":true,"verificado":true},
    {"vol":"bcat-qib","nombre":"Black Cat: Queen in Black","anios":"2021","era":BLACKCAT_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true},
    {"vol":"bcat-ann21","nombre":"Black Cat Annual 2021","anios":"2021","era":BLACKCAT_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":false},
    {"vol":"bcat-v3","nombre":"Black Cat Vol. 3","anios":"2025-2026","era":BLACKCAT_EA,"rangos":[[1,17]],"alias":["Black Cat"],"estricto":true,"verificado":false}
];
BLACKCAT_SERIES.forEach(s => { s.portadas = BLACKCAT_PORTADAS[s.vol]; });
const BLACKCAT_ENTRADAS = construirEntradasRun(BLACKCAT_SERIES, "black-cat-run-usa");
poblarBotonesVolumenRun("black-cat-run-usa", BLACKCAT_SERIES);
