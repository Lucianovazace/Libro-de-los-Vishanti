// ============================================================
// MAN-THING (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver jessica-jones-data.js / wonder-man-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "mt-"; constantes: MANTHING_*.
// Series (Comic Vine): Savage Tales #1 (1971), Adventure into Fear #10-18, Man-Thing Vol. 1 (1974-75) #2-22, Giant-Size Man-Thing #1-3, Vol. 2 (1979-81) #1-11, Vol. 3 (1997-98) #1-8, Vol. 4 (2004) #1-3, Legion of Monsters: Man-Thing (2007), The Infernal Man-Thing (2012) #1-3, Vol. 5 (2017) #1-5, Curse of the Man-Thing (2021, 4 one-shots).
// Ya cargado en otro lugar (no se duplica): Adventure into Fear #19, Man-Thing Vol. 1 #1 y Giant-Size Man-Thing #4-5 (otras-series-marvel-data.js).
// Era: Bronce (1971-81), Moderna I (1997-98), Moderna II (2004-07), Actualidad (2012-21).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: tomos (Essential, Omnibus, Masterworks, Complete Collection de Gerber, Curse of the Man-Thing Marvel Select) y apariciones invitadas (Marvel Team-Up #68, Marvel Two-in-One, Marvel Comics Presents, Strange Tales, etc.).
// ============================================================
const _MTCV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const MANTHING_PORTADAS_REL = {
    "mt-sav":{"#1":"8/80654/1880689-010001.jpg"},
    "mt-fear":{"#10":"8/84205/2980769-fear10nm9m014.jpg","#11":"0/4/11468-2472-12738-1-fear.jpg","#12":"0/4/11619-2472-12924-1-fear.jpg","#13":"0/4/11765-2472-13107-1-fear.jpg","#14":"0/4/11890-2472-13275-1-fear.jpg","#15":"0/4/12049-2472-13477-1-fear.jpg","#16":"0/4/12126-2472-13575-1-fear.jpg","#17":"0/4/12224-2472-13692-1-fear.jpg","#18":"0/4/12311-2472-13792-1-fear.jpg"},
    "mt-v1":{"#2":"11133/111333702/6776874-man-thing%20%281974-1975%29%20002-000.jpg","#3":"11133/111333702/6776875-man-thing%20%281974-1975%29%20003-000.jpg","#4":"11133/111333702/6776879-man-thing%20%281974-1975%29%20004-000.jpg","#5":"11133/111333702/6776883-man-thing%20%281974-1975%29%20005-000.jpg","#6":"11133/111333702/6776884-man-thing%20%281974-1975%29%20006-000.jpg","#7":"11133/111333702/6776888-man-thing%20%281974-1975%29%20007-000.jpg","#8":"11133/111333702/6776889-man-thing%20%281974-1975%29%20008-000.jpg","#9":"11133/111333702/6776891-man-thing%20%281974-1975%29%20009-000.jpg","#10":"11133/111333702/6776892-man-thing%20%281974-1975%29%20010-000.jpg","#11":"11133/111333702/6776893-man-thing%20%281974-1975%29%20011-000.jpg","#12":"11133/111333702/6776895-man-thing%20%281974-1975%29%20012-000.jpg","#13":"11133/111333702/6776902-man-thing%20%281974-1975%29%20013-000.jpg","#14":"11133/111333702/6776903-man-thing%20%281974-1975%29%20014-000.jpg","#15":"11133/111333702/6776904-man-thing%20%281974-1975%29%20015-000.jpg","#16":"11133/111333702/6776905-man-thing%20%281974-1975%29%20016-000.jpg","#17":"11133/111333702/6776908-man-thing%20%281974-1975%29%20017-000.jpg","#18":"11133/111333702/6776910-man-thing%20%281974-1975%29%20018-000.jpg","#19":"0/4/13731-2693-15386-1-man-thing.jpg","#20":"0/4/13826-2693-15488-1-man-thing.jpg","#21":"0/4/13921-2693-15589-1-man-thing.jpg","#22":"0/4/14016-2693-15689-1-man-thing.jpg"},
    "mt-gs":{"#1":"0/4/12950-2684-14522-1-giant-size-man-thing.jpg","#2":"0/4/49304-2684-62763-1-giant-size-man-thing.jpg","#3":"0/4/53651-2684-73865-1-giant-size-man-thing.jpg"},
    "mt-v2":{"#1":"0/4/17823-3006-19922-1-man-thing.jpg","#2":"0/4/17967-3006-20101-1-man-thing.jpg","#3":"0/4/18094-3006-20245-1-man-thing.jpg","#4":"0/4/18223-3006-20389-1-man-thing.jpg","#5":"0/4/18349-3006-20530-1-man-thing.jpg","#6":"0/4/18479-3006-20667-1-man-thing.jpg","#7":"0/4/18596-3006-20797-1-man-thing.jpg","#8":"0/4/18755-3006-20971-1-man-thing.jpg","#9":"0/4/18891-3006-21112-1-man-thing.jpg","#10":"0/4/19017-3006-21245-1-man-thing.jpg","#11":"0/4/19145-3006-21379-1-man-thing.jpg"},
    "mt-v3":{"#1":"0/2747/114560-18540-108955-1-man-thing.JPG","#2":"0/2747/115292-18540-108999-1-man-thing.JPG","#3":"0/1867/1898648-mt3.jpg","#4":"5/52080/1160048-m_t_v3_4.jpg","#5":"0/2747/115295-18540-109001-1-man-thing.JPG","#6":"5/52080/1166560-m_t_v3_6.jpg","#7":"5/52080/1167788-m_t_v3_7.jpg","#8":"5/52080/1167790-m_t_v3_8.jpg"},
    "mt-v4":{"#1":"6/67663/6694414-4600828051-73348.jpg","#2":"6/67663/6694415-3935186060-73348.jpg","#3":"0/4/66234-11303-99231-1-man-thing.jpg"},
    "mt-v5":{"#1":"6/67663/5734662-01.jpg","#2":"6/67663/5773210-02.jpg","#3":"6/67663/5820779-03.jpg","#4":"6/67663/5873579-04.jpg","#5":"6/67663/5914502-05.jpg"},
    "mt-lom":{"#1":"0/2868/108509-18481-108516-1-legion-of-monsters.jpg"},
    "mt-inf":{"#1":"3/31666/2444475-prv12850_cov.jpg","#2":"3/31666/2472514-prv12976_cov.jpg","#3":"7/71975/2557128-prev_img.jpg"},
    "mt-curse":{"#1":"6/67663/8093660-01.jpg"},
    "mt-curse-av":{"#1":"6/67663/7894278-01.jpg"},
    "mt-curse-sm":{"#1":"6/67663/7941199-01.jpg"},
    "mt-curse-xm":{"#1":"6/67663/7955517-01.jpg"}
};
const MANTHING_PORTADAS = {};
Object.keys(MANTHING_PORTADAS_REL).forEach(v => { MANTHING_PORTADAS[v] = {}; Object.keys(MANTHING_PORTADAS_REL[v]).forEach(k => { MANTHING_PORTADAS[v][k] = _MTCV + MANTHING_PORTADAS_REL[v][k]; }); });
const MANTHING_EB = "marvel-edad-bronce", MANTHING_EM1 = "marvel-edad-moderna-1", MANTHING_EM2 = "marvel-edad-moderna-2", MANTHING_EA = "marvel-actualidad";
const MANTHING_SERIES = [
    {"vol":"mt-sav","nombre":"Savage Tales","anios":"1971","era":MANTHING_EB,"rangos":[[1,1]],"alias":["Savage Tales"],"verificado":true},
    {"vol":"mt-fear","nombre":"Adventure into Fear","anios":"1972-1973","era":MANTHING_EB,"rangos":[[10,18]],"alias":["Adventure into Fear"],"estricto":true,"verificado":true},
    {"vol":"mt-v1","nombre":"Man-Thing Vol. 1","anios":"1974-1975","era":MANTHING_EB,"rangos":[[2,22]],"alias":["Man-Thing"],"verificado":true},
    {"vol":"mt-gs","nombre":"Giant-Size Man-Thing","anios":"1974-1975","era":MANTHING_EB,"rangos":[[1,3]],"verificado":true},
    {"vol":"mt-v2","nombre":"Man-Thing Vol. 2","anios":"1979-1981","era":MANTHING_EB,"rangos":[[1,11]],"alias":["Man-Thing"],"verificado":true},
    {"vol":"mt-v3","nombre":"Man-Thing Vol. 3","anios":"1997-1998","era":MANTHING_EM1,"rangos":[[1,8]],"alias":["Man-Thing"],"verificado":true},
    {"vol":"mt-v4","nombre":"Man-Thing Vol. 4","anios":"2004","era":MANTHING_EM2,"rangos":[[1,3]],"alias":["Man-Thing"],"verificado":true},
    {"vol":"mt-lom","nombre":"Legion of Monsters: Man-Thing","anios":"2007","era":MANTHING_EM2,"rangos":[],"extras":["#1"],"unico":true,"verificado":true},
    {"vol":"mt-inf","nombre":"The Infernal Man-Thing","anios":"2012","era":MANTHING_EA,"rangos":[[1,3]],"verificado":true},
    {"vol":"mt-v5","nombre":"Man-Thing Vol. 5","anios":"2017","era":MANTHING_EA,"rangos":[[1,5]],"alias":["Man-Thing"],"verificado":true},
    {"vol":"mt-curse","nombre":"Curse of the Man-Thing","anios":"2021","era":MANTHING_EA,"rangos":[],"extras":["#1"],"unico":true,"verificado":true},
    {"vol":"mt-curse-av","nombre":"Avengers: Curse of the Man-Thing","anios":"2021","era":MANTHING_EA,"rangos":[],"extras":["#1"],"unico":true,"verificado":true},
    {"vol":"mt-curse-sm","nombre":"Spider-Man: Curse of the Man-Thing","anios":"2021","era":MANTHING_EA,"rangos":[],"extras":["#1"],"unico":true,"verificado":true},
    {"vol":"mt-curse-xm","nombre":"X-Men: Curse of the Man-Thing","anios":"2021","era":MANTHING_EA,"rangos":[],"extras":["#1"],"unico":true,"verificado":true}
];
MANTHING_SERIES.forEach(s => { s.portadas = MANTHING_PORTADAS[s.vol]; });
const MANTHING_ENTRADAS = construirEntradasRun(MANTHING_SERIES, "man-thing-run-usa");
poblarBotonesVolumenRun("man-thing-run-usa", MANTHING_SERIES);
