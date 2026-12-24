// ============================================================
// JESSICA JONES (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver wonder-man-data.js / hercules-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "jj-"; constantes: JESSICAJONES_*.
// Series (Comic Vine): Alias (Marvel MAX, 2001-04, #1-28), The Pulse (2004-06, #1-14) + House of M Special (2005), Jessica Jones Vol. 1 (2016-18, #1-18), Purple Daughter (2019, #1-3), Blind Spot (2020, #1-6), What If...? Jessica Jones (2026).
// Ya cargado en otro lugar (no se duplica): New Avengers Annual #1 y toda aparición en New Avengers / Secret War / Defenders / Avengers.
// Era: Moderna II (2001-06), Actualidad (2016-26).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: tomos (Alias vol. 1-4, Ultimate Collection, Omnibus, The Pulse: Thin Air/Secret War/Fear, Avenger, Uncaged!, Return of the Purple Man, Purple Daughter TPB, Blind Spot TPB), la versión digital 2018 de Blind Spot, Alias: Red Band (2026, reedición) y Jessica Jones: Alias (2027, aún no publicado).
// ============================================================
const _JJCV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const JESSICAJONES_PORTADAS_REL = {
    "jj-alias":{"#1":"0/4/74700-9452-77721-1-alias.jpg","#2":"0/4/74701-9452-77722-1-alias.jpg","#3":"0/4/74702-9452-77723-1-alias.jpg","#4":"0/4/74703-9452-77724-1-alias.jpg","#5":"0/4/55676-9452-77725-1-alias.jpg","#6":"0/787/85487-9452-105766-1-alias.jpg","#7":"0/787/85489-9452-105768-1-alias.jpg","#8":"0/787/85488-9452-105767-1-alias.jpg","#9":"0/787/85491-9452-105769-1-alias.jpg","#10":"1/18938/2725251-10.jpg","#11":"0/787/85494-9452-105773-1-alias.jpg","#12":"0/787/85495-9452-105774-1-alias.jpg","#13":"0/787/85496-9452-105775-1-alias.jpg","#14":"0/787/85497-9452-105778-1-alias.jpg","#15":"0/787/85498-9452-105793-1-alias.jpg","#16":"0/787/85502-9452-105776-1-alias.jpg","#17":"0/787/85505-9452-105777-1-alias.jpg","#18":"0/787/85511-9452-105779-1-alias.jpg","#19":"0/787/85512-9452-105780-1-alias.jpg","#20":"0/787/85513-9452-105781-1-alias.jpg","#21":"0/787/85518-9452-105782-1-alias.jpg","#22":"0/787/85524-9452-105783-1-alias.jpg","#23":"0/787/85525-9452-105784-1-alias.jpg","#24":"0/787/85527-9452-105785-1-alias.jpg","#25":"0/787/85528-9452-105786-1-alias.jpg","#26":"0/787/85529-9452-105787-1-alias.jpg","#27":"0/787/85530-9452-105788-1-alias.jpg","#28":"11/110017/2775204-alias28_00.jpg"},
    "jj-pulse":{"#1":"0/4/66294-11310-99291-1-pulse-the.jpg","#2":"0/4/66295-11310-99292-1-pulse-the.jpg","#3":"0/4/66296-11310-99293-1-pulse-the.jpg","#4":"0/4/66297-11310-99294-1-pulse-the.jpg","#5":"0/4/66298-11310-99295-1-pulse-the.jpg","#6":"0/4/66299-11310-99296-1-pulse-the.jpg","#7":"0/787/86246-11310-105807-1-pulse-the.jpg","#8":"0/787/85925-11310-105808-1-pulse-the.jpg","#9":"0/787/85926-11310-105809-1-pulse-the.jpg","#10":"0/787/85927-11310-105810-1-pulse-the.jpg","#11":"1/15776/2212905-pulse10a.jpg","#12":"11/110017/2762841-00the_pulse_12_cover.jpg","#13":"0/787/86250-11310-105855-1-pulse-the.jpg","#14":"0/787/86251-11310-105856-1-pulse-the.jpg"},
    "jj-pulse-hom":{"#1":"2/26954/512710-2005.10_pls_hom_house_of_m__special.jpg"},
    "jj-v1":{"#1":"6/67663/5467826-01.jpg","#2":"6/67663/5533818-02.jpg","#3":"6/67663/5587986-03.jpg","#4":"6/67663/5640852-04.jpg","#5":"6/67663/5689572-05.jpg","#6":"6/67663/5735356-06.jpg","#7":"6/67663/5786943-07.jpg","#8":"6/67663/5831860-08.jpg","#9":"6/67663/5884869-09.jpg","#10":"6/67663/5937210-10.jpg","#11":"6/67663/5985360-11.jpg","#12":"6/67663/6040332-12.jpg","#13":"6/67663/6080861-13.jpg","#14":"6/67663/6135201-14.jpg","#15":"6/67663/6204741-15.jpg","#16":"6/67663/6255282-16.jpg","#17":"6/67663/6303603-17.jpg","#18":"6/67663/6352580-18.jpg"},
    "jj-pd":{"#1":"6/67663/6762378-01.jpg","#2":"6/67663/6808530-02.jpg","#3":"6/67663/6851765-03.jpg"},
    "jj-bs":{"#1":"6/67663/7212653-01.jpg","#2":"6/67663/7226448-02.jpg","#3":"6/67663/7242083-03.jpg","#4":"6/67663/7259089-04.jpg","#5":"6/67663/7275360-05.jpg","#6":"6/67663/7293942-06.jpg"},
    "jj-whatif":{"#1":"11161/111615891/10126821-cover.jpg"}
};
const JESSICAJONES_PORTADAS = {};
Object.keys(JESSICAJONES_PORTADAS_REL).forEach(v => { JESSICAJONES_PORTADAS[v] = {}; Object.keys(JESSICAJONES_PORTADAS_REL[v]).forEach(k => { JESSICAJONES_PORTADAS[v][k] = _JJCV + JESSICAJONES_PORTADAS_REL[v][k]; }); });
const JESSICAJONES_EM2 = "marvel-edad-moderna-2", JESSICAJONES_EA = "marvel-actualidad";
const JESSICAJONES_SERIES = [
    {"vol":"jj-alias","nombre":"Alias","anios":"2001-2004","era":JESSICAJONES_EM2,"rangos":[[1,28]],"alias":["Alias"],"estricto":true,"verificado":true},
    {"vol":"jj-pulse","nombre":"The Pulse","anios":"2004-2006","era":JESSICAJONES_EM2,"rangos":[[1,14]],"alias":["The Pulse"],"estricto":true,"verificado":true},
    {"vol":"jj-pulse-hom","nombre":"The Pulse: House of M Special","anios":"2005","era":JESSICAJONES_EM2,"rangos":[],"extras":["#1"],"unico":true,"verificado":true},
    {"vol":"jj-v1","nombre":"Jessica Jones Vol. 1","anios":"2016-2018","era":JESSICAJONES_EA,"rangos":[[1,18]],"estricto":true,"verificado":true},
    {"vol":"jj-pd","nombre":"Jessica Jones: Purple Daughter","anios":"2019","era":JESSICAJONES_EA,"rangos":[[1,3]],"estricto":true,"verificado":true},
    {"vol":"jj-bs","nombre":"Jessica Jones: Blind Spot","anios":"2020","era":JESSICAJONES_EA,"rangos":[[1,6]],"estricto":true,"verificado":true},
    {"vol":"jj-whatif","nombre":"What If...? Jessica Jones","anios":"2026","era":JESSICAJONES_EA,"rangos":[],"extras":["#1"],"unico":true,"verificado":false}
];
JESSICAJONES_SERIES.forEach(s => { s.portadas = JESSICAJONES_PORTADAS[s.vol]; });
const JESSICAJONES_ENTRADAS = construirEntradasRun(JESSICAJONES_SERIES, "jessica-jones-run-usa");
poblarBotonesVolumenRun("jessica-jones-run-usa", JESSICAJONES_SERIES);
