// ============================================================
// MACHINE MAN (MARVEL) - RUN COMPLETO EN USA (complemento). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver morbius-data.js / deathlok-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "mcm-"; constantes: MACHINEMAN_*.
// Ya cargado en otro archivo: nada (en el sitio solo existía la ficha de personaje "Machine Man" en script.js; sus apariciones en Marvel Two-in-One, Iron Man, Nextwave, etc. quedan en esos runs).
// Numeración de volúmenes = Comic Vine: Machine Man 1978 (4050-2956, #1-19), Machine Man 1984 (4050-3350, #1-4; el Contiene argentino la cita como "Machine Man Vol. 2"), Machine Man 2020 de 1994 (4050-5309, #1-2), X-51 1999 (4050-11868, #0-12), Machine Man/Bastion '98 (4050-26009), Cable/Machine Man '98 (4050-18365), 2020 Machine Man de 2020 (4050-125119, #1-2).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y hoja de contactos a ojo).
// Sin cargar: Machine Man by Kirby & Ditko: The Complete Collection, Iron Man Epic Collection: War Machine, Machine Man: Just a Girl in the World (Red 5, otra obra) y tomos (reimpresiones).
// ============================================================
const _CLMCM = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const MACHINEMAN_PORTADAS_REL = {
    "mcm-78":{"#1":"0/4/16532-2956-18419-1-machine-man.jpg","#2":"0/4/16607-2956-18502-1-machine-man.jpg","#3":"0/4/16681-2956-18584-1-machine-man.jpg","#4":"0/4/16753-2956-18663-1-machine-man.jpg","#5":"0/4/16825-2956-18743-1-machine-man.jpg","#6":"0/4/16899-2956-18823-1-machine-man.jpg","#7":"0/4/16970-2956-18901-1-machine-man.jpg","#8":"0/4/17032-2956-18969-1-machine-man.jpg","#9":"0/4/17098-2956-19045-1-machine-man.jpg","#10":"0/4/17629-2956-19710-1-machine-man.jpg","#11":"0/4/17757-2956-19848-1-machine-man.jpg","#12":"0/4/17884-2956-19988-1-machine-man.jpg","#13":"0/4/18029-2956-20169-1-machine-man.jpg","#14":"0/4/18155-2956-20313-1-machine-man.jpg","#15":"0/4/18284-2956-20458-1-machine-man.jpg","#16":"0/4/18412-2956-20594-1-machine-man.jpg","#17":"0/4/18536-2956-20733-1-machine-man.jpg","#18":"0/4/18658-2956-20864-1-machine-man.jpg","#19":"0/4/18820-2956-21039-1-machine-man.jpg"},
    "mcm-84":{"#1":"0/4/22223-3350-24795-1-machine-man.jpg","#2":"0/4/22312-3350-24894-1-machine-man.jpg","#3":"0/4/22408-3350-24999-1-machine-man.jpg","#4":"0/4/22558-3350-25167-1-machine-man.jpg"},
    "mcm-94":{"#1":"0/4/73413-5309-86121-1-machine-man-2020.jpg","#2":"0/4/73416-5309-86122-1-machine-man-2020.jpg"},
    "mcm-x51":{"#0":"0/1867/728355-26534_4_001.jpg","#1":"0/4/70836-11868-103834-1-x-51.jpg","#2":"0/4/70837-11868-103835-1-x-51.jpg","#3":"0/4/70838-11868-103836-1-x-51.jpg","#4":"0/4/70839-11868-103837-1-x-51.jpg","#5":"0/4/70840-11868-103838-1-x-51.jpg","#6":"0/4/70841-11868-103839-1-x-51.jpg","#7":"0/4/70842-11868-103840-1-x-51.jpg","#8":"0/4/70843-11868-103841-1-x-51.jpg","#9":"0/4/70844-11868-103842-1-x-51.jpg","#10":"0/4/70845-11868-103843-1-x-51.jpg","#11":"0/4/70846-11868-103844-1-x-51.jpg","#12":"0/4/70847-11868-103845-1-x-51.jpg"},
    "mcm-bas":{"#1":"11/117763/3079406-annual%20machine%20man%20%26%20bastion%20-%20page%201.jpg"},
    "mcm-cab":{"#1":"11/117127/3010636-cable%20machine%20man%20%27%20%2398%20-%20page%201.jpg"},
    "mcm-20":{"#1":"6/67663/7250555-01.jpg","#2":"6/67663/7284323-02.jpg"}
};
const MACHINEMAN_PORTADAS = {};
Object.keys(MACHINEMAN_PORTADAS_REL).forEach(v => { MACHINEMAN_PORTADAS[v] = {}; Object.keys(MACHINEMAN_PORTADAS_REL[v]).forEach(k => { MACHINEMAN_PORTADAS[v][k] = _CLMCM + MACHINEMAN_PORTADAS_REL[v][k]; }); });
const MACHINEMAN_EB = "marvel-edad-bronce", MACHINEMAN_EM1 = "marvel-edad-moderna-1", MACHINEMAN_EA = "marvel-actualidad";
const MACHINEMAN_SERIES = [
    {"vol":"mcm-78","nombre":"Machine Man (1978)","anios":"1978-1981","era":MACHINEMAN_EB,"rangos":[[1,19]],"alias":["Machine Man"],"estricto":true,"verificado":true},
    {"vol":"mcm-84","nombre":"Machine Man (1984)","anios":"1984-1985","era":MACHINEMAN_EB,"rangos":[[1,4]],"alias":["Machine Man Vol. 2"],"estricto":true,"verificado":true},
    {"vol":"mcm-94","nombre":"Machine Man 2020","anios":"1994","era":MACHINEMAN_EM1,"rangos":[[1,2]],"estricto":true,"verificado":true},
    {"vol":"mcm-bas","nombre":"Machine Man/Bastion '98","anios":"1998","era":MACHINEMAN_EM1,"rangos":[],"extras":["#1"],"unico":true,"alias":["Machine Man / Bastion '98"],"estricto":true,"verificado":true},
    {"vol":"mcm-cab","nombre":"Cable/Machine Man '98","anios":"1998","era":MACHINEMAN_EM1,"rangos":[],"extras":["#1"],"unico":true,"alias":["Cable / Machine Man '98"],"estricto":true,"verificado":true},
    {"vol":"mcm-x51","nombre":"X-51","anios":"1999-2000","era":MACHINEMAN_EM1,"rangos":[[0,12]],"estricto":true,"verificado":true},
    {"vol":"mcm-20","nombre":"2020 Machine Man","anios":"2020","era":MACHINEMAN_EA,"rangos":[[1,2]],"estricto":true,"verificado":true}
];
MACHINEMAN_SERIES.forEach(s => { s.portadas = MACHINEMAN_PORTADAS[s.vol]; });
const MACHINEMAN_ENTRADAS = construirEntradasRun(MACHINEMAN_SERIES, "machine-man-run-usa");
poblarBotonesVolumenRun("machine-man-run-usa", MACHINEMAN_SERIES);
