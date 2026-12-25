// ============================================================
// HOWARD THE DUCK (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver silver-sable-data.js / man-thing-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "hd-"; constantes: HOWARD_*.
// Ya cargado en otro archivo (no se duplica): Howard the Duck Vol. 1 #1-8 y #16 (otras-series-marvel-data.js, "Howard the Duck Vol. 1"), Man-Thing Vol. 1 #1, Giant-Size Man-Thing #4-5, Adventure into Fear #19. Este run suma Vol. 1 #9-15 y #17-33 con el mismo nombre de serie.
// Numeración de volúmenes = Comic Vine: Vol. 1 (1976-86, #1-33; #32-33 salieron en 1986 y van en Moderna I), Annual 1977, Magazine 1979-81 (#1-9), The Movie 1986-87 (#1-3), Vol. 2 MAX 2002 (#1-6), 2007 (#1-4), Vol. 3 2015 (#1-5), Vol. 4 2016 (#1-11), Vol. 5 2024 (#1).
// Portadas: Comic Vine (hotlink scale_medium; las 64 verificadas con Image.onload, todas verticales).
// Sin cargar: tomos (Marvel Masterworks, Complete Collection, Omnibus, Essential, TPB de 2015-16), apariciones invitadas.
// ============================================================
const _CLHD = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const HOWARD_PORTADAS_REL = {
    "hd-v1":{"#9":"0/4/15446-2859-17213-1-howard-the-duck.jpg","#10":"0/4/15515-2859-17290-1-howard-the-duck.jpg","#11":"0/4/15594-2859-17375-1-howard-the-duck.jpg","#12":"8/84205/2835921-htd12nm9m012.jpg","#13":"0/4/15736-2859-17532-1-howard-the-duck.jpg","#14":"0/4/15817-2859-17622-1-howard-the-duck.jpg","#15":"0/4/15899-2859-17711-1-howard-the-duck.jpg","#17":"0/4/16071-2859-17901-1-howard-the-duck.jpg","#18":"1/16281/324159-2859-17984-2-howard-the-duck.jpg","#19":"1/16281/324163-2859-18068-2-howard-the-duck.jpg","#20":"0/4/16321-2859-18188-1-howard-the-duck.jpg","#21":"0/4/16396-2859-18270-1-howard-the-duck.jpg","#22":"1/16281/324150-2859-18349-2-howard-the-duck.jpg","#23":"0/4/16551-2859-18439-1-howard-the-duck.jpg","#24":"0/4/16625-2859-18520-1-howard-the-duck.jpg","#25":"0/4/16698-2859-18601-1-howard-the-duck.jpg","#26":"0/4/16770-2859-18680-1-howard-the-duck.jpg","#27":"0/4/16916-2859-18840-1-howard-the-duck.jpg","#28":"0/4/17050-2859-18987-1-howard-the-duck.jpg","#29":"0/4/17210-2859-19214-1-howard-the-duck.jpg","#30":"0/4/17340-2859-19389-1-howard-the-duck.jpg","#31":"0/4/17468-2859-19532-1-howard-the-duck.jpg"},
    "hd-v1b":{"#32":"0/4/23683-3636-26398-1-howard-the-duck.jpg","#33":"8/81783/1721873-24424_3636_27182_1_howard_the_duck_super.jpg"},
    "hd-an":{"#1":"2/29571/606250-1977_08_htd14a_annual.jpg"},
    "hd-mag":{"#1":"0/4/17780-3005-19871-1-howard-the-duck.jpg","#2":"0/4/17905-3005-20010-1-howard-the-duck.jpg","#3":"0/4/18048-3005-20189-1-howard-the-duck.jpg","#4":"0/4/18111-3005-20262-1-howard-the-duck.jpg","#5":"0/4/18242-3005-20408-1-howard-the-duck.jpg","#6":"0/4/18373-3005-20548-1-howard-the-duck.jpg","#7":"0/4/18496-3005-20684-1-howard-the-duck.jpg","#8":"0/4/18613-3005-20814-1-howard-the-duck.jpg","#9":"0/4/18909-3005-21130-1-howard-the-duck.jpg"},
    "hd-mov":{"#1":"0/4/24734-3637-27510-1-howard-the-duck-the.jpg","#2":"0/4/24912-3637-27702-1-howard-the-duck-the.jpg","#3":"0/4/25014-3637-27813-1-howard-the-duck-the.jpg"},
    "hd-v2":{"#1":"0/4/74126-9241-73015-1-howard-the-duck.jpg","#2":"0/4/74127-9241-73016-1-howard-the-duck.jpg","#3":"0/4/74128-9241-73017-1-howard-the-duck.jpg","#4":"0/4/53179-9241-73018-1-howard-the-duck.jpg","#5":"0/4/53180-9241-73019-1-howard-the-duck.jpg","#6":"0/4/53181-9241-73020-1-howard-the-duck.jpg"},
    "hd-07":{"#1":"0/4312/203233-19214-115136-2-howard-the-duck.jpg","#2":"11/110017/2770358-htd_2_dcp_0000.jpg","#3":"11/110017/2776937-htd_3_dcp_0000.jpg","#4":"11/110017/2776952-htd_4_dcp_0000.jpg"},
    "hd-v3":{"#1":"6/67663/4440316-01.jpg","#2":"6/67663/4493022-02.jpg","#3":"6/67663/4558230-03.jpg","#4":"6/67663/4642828-04.jpg","#5":"6/67663/4739568-05.jpg"},
    "hd-v4":{"#1":"6/67663/4887896-01.jpg","#2":"6/67663/4934921-02.jpg","#3":"6/67663/4978964-03.jpg","#4":"6/67663/5031990-04.jpg","#5":"6/67663/5088312-05.jpg","#6":"6/67663/5160351-06.jpg","#7":"6/67663/5187702-07.jpg","#8":"6/67663/5252576-08.jpg","#9":"6/67663/5342778-09.jpg","#10":"6/67663/5408881-10.jpg","#11":"6/67663/5479566-11.jpg"},
    "hd-v5":{"#1":"11/110017/9180545-wwww.jpg"}
};
const HOWARD_PORTADAS = {};
Object.keys(HOWARD_PORTADAS_REL).forEach(v => { HOWARD_PORTADAS[v] = {}; Object.keys(HOWARD_PORTADAS_REL[v]).forEach(k => { HOWARD_PORTADAS[v][k] = _CLHD + HOWARD_PORTADAS_REL[v][k]; }); });
const HOWARD_EB = "marvel-edad-bronce", HOWARD_EM1 = "marvel-edad-moderna-1", HOWARD_EM2 = "marvel-edad-moderna-2", HOWARD_EA = "marvel-actualidad";
const HOWARD_SERIES = [
    {"vol":"hd-v1","nombre":"Howard the Duck Vol. 1","anios":"1976-1979","era":HOWARD_EB,"rangos":[[9,15],[17,31]],"alias":["Howard the Duck"],"verificado":true},
    {"vol":"hd-v1b","nombre":"Howard the Duck Vol. 1","anios":"1986","era":HOWARD_EM1,"rangos":[[32,33]],"alias":["Howard the Duck"],"verificado":true},
    {"vol":"hd-an","nombre":"Howard the Duck Annual","anios":"1977","era":HOWARD_EB,"rangos":[[1,1]],"soloNombre":true,"verificado":true},
    {"vol":"hd-mag","nombre":"Howard the Duck Magazine","anios":"1979-1981","era":HOWARD_EB,"rangos":[[1,9]],"soloNombre":true,"verificado":true},
    {"vol":"hd-mov","nombre":"Howard the Duck: The Movie","anios":"1986-1987","era":HOWARD_EM1,"rangos":[[1,3]],"soloNombre":true,"verificado":true},
    {"vol":"hd-v2","nombre":"Howard the Duck Vol. 2","anios":"2002","era":HOWARD_EM2,"rangos":[[1,6]],"soloNombre":true,"verificado":true},
    {"vol":"hd-07","nombre":"Howard the Duck (2007)","anios":"2007-2008","era":HOWARD_EM2,"rangos":[[1,4]],"soloNombre":true,"verificado":true},
    {"vol":"hd-v3","nombre":"Howard the Duck Vol. 3","anios":"2015","era":HOWARD_EA,"rangos":[[1,5]],"soloNombre":true,"verificado":true},
    {"vol":"hd-v4","nombre":"Howard the Duck Vol. 4","anios":"2016","era":HOWARD_EA,"rangos":[[1,11]],"soloNombre":true,"verificado":true},
    {"vol":"hd-v5","nombre":"Howard the Duck Vol. 5","anios":"2024","era":HOWARD_EA,"rangos":[[1,1]],"soloNombre":true,"verificado":true}
];
HOWARD_SERIES.forEach(s => { s.portadas = HOWARD_PORTADAS[s.vol]; });
const HOWARD_ENTRADAS = construirEntradasRun(HOWARD_SERIES, "howard-the-duck-run-usa");
poblarBotonesVolumenRun("howard-the-duck-run-usa", HOWARD_SERIES);
