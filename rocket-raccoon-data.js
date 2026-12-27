// ============================================================
// ROCKET RACCOON (MARVEL) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver moon-girl-data.js / colossus-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "rr-"; constantes: ROCKETRACCOON_*.
// Numeración de volúmenes = Comic Vine: Rocket Raccoon 1985 (4050-3503, #1-4), Rocket Raccoon Special Edition 2014 (75414, #1), A Chasing Tale 2015 (80038, #1), Storytailer 2015 (83460, #1),
//   Rocket Raccoon & Groot 2016 (86989, #1-10), Doctor Doom & Rocket Raccoon 2025 (162062, #1), Rocket Raccoon: Rocket Rewind 2026 (175263, #1).
// Complemento: Rocket Raccoon Vol. 2 (2014) #1-11, Groot, Rocket Vol. 1 (2017) y Vol. 2 (2022) ya están en guardianes-data.js (no se duplican).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload).
// Sin cargar: TPB (Rocket Raccoon: Grounded, Storytailer/Chasing Tale de Panini), Rocket Raccoon: Marvel Tales (2023, reimpresión), ediciones Marvel UK/Panini, Marvel Preview #7 (primera aparición, 1976) y apariciones en Guardianes (otro run).
// ============================================================
const _CLRR = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const ROCKETRACCOON_PORTADAS_REL = {
    "rr-85":{"#1":"6/67663/2193392-01.jpg","#2":"6/67663/2193398-02.jpg","#3":"6/67663/2193397-03.jpg","#4":"6/67663/2193399-04.jpg"},
    "rr-se14":{"#1":"9/98202/3937726-rocket%20raccoon%20%282014%29%20special%20edition.jpg"},
    "rr-ct":{"#1":"6/67663/4390392-01.jpg"},
    "rr-st":{"#1":"6/67663/4711806-02.jpg"},
    "rr-g16":{"#1":"6/67663/4978953-01.jpg","#2":"6/67663/5031512-02.jpg","#3":"6/67663/5088322-03.jpg","#4":"6/67663/5148015-04.jpg","#5":"6/67663/5187709-05.jpg","#6":"6/67663/5281068-06.jpg","#7":"6/67663/5317113-07.jpg","#8":"6/67663/5408890-08.jpg","#9":"6/67663/5432816-09.jpg","#10":"6/67663/5456979-10.jpg"},
    "rr-dd":{"#1":"11/110017/9606481-wwww.jpg"},
    "rr-rw":{"#1":"11161/111615891/10140038-cover.jpg"}
};
const ROCKETRACCOON_PORTADAS = {};
Object.keys(ROCKETRACCOON_PORTADAS_REL).forEach(v => { ROCKETRACCOON_PORTADAS[v] = {}; Object.keys(ROCKETRACCOON_PORTADAS_REL[v]).forEach(k => { ROCKETRACCOON_PORTADAS[v][k] = _CLRR + ROCKETRACCOON_PORTADAS_REL[v][k]; }); });
const ROCKETRACCOON_EB = "marvel-edad-bronce", ROCKETRACCOON_EA = "marvel-actualidad";
const ROCKETRACCOON_SERIES = [
    {"vol":"rr-85","nombre":"Rocket Raccoon (1985)","anios":"1985","era":ROCKETRACCOON_EB,"rangos":[[1,4]],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"rr-se14","nombre":"Rocket Raccoon Special Edition (2014)","anios":"2014","era":ROCKETRACCOON_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"rr-ct","nombre":"Rocket Raccoon: A Chasing Tale","anios":"2015","era":ROCKETRACCOON_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"rr-st","nombre":"Rocket Raccoon: Storytailer","anios":"2015","era":ROCKETRACCOON_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"rr-g16","nombre":"Rocket Raccoon & Groot","anios":"2016","era":ROCKETRACCOON_EA,"rangos":[[1,10]],"alias":["Rocket Raccoon and Groot"],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"rr-dd","nombre":"Doctor Doom & Rocket Raccoon","anios":"2025","era":ROCKETRACCOON_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["Doctor Doom and Rocket Raccoon"],"estricto":true,"soloNombre":true,"verificado":false},
    {"vol":"rr-rw","nombre":"Rocket Raccoon: Rocket Rewind","anios":"2026","era":ROCKETRACCOON_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"soloNombre":true,"verificado":false}
];
ROCKETRACCOON_SERIES.forEach(s => { s.portadas = ROCKETRACCOON_PORTADAS[s.vol]; });
const ROCKETRACCOON_ENTRADAS = construirEntradasRun(ROCKETRACCOON_SERIES, "rocket-raccoon-run-usa");
poblarBotonesVolumenRun("rocket-raccoon-run-usa", ROCKETRACCOON_SERIES);
