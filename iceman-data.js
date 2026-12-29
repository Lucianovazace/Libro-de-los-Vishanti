// ============================================================
// ICEMAN (MARVEL) - RUN EN USA (series propias de Iceman / Bobby Drake). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver jean-grey-data.js / colossus-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "ic-"; constantes: ICEMAN_*.
// Numeración de volúmenes = Comic Vine: Spider-Man, Fire-Star and Iceman 1983 (4050-34521), Iceman 1984-85 (4050-3345, #1-4), Iceman 2001-02 (4050-9465, #1-4), X-Men Origins: Iceman 2010 (4050-29328), Iceman and Angel 2011 (4050-39370), Iceman 2017-18 (4050-101937, #1-11), Iceman 2018-19 (4050-113491, #1-5), Astonishing Iceman 2023-24 (4050-152649, #1-5), Iceman: Omega 2026 (4050-170789).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: TPB/HC/recopilatorios (Astonishing Iceman: Out Cold, X-Men: Iceman HC 2012, Iceman: Thawing Out, Absolute Zero, Amazing Friends), Aisu Otoko: Iceman (manga de otra editorial), apariciones en X-Men / Uncanny X-Men / Champions / Amazing X-Men (quedan en esos runs).
// ============================================================
const _CLIC = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const ICEMAN_PORTADAS_REL = {
    "ic-sf":{"#1":"6/67047/1301240-spider_man__firestar__and_iceman___page_1.jpg"},
    "ic-84":{"#1":"0/4/22427-3345-25018-1-iceman.jpg","#2":"0/4/22663-3345-25280-1-iceman.jpg","#3":"0/4/22780-3345-25410-1-iceman.jpg","#4":"0/4/22960-3345-25607-1-iceman.jpg"},
    "ic-01":{"#1":"0/4/72690-9465-77818-1-iceman.jpg","#2":"0/4/74738-9465-77819-1-iceman.jpg","#3":"0/4/72630-9465-77820-1-iceman.jpg","#4":"0/4/72633-9465-77821-1-iceman.jpg"},
    "ic-xo":{"#1":"0/5344/1015739-iceman.jpg"},
    "ic-ia":{"#1":"8/87073/1722345-icemanandangel01.jpg"},
    "ic-17":{"#1":"6/67663/5884501-01.jpg","#2":"6/67663/5914491-02.jpg","#3":"6/67663/5973916-03.jpg","#4":"6/67663/6018560-04.jpg","#5":"6/67663/6040328-05.jpg","#6":"6/67663/6080859-06.jpg","#7":"6/67663/6125109-07.jpg","#8":"6/67663/6174738-08.jpg","#9":"6/67663/6213865-09.jpg","#10":"6/67663/6267132-10.jpg","#11":"6/67663/6315450-11.jpg"},
    "ic-18":{"#1":"6/67663/6606800-01.jpg","#2":"6/67663/6641760-02.jpg","#3":"6/67663/6677241-03.jpg","#4":"6/67663/6730723-04.jpg","#5":"6/67663/6754317-05.jpg"},
    "ic-23":{"#1":"11/110017/9039949-wwww.jpg","#2":"11/110017/9090987-wwww.jpg","#3":"11/110017/9136514-wwww.jpg","#4":"11/110017/9165126-wwww.jpg","#5":"11/110017/9203586-wwww.jpg"},
    "ic-om":{"#1":"11/110017/10004110-wwww.jpg"}
};
const ICEMAN_PORTADAS = {};
Object.keys(ICEMAN_PORTADAS_REL).forEach(v => { ICEMAN_PORTADAS[v] = {}; Object.keys(ICEMAN_PORTADAS_REL[v]).forEach(k => { ICEMAN_PORTADAS[v][k] = _CLIC + ICEMAN_PORTADAS_REL[v][k]; }); });
const ICEMAN_EB = "marvel-edad-bronce", ICEMAN_EM2 = "marvel-edad-moderna-2", ICEMAN_EA = "marvel-actualidad";
const ICEMAN_SERIES = [
    {"vol":"ic-sf","nombre":"Spider-Man, Fire-Star and Iceman","anios":"1983","era":ICEMAN_EB,"rangos":[],"extras":["#1"],"unico":true,"alias":["Spider-Man, Firestar and Iceman","Spider-Man, Fire-Star, and Iceman"],"estricto":true,"verificado":true},
    {"vol":"ic-84","nombre":"Iceman (1984)","anios":"1984-1985","era":ICEMAN_EB,"rangos":[[1,4]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"ic-01","nombre":"Iceman (2001)","anios":"2001-2002","era":ICEMAN_EM2,"rangos":[[1,4]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"ic-xo","nombre":"X-Men Origins: Iceman","anios":"2010","era":ICEMAN_EM2,"rangos":[],"extras":["#1"],"unico":true,"alias":["X-Men Origins - Iceman"],"estricto":true,"verificado":true},
    {"vol":"ic-ia","nombre":"Iceman and Angel","anios":"2011","era":ICEMAN_EM2,"rangos":[],"extras":["#1"],"unico":true,"alias":["Iceman & Angel"],"estricto":true,"verificado":true},
    {"vol":"ic-17","nombre":"Iceman (2017)","anios":"2017-2018","era":ICEMAN_EA,"rangos":[[1,11]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"ic-18","nombre":"Iceman (2018)","anios":"2018-2019","era":ICEMAN_EA,"rangos":[[1,5]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"ic-23","nombre":"Astonishing Iceman","anios":"2023-2024","era":ICEMAN_EA,"rangos":[[1,5]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"ic-om","nombre":"Iceman: Omega","anios":"2026","era":ICEMAN_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["Iceman - Omega"],"estricto":true,"verificado":true}
];
ICEMAN_SERIES.forEach(s => { s.portadas = ICEMAN_PORTADAS[s.vol]; });
const ICEMAN_ENTRADAS = construirEntradasRun(ICEMAN_SERIES, "iceman-run-usa");
poblarBotonesVolumenRun("iceman-run-usa", ICEMAN_SERIES);
