// ============================================================
// X-23 / LAURA KINNEY (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver mystique-data.js / deathlok-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "x23-"; constantes: X23_*.
// Numeración de volúmenes = Comic Vine: X-23 2005 (4050-18176, #1-6), X-23: Target X 2007 (4050-18171, #1-6), X-23 2010 (4050-35496, #1-21), X-23 2018 (4050-112212, #1-12), X-23: Deadly Regenesis 2023 (4050-148781, #1-5), Laura Kinney: Wolverine 2025 (4050-161612, #1-10), Laura Kinney: Sabretooth 2025 (4050-167503, #1-3), Generation X-23 2026 (4050-170592, #1-9 publicados a dic. 2026; el #10 sale en ene. 2027).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y hoja de contactos a ojo).
// Sin cargar: tomos (Innocence Lost, The Killing Dream, Chaos Theory, Daken/X-23: Collision HC, X-23: X-Assassin, True Believers: Wolverine X-23, The Complete Collection), Generation X-23 #10 (ene. 2027, sin salir), All-New Wolverine (ya en wolverine-data.js) y apariciones en X-Force, Avengers Academy, Wolverine and the X-Men, etc. (quedan en esos runs).
// ============================================================
const _CLX23 = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const X23_PORTADAS_REL = {
    "x23-05":{"#1":"0/1654/91076-18176-106461-1-x-23-innocence-lost.jpg","#2":"0/1654/91454-18176-106471-1-x-23-innocence-lost.jpg","#3":"0/1654/91455-18176-106472-1-x-23-innocence-lost.jpg","#4":"0/1654/91462-18176-106473-1-x-23-innocence-lost.jpg","#5":"0/1654/91606-18176-106497-1-x-23-innocence-lost.jpg","#6":"0/1654/91609-18176-106498-1-x-23-innocence-lost.jpg"},
    "x23-tx":{"#1":"0/1654/91647-18171-106501-1-x-23-target-x.jpg","#2":"0/1654/91649-18171-106503-1-x-23-target-x.jpg","#3":"0/40/90759-18171-106401-1-x-23-target-x.jpg","#4":"0/2868/100248-18171-107205-1-x-23-target-x.jpg","#5":"0/40/109432-18171-108564-1-x-23-target-x.jpg","#6":"0/308/128921-18171-110025-1-x-23-target-x.jpg"},
    "x23-10":{"#1":"6/60598/1397711-prv6365_cov.jpg","#2":"0/6754/1467335-x23_2_legion_cps_001.jpg","#3":"0/6754/1516089-x233c.jpg","#4":"5/56213/1590344-x_23__4th_series___4.jpg","#5":"5/50099/1636491-x235.jpg","#6":"4/49529/1685701-prv7850_cov.jpg","#7":"8/87073/1710688-x_23_7.jpg","#8":"8/87073/1747791-x_23_08.jpg","#9":"8/87073/1786881-x_23_09.jpg","#10":"9/96747/1814628-prv8672_cov.jpg","#11":"9/96747/1836486-prv8822_cov.jpg","#12":"7/79529/1892582-prv9124_cov.jpg","#13":"3/38919/1946352-x_23_13.jpg","#14":"5/57023/1996191-prv9670_cov.jpg","#15":"5/57023/2029933-prv9957_cov.jpg","#16":"6/67663/2089355-16.jpg","#17":"7/79529/2086877-prv10435_cov.jpg","#18":"1/18863/2116200-x23_18.jpg","#19":"6/67663/2168161-19.jpg","#20":"1/18863/2148573-x23.jpg","#21":"11/110017/2241233-www.jpg"},
    "x23-18":{"#1":"6/67663/6506271-01.jpg","#2":"6/67663/6529685-02.jpg","#3":"6/67663/6584095-03.jpg","#4":"6/67663/6606830-04.jpg","#5":"6/67663/6641777-05.jpg","#6":"6/67663/6677256-06.jpg","#7":"6/67663/6722421-07.jpg","#8":"6/67663/6754330-08.jpg","#9":"6/67663/6790041-09.jpg","#10":"6/67663/6840365-10.jpg","#11":"6/67663/6884554-11.jpg","#12":"6/67663/6948525-12.jpg"},
    "x23-dr":{"#1":"11144/111442876/8853750-x23deadlyregenesis2023001_preview-page-001-scaled.jpg","#2":"11144/111442876/8900037-hruf8x-l.jfif.jpg","#3":"11159/111592040/8962333-img_1048.jpeg","#4":"11159/111592040/8978245-img_1235.jpeg","#5":"11159/111592040/9004177-img_1568.jpeg"},
    "x23-lkw":{"#1":"11/110017/9561161-wwww.jpg","#2":"11/110017/9599518-wwww.jpg","#3":"11/110017/9634753-wwww.jpg","#4":"11/110017/9670402-wwww.jpg","#5":"11/110017/9686350-wwww.jpg","#6":"11161/111615891/9716169-cover.jpg","#7":"11/110017/9743694-wwww.jpg","#8":"11/110017/9785085-wwww.jpg","#9":"11/110017/9825213-wwww.jpg","#10":"11161/111615891/9851010-cover.jpg"},
    "x23-lks":{"#1":"11161/111615891/9887522-cover.jpg","#2":"11/110017/9907485-wwww.jpg","#3":"11/110017/9927496-wwww.jpg"},
    "x23-gx":{"#1":"11161/111615891/9991635-cover.jpg","#2":"11161/111615891/10023008-cover.jpg","#3":"11161/111615891/10054245-cover.jpg","#4":"11161/111615891/10081034-cover.jpg","#5":"11161/111615891/10105462-cover.jpg","#6":"11161/111615891/10139965-cover.jpg","#7":"11161/111615891/10153946-cover.jpg","#8":"11161/111615891/10194948-cover.jpg","#9":"11161/111615891/10211307-cover.jpg"}
};
const X23_PORTADAS = {};
Object.keys(X23_PORTADAS_REL).forEach(v => { X23_PORTADAS[v] = {}; Object.keys(X23_PORTADAS_REL[v]).forEach(k => { X23_PORTADAS[v][k] = _CLX23 + X23_PORTADAS_REL[v][k]; }); });
const X23_EM2 = "marvel-edad-moderna-2", X23_EA = "marvel-actualidad";
const X23_SERIES = [
    {"vol":"x23-05","nombre":"X-23 (2005)","anios":"2005","era":X23_EM2,"rangos":[[1,6]],"estricto":true,"verificado":true},
    {"vol":"x23-tx","nombre":"X-23: Target X","anios":"2007","era":X23_EM2,"rangos":[[1,6]],"estricto":true,"verificado":true},
    {"vol":"x23-10","nombre":"X-23 (2010)","anios":"2010-2012","era":X23_EA,"rangos":[[1,21]],"estricto":true,"verificado":true},
    {"vol":"x23-18","nombre":"X-23 (2018)","anios":"2018-2019","era":X23_EA,"rangos":[[1,12]],"estricto":true,"verificado":true},
    {"vol":"x23-dr","nombre":"X-23: Deadly Regenesis","anios":"2023","era":X23_EA,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"x23-lkw","nombre":"Laura Kinney: Wolverine","anios":"2025","era":X23_EA,"rangos":[[1,10]],"estricto":true,"verificado":true},
    {"vol":"x23-lks","nombre":"Laura Kinney: Sabretooth","anios":"2025-2026","era":X23_EA,"rangos":[[1,3]],"estricto":true,"verificado":true},
    {"vol":"x23-gx","nombre":"Generation X-23","anios":"2026","era":X23_EA,"rangos":[[1,9]],"estricto":true,"verificado":true}
];
X23_SERIES.forEach(s => { s.portadas = X23_PORTADAS[s.vol]; });
const X23_ENTRADAS = construirEntradasRun(X23_SERIES, "x23-run-usa");
poblarBotonesVolumenRun("x23-run-usa", X23_SERIES);
