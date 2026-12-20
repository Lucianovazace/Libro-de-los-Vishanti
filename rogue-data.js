// ============================================================
// ROGUE (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / shang-chi-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "ro-"; constantes: ROGUE_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// Whakoom no tiene las series propias de Rogue (1995, 2001, 2004, 2025-26): portadas de Comic Vine (URL scale_large estable) y fechas de Comic Vine. Rogue & Gambit (2018 y 2023): portadas de Whakoom.
// Vol. 1 = miniserie 1995 (#1-4), Vol. 2 = miniserie 2001 (#1-4), Vol. 3 = serie 2004-05 (#1-12), numeración de Comic Vine; Rogue Storm (dic. 2025-feb. 2026) #1-3; "Rogue" de 2026 (mar.-jul. 2026) #1-5 (Comic Vine lo llama Rogue 2026).
// Rogue & Gambit se cargó acá y no en gambit-data.js.
// ============================================================
const ROGUE_PORTADAS = {
    "ro-v1": {"#1":"https://comicvine.gamespot.com/a/uploads/scale_large/6/67663/2515481-01.jpg","#2":"https://comicvine.gamespot.com/a/uploads/scale_large/6/67663/2515482-02.jpg","#3":"https://comicvine.gamespot.com/a/uploads/scale_large/6/67663/2515483-03.jpg","#4":"https://comicvine.gamespot.com/a/uploads/scale_large/6/67663/2515484-04.jpg"},
    "ro-v2": {"#1":"https://comicvine.gamespot.com/a/uploads/scale_large/1/15977/421760-211%20rogue%201.jpg","#2":"https://comicvine.gamespot.com/a/uploads/scale_large/2/26954/497797-2001_rogue_2.jpg","#3":"https://comicvine.gamespot.com/a/uploads/scale_large/2/26954/497800-2001_rogue_3.jpg","#4":"https://comicvine.gamespot.com/a/uploads/scale_large/2/26954/497802-2001_rogue_4.jpg"},
    "ro-v3": {"#1":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230382-19612-117667-2-rogue.jpg","#2":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230383-19612-117747-1-rogue.jpg","#3":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230384-19612-117748-1-rogue.jpg","#4":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230395-19612-117749-1-rogue.jpg","#5":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230401-19612-117751-1-rogue.jpg","#6":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230403-19612-117752-1-rogue.jpg","#7":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230819-19612-117832-1-rogue.jpg","#8":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230826-19612-117834-1-rogue.jpg","#9":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230827-19612-117835-1-rogue.jpg","#10":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230836-19612-117836-1-rogue.jpg","#11":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230844-19612-117838-1-rogue.jpg","#12":"https://comicvine.gamespot.com/a/uploads/scale_large/1/10135/230847-19612-117837-1-rogue.jpg"},
    "ro-rg18": {"#1":"35/17/23c25219a3194adeadab1addabbb7680","#2":"2c/2b/df0fa4407bde46f9a4db2626b4ea4346","#3":"1e/11/29d4bd12d6e049e5bee083563056b228","#4":"07/35/1a2b1b519a00462ead5d2db565452d91","#5":"10/2d/4479cf3ca6a148c4a71a3a7c97056ac9"},
    "ro-rg23": {"#1":"0b/19/fb800381f30f409cb81d534153fec91a","#2":"05/38/7d0555821d6a4d2788adfd7b8a484a47","#3":"39/18/382ff4f4674346d4bf4eae5f11232004","#4":"0f/3d/c2a7b85322e1477b9ed9d1c9b6b2d7bb","#5":"21/0d/5be4b72ba9154a688f405c76114f1d9e"},
    "ro-rs": {"#1":"https://comicvine.gamespot.com/a/uploads/scale_large/11/110017/9892340-wwww.jpg","#2":"https://comicvine.gamespot.com/a/uploads/scale_large/11161/111615891/9913069-cover.jpg","#3":"https://comicvine.gamespot.com/a/uploads/scale_large/11161/111615891/9938962-cover.jpg"},
    "ro-26": {"#1":"https://comicvine.gamespot.com/a/uploads/scale_large/11161/111615891/9967051-cover.jpg","#2":"https://comicvine.gamespot.com/a/uploads/scale_large/11161/111615891/9998188-cover.jpg","#3":"https://comicvine.gamespot.com/a/uploads/scale_large/11161/111615891/10023069-cover.jpg","#4":"https://comicvine.gamespot.com/a/uploads/scale_large/11161/111615891/10048153-cover.jpg","#5":"https://comicvine.gamespot.com/a/uploads/scale_large/11161/111615891/10075363-cover.jpg"}
};
const ROGUE_SERIES = [
    {"vol":"ro-v1","nombre":"Rogue Vol. 1 (1995)","anios":"1995","era":"marvel-edad-moderna-1","rangos":[[1,4]],"alias":["Rogue Vol. 1","Rogue"],"estricto":true,"verificado":true},
    {"vol":"ro-v2","nombre":"Rogue Vol. 2 (2001)","anios":"2001","era":"marvel-edad-moderna-2","rangos":[[1,4]],"alias":["Rogue Vol. 2","Rogue"],"estricto":true,"verificado":true},
    {"vol":"ro-v3","nombre":"Rogue Vol. 3 (2004)","anios":"2004-2005","era":"marvel-edad-moderna-2","rangos":[[1,12]],"alias":["Rogue Vol. 3","Rogue"],"estricto":true,"verificado":true},
    {"vol":"ro-rg18","nombre":"Rogue & Gambit (2018)","anios":"2018","era":"marvel-actualidad","rangos":[[1,5]],"alias":["Rogue & Gambit"],"verificado":false,"estricto":true},
    {"vol":"ro-rg23","nombre":"Rogue & Gambit (2023)","anios":"2023","era":"marvel-actualidad","rangos":[[1,5]],"alias":["Rogue & Gambit"],"verificado":false,"estricto":true},
    {"vol":"ro-rs","nombre":"Rogue Storm","anios":"2025-2026","era":"marvel-actualidad","rangos":[[1,3]],"verificado":false,"estricto":true},
    {"vol":"ro-26","nombre":"Rogue Vol. 4 (2026)","anios":"2026","era":"marvel-actualidad","rangos":[[1,5]],"alias":["Rogue Vol. 4","Rogue"],"verificado":false,"estricto":true}
];
ROGUE_SERIES.forEach(s => { s.portadas = ROGUE_PORTADAS[s.vol]; });
const ROGUE_ENTRADAS = construirEntradasRun(ROGUE_SERIES, "rogue-run-usa");
poblarBotonesVolumenRun("rogue-run-usa", ROGUE_SERIES);
