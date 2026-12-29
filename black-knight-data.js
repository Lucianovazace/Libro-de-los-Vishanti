// ============================================================
// BLACK KNIGHT (MARVEL) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver gamora-data.js / sentry-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "bkn-"; constantes: BLACKKNIGHT_*.
// Numeración de volúmenes = Comic Vine: Black Knight 1990 (4050-4386, #1-4), Black Knight: Exodus 1996 (18157, #1), Black Knight 2016 (86096, #1-5), Black Knight: Curse of the Ebony Blade 2021 (134613, #1-5), King in Black: Black Knight 2021 (133609, #1).
// Nombres con año porque "Black Knight #1" existe en 1990 y 2016 (Dane Whitman 1990 / Eobar Garrington 2016).
// Sin cargar: Black Knight 1955 #1-5 y sus reediciones digitales 2009/2010 (Sir Percy of Scandia, otro personaje), tomos (The Fall of Dane Whitman TPB, Curse of the Ebony Blade TPB, Masterworks Atlas Era Black Knight/Yellow Claw) y apariciones en Avengers, Defenders, Captain Britain, etc. (otros runs). Ediciones no Marvel (Zenescope, Tokyopop, Panini) son otras obras.
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// ============================================================
const _CLBKN = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const BLACKKNIGHT_PORTADAS_REL = {
    "bkn-90":{"#1":"11/117763/2559710-01.jpg","#2":"11/117763/2559713-02.jpg","#3":"11/117763/2559715-03.jpg","#4":"11/117763/2559716-04.jpg"},
    "bkn-ex":{"#1":"11/117763/3308115-199612%20black%20knight%20-%20exodus%20v1%20%231%20-%20page%201.jpg"},
    "bkn-16":{"#1":"6/67663/4912384-01.jpg","#2":"6/67663/4945217-02.jpg","#3":"6/67663/4996026-03.jpg","#4":"6/67663/5042503-04.jpg","#5":"6/67663/5088309-05.jpg"},
    "bkn-ceb":{"#1":"6/67663/7873057-01.jpg","#2":"6/67663/7929809-02.jpg","#3":"6/67663/7978318-03.jpg","#4":"6/67663/8051510-04.jpg","#5":"6/67663/8077997-05.jpg"},
    "bkn-kib":{"#1":"6/67663/7797287-01.jpg"}
};
const BLACKKNIGHT_PORTADAS = {};
Object.keys(BLACKKNIGHT_PORTADAS_REL).forEach(v => { BLACKKNIGHT_PORTADAS[v] = {}; Object.keys(BLACKKNIGHT_PORTADAS_REL[v]).forEach(k => { BLACKKNIGHT_PORTADAS[v][k] = _CLBKN + BLACKKNIGHT_PORTADAS_REL[v][k]; }); });
const BLACKKNIGHT_M1 = "marvel-edad-moderna-1", BLACKKNIGHT_EA = "marvel-actualidad";
const BLACKKNIGHT_SERIES = [
    {"vol":"bkn-90","nombre":"Black Knight (1990)","anios":"1990","era":BLACKKNIGHT_M1,"rangos":[[1,4]],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"bkn-ex","nombre":"Black Knight: Exodus","anios":"1996","era":BLACKKNIGHT_M1,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"soloNombre":true,"verificado":false},
    {"vol":"bkn-16","nombre":"Black Knight (2016)","anios":"2016","era":BLACKKNIGHT_EA,"rangos":[[1,5]],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"bkn-ceb","nombre":"Black Knight: Curse of the Ebony Blade","anios":"2021","era":BLACKKNIGHT_EA,"rangos":[[1,5]],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"bkn-kib","nombre":"King in Black: Black Knight","anios":"2021","era":BLACKKNIGHT_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"soloNombre":true,"verificado":true}
];
BLACKKNIGHT_SERIES.forEach(s => { s.portadas = BLACKKNIGHT_PORTADAS[s.vol]; });
const BLACKKNIGHT_ENTRADAS = construirEntradasRun(BLACKKNIGHT_SERIES, "black-knight-run-usa");
poblarBotonesVolumenRun("black-knight-run-usa", BLACKKNIGHT_SERIES);
