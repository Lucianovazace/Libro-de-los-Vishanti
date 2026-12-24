// ============================================================
// INVADERS / LOS INVASORES (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver namor-data.js / defenders-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "inv-"; constantes: INVADERS_*.
// Numeración de volúmenes = Comic Vine: The Invaders Vol. 1 (1975-79, #1-41), Vol. 2 (1993), Invaders Vol. 3 (2019-20); New Invaders (2004-05) = Invaders #0-1 de CV (volumen 2004) + New Invaders #2-9.
// Ya cargado en otro archivo (no se duplica): The Invaders #1-6 y Giant-Size Invaders #1 (otras-series-marvel-data.js); Avengers/Invaders #1-12 (avengers-data.js).
// Por eso "The Invaders" y "Giant-Size Invaders" aquí son el complemento (mismo nombre de serie, números distintos) y llevan alias "Invaders" para el cruce con los Contiene.
// Era: Bronce (1975-79), Moderna I (1993), Moderna II (2004-05 y Invaders Now! 2010-11), Actualidad (2019-20).
// Portadas: Comic Vine (hotlink scale_medium). Whakoom no se usó (su buscador no responde desde el navegador integrado, igual que en los otros runs del 24/12).
// New Invaders #0 y #2-#6, #8-#9: Comic Vine solo tiene una página interior escaneada en lugar de la tapa -> verificado:false (sin tapa confiable).
// Sin cargar: tomos (Invaders Classic, Omnibus, Epic Collection, Invaders Now! TPB), Invaders Now! (2011, 1 número digital), The Invaders (1967, Western Publishing/Dell, otra editorial), Marvel Premiere #29-30, Captain America #253-254 y apariciones sueltas (Avengers #71, Marvel Two-in-One, Sub-Mariner, Captain America y Namor).
// ============================================================
const _INVV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const INVADERS_PORTADAS_REL = {
    "inv-inv":{"#7":"0/4/14786-2765-16508-1-invaders-the.jpg","#8":"0/4/14954-2765-16684-1-invaders-the.jpg","#9":"0/4/15041-2765-16778-1-invaders-the.jpg","#10":"0/4/15131-2765-16873-1-invaders-the.jpg","#11":"0/4/15210-2765-16958-1-invaders-the.jpg","#12":"0/4/15347-2765-17104-1-invaders-the.jpg","#13":"0/4/15420-2765-17186-1-invaders-the.jpg","#14":"0/4/15496-2765-17271-1-invaders-the.jpg","#15":"0/4/15568-2765-17349-1-invaders-the.jpg","#16":"0/4/15648-2765-17434-1-invaders-the.jpg","#17":"0/4/15709-2765-17504-1-invaders-the.jpg","#18":"0/4/15796-2765-17601-1-invaders-the.jpg","#19":"0/4/15872-2765-17684-1-invaders-the.jpg","#20":"0/4/15960-2765-17781-1-invaders-the.jpg","#21":"0/4/16047-2765-17874-1-invaders-the.jpg","#22":"8/84205/4031693-invaders22nm9m051.jpg","#23":"0/4/16201-2765-18045-1-invaders-the.jpg","#24":"0/4/16302-2765-18169-1-invaders-the.jpg","#25":"0/4/16375-2765-18249-1-invaders-the.jpg","#26":"0/4/16450-2765-18330-1-invaders-the.jpg","#27":"0/4/16527-2765-18414-1-invaders-the.jpg","#28":"0/4/16604-2765-18499-1-invaders-the.jpg","#29":"0/4/16676-2765-18579-1-invaders-the.jpg","#30":"0/4/16750-2765-18660-1-invaders-the.jpg","#31":"0/4/16821-2765-18738-1-invaders-the.jpg","#32":"8/84205/4031692-invaders32vf8m051.jpg","#33":"8/84205/4031688-invaders33vf7m051.jpg","#34":"0/4/17029-2765-18966-1-invaders-the.jpg","#35":"0/4/17094-2765-19041-1-invaders-the.jpg","#36":"8/84205/4031708-17190-2765-19194-1-invaders-the.jpg","#37":"0/4/17254-2765-19296-1-invaders-the.jpg","#38":"0/4/17321-2765-19370-1-invaders-the.jpg","#39":"0/4/17378-2765-19433-1-invaders-the.jpg","#40":"0/4/17445-2765-19508-1-invaders-the.jpg","#41":"0/4/17695-2765-19780-1-invaders-the.jpg"},
    "inv-gs":{"#2":"11/110017/2764170-00giant_size_invaders_2_cover.jpg"},
    "inv-an":{"#1":"8/84205/3542280-invadersan1nm96m052.jpg"},
    "inv-v93":{"#1":"0/4/33344-5020-37228-1-invaders-the.jpg","#2":"0/4/33463-5020-37365-1-invaders-the.jpg","#3":"0/4/33600-5020-37518-1-invaders-the.jpg","#4":"0/4/33729-5020-37659-1-invaders-the.jpg"},
    "inv-ni":{"#0":"11112/111121457/4960124-the%20new%20invaders%20v2004%20%230%20-%20once%20an%20invader%2C%20pt.%204%20%282004_8%29%20-%20page%201.jpg","#1":"0/4/66288-11309-99285-1-new-invaders-the.jpg","#2":"11112/111121457/4960135-new%20invaders%20%232%20%282004%29%20-%20page%201.jpg","#3":"11112/111121457/4960136-new%20invaders%20%231%20%282004%29%20-%20page%201.jpg","#4":"11112/111121457/4960137-new%20invaders%20%231%20%282004%29%20-%20page%201.jpg","#5":"11112/111121457/4960140-new%20invaders%20%231%20%282004%29%20-%20page%201.jpg","#6":"11112/111121457/4960141-new%20invaders%20%231%20%282004%29%20-%20page%201.jpg","#7":"0/77/359057-11309-127737-1-new-invaders-the.jpg","#8":"11112/111121457/4960147-new%20invaders%20%231%20%282004%29%20-%20page%201.jpg","#9":"11112/111121457/4960150-new%20invaders%20%231%20%282004%29%20-%20page%201.jpg"},
    "inv-now":{"#1":"0/9338/1386785-prv6294_cov.jpg","#2":"4/47524/1457385-prv6624_cov.jpg","#3":"3/38919/1511026-invaders_now_3.jpg","#4":"11/110017/2803794-in_04_0000a_copy.jpg","#5":"4/47524/1663001-prv7699_cov.jpg"},
    "inv-v19":{"#1":"6/67663/6760833-01.jpg","#2":"6/67663/6819202-02.jpg","#3":"6/67663/6864495-03.jpg","#4":"6/67663/6884543-04.jpg","#5":"6/67663/6923190-05.jpg","#6":"6/67663/6967235-06.jpg","#7":"6/67663/7009265-07.jpg","#8":"6/67663/7040971-08.jpg","#9":"6/67663/7068259-09.jpg","#10":"6/67663/7101050-10.jpg","#11":"6/67663/7144135-11.jpg","#12":"6/67663/7184528-12.jpg"}
};
const INVADERS_PORTADAS = {};
Object.keys(INVADERS_PORTADAS_REL).forEach(v => { INVADERS_PORTADAS[v] = {}; Object.keys(INVADERS_PORTADAS_REL[v]).forEach(k => { INVADERS_PORTADAS[v][k] = _INVV + INVADERS_PORTADAS_REL[v][k]; }); });
const INVADERS_EB = "marvel-edad-bronce", INVADERS_EM1 = "marvel-edad-moderna-1", INVADERS_EM2 = "marvel-edad-moderna-2", INVADERS_EA = "marvel-actualidad";
const INVADERS_SERIES = [
    {"vol":"inv-inv","nombre":"The Invaders","anios":"1975-1979","era":INVADERS_EB,"rangos":[[7,41]],"alias":["Invaders"],"verificado":true},
    {"vol":"inv-gs","nombre":"Giant-Size Invaders","anios":"1975","era":INVADERS_EB,"rangos":[[2,2]],"verificado":true},
    {"vol":"inv-an","nombre":"Invaders Annual","anios":"1977","era":INVADERS_EB,"rangos":[],"extras":["#1"],"unico":true,"verificado":true},
    {"vol":"inv-v93","nombre":"The Invaders Vol. 2","anios":"1993","era":INVADERS_EM1,"rangos":[[1,4]],"alias":["Invaders"],"estricto":true,"verificado":true},
    {"vol":"inv-ni","nombre":"New Invaders","anios":"2004-2005","era":INVADERS_EM2,"rangos":[[0,9]],"estricto":true,"verificado":false},
    {"vol":"inv-now","nombre":"Invaders Now!","anios":"2010-2011","era":INVADERS_EM2,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"inv-v19","nombre":"Invaders Vol. 3","anios":"2019-2020","era":INVADERS_EA,"rangos":[[1,12]],"alias":["Invaders"],"estricto":true,"verificado":true}
];
INVADERS_SERIES.forEach(s => { s.portadas = INVADERS_PORTADAS[s.vol]; });
const INVADERS_ENTRADAS = construirEntradasRun(INVADERS_SERIES, "invaders-run-usa");
poblarBotonesVolumenRun("invaders-run-usa", INVADERS_SERIES);
