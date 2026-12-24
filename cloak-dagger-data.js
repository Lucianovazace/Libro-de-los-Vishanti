// ============================================================
// CLOAK AND DAGGER (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver namor-data.js / defenders-data.js / hellstrom-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "cd-"; constantes: CLOAK_*.
// Ya cargado en otro archivo (no se duplica): Spectacular Spider-Man #64 (debut, spiderman-data.js). "Marvel Graphic Novel" aquí es solo el #34 (el #24 ya está en otras-series-marvel-data.js).
// Numeración de volúmenes = Comic Vine: Cloak and Dagger (1983, #1-4), Cloak and Dagger (1985, #1-11), Strange Tales Vol. 3 (1987, #1-19, Cloak & Dagger + Doctor Strange; el Vol. 1 ya está en otras-series-marvel-data.js).
// Era: Bronce (1983-84), Moderna I (1985-91), Moderna II (2010), Actualidad (2011-26).
// Portadas: Comic Vine (hotlink scale_medium; las 64 verificadas con Image.onload). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: tomos (Cloak and Dagger Omnibus, Lost and Found, Runaways and Reversals, Agony and Ecstasy, Predator and Prey TPB), Shades of Gray (2018, infinite comic digital), Cloak and Dagger 2018 #1-3 (digital), Cloak and Dagger 1952 (Ziff-Davis, otro personaje), Cloak en Dagger (edición holandesa), apariciones invitadas.
// ============================================================
const _CLV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const CLOAK_PORTADAS_REL = {
    "cd-v1":{"#1":"6/67663/2032754-01.jpg","#2":"6/67663/2032755-02.jpg","#3":"6/67663/2032756-03.jpg","#4":"6/67663/2032757-04.jpg"},
    "cd-v2":{"#1":"6/67663/3586667-01.jpg","#2":"6/67663/2032671-02.jpg","#3":"6/67663/2032672-03.jpg","#4":"6/67663/2032674-04.jpg","#5":"0/4/23869-3475-26596-1-cloak-and-dagger.jpg","#6":"0/4/24048-3475-26788-1-cloak-and-dagger.jpg","#7":"0/4/24235-3475-26986-1-cloak-and-dagger.jpg","#8":"0/4/24420-3475-27178-1-cloak-and-dagger.jpg","#9":"6/67663/2032675-09.jpg","#10":"6/67663/2032676-10.jpg","#11":"0/4/25089-3475-27896-1-cloak-and-dagger.jpg"},
    "cd-st":{"#1":"0/4/25203-3863-28020-1-strange-tales.jpg","#2":"0/4/25294-3863-28121-1-strange-tales.jpg","#3":"0/4/25398-3863-28231-1-strange-tales.jpg","#4":"0/4/25505-3863-28347-1-strange-tales.jpg","#5":"0/4/25616-3863-28467-1-strange-tales.jpg","#6":"0/4/25715-3863-28573-1-strange-tales.jpg","#7":"0/4/25831-3863-28697-1-strange-tales.jpg","#8":"0/4/25936-3863-28813-1-strange-tales.jpg","#9":"0/4/26048-3863-28932-1-strange-tales.jpg","#10":"8/84205/3320880-%24%28kgrhqrhjfefgkkjecpvbrwlqvcvwq~~60_57.jpg","#11":"0/4/26361-3863-29270-1-strange-tales.jpg","#12":"0/4/26464-3863-29380-1-strange-tales.jpg","#13":"0/4/26567-3863-29491-1-strange-tales.jpg","#14":"0/4/26670-3863-29600-1-strange-tales.jpg","#15":"0/4/26778-3863-29716-1-strange-tales.jpg","#16":"0/4/26883-3863-29835-1-strange-tales.jpg","#17":"0/4/26992-3863-29952-1-strange-tales.jpg","#18":"0/4/27100-3863-30067-1-strange-tales.jpg","#19":"0/4/27214-3863-30191-1-strange-tales.jpg"},
    "cd-mgn":{"#34":"5/59059/1289641-marvel_graphic_novel__34_p00fc.jpg"},
    "cd-mm":{"#1":"6/67663/2032730-01.jpg","#2":"6/67663/2032731-02.jpg","#3":"6/67663/2032732-03.jpg","#4":"6/67663/2032733-04.jpg","#5":"6/67663/2032734-05.jpg","#6":"6/67663/2032737-06.jpg","#7":"6/67663/2032738-07.jpg","#8":"6/67663/2032739-08.jpg","#9":"6/67663/2032740-09.jpg","#10":"6/67663/2032741-10.jpg","#11":"6/67663/2032743-11.jpg","#12":"6/67663/2032744-12.jpg","#13":"6/67663/2032745-13.jpg","#14":"6/67663/2032746-14.jpg","#15":"6/67663/2032747-15.jpg","#16":"6/67663/2032748-16.jpg","#17":"6/67663/2032749-17.jpg","#18":"6/67663/2032751-18.jpg","#19":"6/67663/2032752-19.jpg"},
    "cd-bc":{"#1":"0/5344/1169281-cloak_and_dagger.jpg"},
    "cd-si":{"#1":"9/93295/1956458-image__13_.jpg","#2":"9/93295/2014901-spider_island_cloak_and_dagger_2_674x1024_1_.jpg","#3":"10/108178/2059307-clipboard01.jpg"},
    "cd-ne":{"#1":"6/67663/6737673-01.jpg","#2":"6/67663/6771018-02.jpg","#3":"6/67663/6819191-03.jpg"},
    "cd-cod":{"#1":"11/110017/9902666-wwww.jpg","#2":"11161/111615891/9922935-cover.jpg","#3":"11/110017/9944543-wwww.jpg"}
};
const CLOAK_PORTADAS = {};
Object.keys(CLOAK_PORTADAS_REL).forEach(v => { CLOAK_PORTADAS[v] = {}; Object.keys(CLOAK_PORTADAS_REL[v]).forEach(k => { CLOAK_PORTADAS[v][k] = _CLV + CLOAK_PORTADAS_REL[v][k]; }); });
const CLOAK_EB = "marvel-edad-bronce", CLOAK_EM1 = "marvel-edad-moderna-1", CLOAK_EM2 = "marvel-edad-moderna-2", CLOAK_EA = "marvel-actualidad";
const CLOAK_SERIES = [
    {"vol":"cd-v1","nombre":"Cloak and Dagger Vol. 1","anios":"1983-1984","era":CLOAK_EB,"rangos":[[1,4]],"alias":["Cloak and Dagger"],"estricto":true,"verificado":true},
    {"vol":"cd-v2","nombre":"Cloak and Dagger Vol. 2","anios":"1985-1987","era":CLOAK_EM1,"rangos":[[1,11]],"verificado":true},
    {"vol":"cd-st","nombre":"Strange Tales Vol. 3","anios":"1987-1988","era":CLOAK_EM1,"rangos":[[1,19]],"verificado":true},
    {"vol":"cd-mgn","nombre":"Marvel Graphic Novel","anios":"1988","era":CLOAK_EM1,"rangos":[[34,34]],"verificado":true},
    {"vol":"cd-mm","nombre":"The Mutant Misadventures of Cloak and Dagger","anios":"1988-1991","era":CLOAK_EM1,"rangos":[[1,19]],"verificado":true},
    {"vol":"cd-bc","nombre":"Cloak and Dagger: The Broken Church","anios":"2010","era":CLOAK_EM2,"rangos":[],"extras":["#1"],"unico":true,"verificado":false},
    {"vol":"cd-si","nombre":"Spider-Island: Cloak & Dagger","anios":"2011","era":CLOAK_EA,"rangos":[[1,3]],"verificado":true},
    {"vol":"cd-ne","nombre":"Cloak and Dagger: Negative Exposure","anios":"2018-2019","era":CLOAK_EA,"rangos":[[1,3]],"verificado":true},
    {"vol":"cd-cod","nombre":"Cloak or Dagger","anios":"2025-2026","era":CLOAK_EA,"rangos":[[1,3]],"verificado":true}
];
CLOAK_SERIES.forEach(s => { s.portadas = CLOAK_PORTADAS[s.vol]; });
const CLOAK_ENTRADAS = construirEntradasRun(CLOAK_SERIES, "cloak-dagger-run-usa");
poblarBotonesVolumenRun("cloak-dagger-run-usa", CLOAK_SERIES);
