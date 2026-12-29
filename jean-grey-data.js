// ============================================================
// JEAN GREY (MARVEL) - RUN EN USA (series propias de Jean Grey / Phoenix). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver colossus-data.js / psylocke-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "jg-"; constantes: JEANGREY_*.
// Numeración de volúmenes = Comic Vine: Phoenix (The Untold Story) 1984 (4050-27080), X-Men Origins: Jean Grey 2008 (4050-22629), Jean Grey 2017-18 (4050-101195, #1-11), Generations: Phoenix & Jean Grey 2017 (4050-103386), Jean Grey 2023-24 (4050-153119, #1-4), Phoenix 2024-25 (4050-158896, #1-15).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Ya cargado en otros runs (NO se duplica): X-Men: Phoenix - Endsong (x-men-data.js), Phoenix Resurrection: The Return of Jean Grey (eventos-marvel-data.js), The Adventures of Cyclops and Phoenix (cyclops-data.js), Giant-Size X-Men: Jean Grey and Emma Frost (emma-frost-data.js).
// Sin cargar: TPB/recopilatorios (Jean Grey: Nightmare Fuel, Final Fight, Flames of Fear, Phoenix 2025 Vol. 1-3, Omnibus, True Believers), X-Men: Phoenix 1999 (Askani Rising, Rachel Summers), Legacy of Fire 2003, Warsong (Emma Frost), Jean Grey 2027 (no publicada), apariciones en X-Men / New X-Men / Uncanny X-Men (quedan en esos runs).
// ============================================================
const _CLJG = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const JEANGREY_PORTADAS_REL = {
    "jg-us":{"#1":"7/70215/2690006-phoenix_the_untold_story_vol_1_1.jpg"},
    "jg-xo":{"#1":"6/67663/2207608-01.jpg"},
    "jg-17":{"#1":"6/67663/5830898-01.jpg","#2":"6/67663/5864496-02.jpg","#3":"6/67663/5923780-03.jpg","#4":"6/67663/5949849-04.jpg","#5":"6/67663/5996714-05.jpg","#6":"6/67663/6029743-06.jpg","#7":"6/67663/6061110-07.jpg","#8":"6/67663/6114090-08.jpg","#9":"6/67663/6164966-09.jpg","#10":"6/67663/6184995-10.jpg","#11":"6/67663/6255281-11.jpg"},
    "jg-gen":{"#1":"6/67663/5996324-01.jpg"},
    "jg-23":{"#1":"11/110017/9067804-wwww.jpg","#2":"11/110017/9110872-wwww.jpg","#3":"11/110017/9143476-wwww.jpg","#4":"11/110017/9165149-wwww.jpg"},
    "jg-ph":{"#1":"11161/111615891/9416208-cover.jpg","#2":"11/110017/9448498-wwww.jpg","#3":"11/110017/9490561-wwww.jpg","#4":"11/110017/9504377-wwww.jpg","#5":"11/110017/9541303-wwww.jpg","#6":"11161/111615891/9561834-cover.jpg","#7":"11/110017/9606487-wwww.jpg","#8":"11/110017/9621263-wwww.jpg","#9":"11/110017/9655388-wwww.jpg","#10":"11/110017/9686351-wwww.jpg","#11":"11/110017/9722039-wwww.jpg","#12":"11161/111615891/9751579-cover.jpg","#13":"11/110017/9799310-wwww.jpg","#14":"11161/111615891/9843058-cover.jpg","#15":"11161/111615891/9869530-cover.jpg"}
};
const JEANGREY_PORTADAS = {};
Object.keys(JEANGREY_PORTADAS_REL).forEach(v => { JEANGREY_PORTADAS[v] = {}; Object.keys(JEANGREY_PORTADAS_REL[v]).forEach(k => { JEANGREY_PORTADAS[v][k] = _CLJG + JEANGREY_PORTADAS_REL[v][k]; }); });
const JEANGREY_EM1 = "marvel-edad-moderna-1", JEANGREY_EM2 = "marvel-edad-moderna-2", JEANGREY_EA = "marvel-actualidad";
const JEANGREY_SERIES = [
    {"vol":"jg-us","nombre":"Phoenix: The Untold Story","anios":"1984","era":JEANGREY_EM1,"rangos":[],"extras":["#1"],"unico":true,"alias":["Phoenix - The Untold Story"],"estricto":true,"verificado":true},
    {"vol":"jg-xo","nombre":"X-Men Origins: Jean Grey","anios":"2008","era":JEANGREY_EM2,"rangos":[],"extras":["#1"],"unico":true,"alias":["X-Men Origins - Jean Grey"],"estricto":true,"verificado":true},
    {"vol":"jg-17","nombre":"Jean Grey (2017)","anios":"2017-2018","era":JEANGREY_EA,"rangos":[[1,11]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"jg-gen","nombre":"Generations: Phoenix & Jean Grey","anios":"2017","era":JEANGREY_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["Generations: Jean Grey & Phoenix","Generations - Phoenix & Jean Grey"],"estricto":true,"verificado":true},
    {"vol":"jg-23","nombre":"Jean Grey (2023)","anios":"2023-2024","era":JEANGREY_EA,"rangos":[[1,4]],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"jg-ph","nombre":"Phoenix (2024)","anios":"2024-2025","era":JEANGREY_EA,"rangos":[[1,15]],"soloNombre":true,"estricto":true,"verificado":true}
];
JEANGREY_SERIES.forEach(s => { s.portadas = JEANGREY_PORTADAS[s.vol]; });
const JEANGREY_ENTRADAS = construirEntradasRun(JEANGREY_SERIES, "jean-grey-run-usa");
poblarBotonesVolumenRun("jean-grey-run-usa", JEANGREY_SERIES);
