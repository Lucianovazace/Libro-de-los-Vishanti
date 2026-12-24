// ============================================================
// DAIMON HELLSTROM / SON OF SATAN / HELLSTORM (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver namor-data.js / defenders-data.js / invaders-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "hl-"; constantes: HELLSTROM_*.
// Ya cargado en otro archivo (no se duplica): Marvel Spotlight #5-12 (ghost-rider-data.js; el debut de Son of Satan es #12) y #33 (otras-series-marvel-data.js); The Defenders (defenders-data.js y otros).
// "Marvel Spotlight" aquí es el complemento #13-24 (mismo nombre de serie, números distintos).
// Numeración de volúmenes = Comic Vine: Son of Satan (1975, #1-8), Hellstorm: Prince of Lies (1993, #1-21), Hellstorm: Son of Satan (2006, #1-5), Hellstrom: Marvel Tales (2021).
// Era: Bronce (1973-77), Moderna I (1993-94), Moderna II (2006-07), Actualidad (2021).
// Portadas: Comic Vine (hotlink scale_medium; las 47 verificadas con Image.onload, todas verticales). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: tomos (Essential/Epic Collection Son of Satan, Hellstorm by Warren Ellis Omnibus, Prince of Lies TPB, Evil Origins, Equinox TPB, Son of Satan Classic), Facsimile de Marvel Spotlight #12 (reimpresión), Spirits of Vengeance, Patsy Walker AKA Hellcat y apariciones sueltas (Ghost Rider, Marvel Team-Up, Defenders, Venom).
// ============================================================
const _HLV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const HELLSTROM_PORTADAS_REL = {
    "hl-ms":{"#13":"0/4/12476-2516-13997-1-marvel-spotlight.jpg","#14":"0/4/12599-2516-14133-1-marvel-spotlight.jpg","#15":"0/4/12720-2516-14273-1-marvel-spotlight.jpg","#16":"0/4/12864-2516-14430-1-marvel-spotlight.jpg","#17":"8/84205/4142962-ms17nm9m094.jpg","#18":"0/4/13091-2516-14673-1-marvel-spotlight.jpg","#19":"0/4/13249-2516-14846-1-marvel-spotlight.jpg","#20":"6/67663/3755016-20.jpg","#21":"1/15977/438507-21_1.jpg","#22":"0/4/13636-2516-15282-1-marvel-spotlight.jpg","#23":"0/4/13828-2516-15490-1-marvel-spotlight.jpg","#24":"0/4/14020-2516-15693-1-marvel-spotlight.jpg"},
    "hl-sos":{"#1":"0/4/14197-2781-15881-1-son-of-satan.jpg","#2":"8/84205/3539639-tn.jpg","#3":"0/4/14563-2781-16273-1-son-of-satan.jpg","#4":"0/4/14718-2781-16434-1-son-of-satan.jpg","#5":"0/4/14887-2781-16612-1-son-of-satan.jpg","#6":"5/58234/8495470-img901.jpg","#7":"0/4/15227-2781-16975-1-son-of-satan.jpg","#8":"0/4/15437-2781-17203-1-son-of-satan.jpg"},
    "hl-pol":{"#1":"6/67663/7614499-9787939571-89203.jpg","#2":"6/67663/7614500-1539623698-89204.jpg","#3":"6/67663/7614501-7868207261-89204.jpg","#4":"0/4/50735-9100-66544-1-hellstorm-prince-of.jpg","#5":"0/4/50736-9100-66545-1-hellstorm-prince-of.jpg","#6":"6/67663/7614502-9693678085-89206.jpg","#7":"6/67663/7614503-9881502169-89206.jpg","#8":"0/4/50739-9100-66548-1-hellstorm-prince-of.jpg","#9":"0/4/50740-9100-66549-1-hellstorm-prince-of.jpg","#10":"6/67663/7614504-3090053437-89208.jpg","#11":"0/4/50742-9100-66551-1-hellstorm-prince-of.jpg","#12":"3/31666/2584548-cover.jpg","#13":"6/67663/7614506-3531368102-89209.jpg","#14":"0/787/138160-9100-107770-3-hellstorm-prince-of.jpg","#15":"0/4/50745-9100-66554-1-hellstorm-prince-of.jpg","#16":"0/4/50746-9100-66555-1-hellstorm-prince-of.jpg","#17":"0/4/50747-9100-66556-1-hellstorm-prince-of.jpg","#18":"0/4/50748-9100-66557-1-hellstorm-prince-of.jpg","#19":"0/4/50749-9100-66558-1-hellstorm-prince-of.jpg","#20":"0/4/50750-9100-66559-1-hellstorm-prince-of.jpg","#21":"0/4/50751-9100-66560-1-hellstorm-prince-of.jpg"},
    "hl-hss":{"#1":"1/15977/586496-hellstorm1_large.jpg","#2":"1/15977/586498-hellstorm2_large.jpg","#3":"0/1202/88475-18122-106166-1-hellstorm--son-of-s.jpg","#4":"1/15977/586502-hellstorm4_large.jpg","#5":"1/15977/586503-hellstorm5_large.jpg"},
    "hl-mt":{"#1":"6/67663/7654303-01.jpg"}
};
const HELLSTROM_PORTADAS = {};
Object.keys(HELLSTROM_PORTADAS_REL).forEach(v => { HELLSTROM_PORTADAS[v] = {}; Object.keys(HELLSTROM_PORTADAS_REL[v]).forEach(k => { HELLSTROM_PORTADAS[v][k] = _HLV + HELLSTROM_PORTADAS_REL[v][k]; }); });
const HELLSTROM_EB = "marvel-edad-bronce", HELLSTROM_EM1 = "marvel-edad-moderna-1", HELLSTROM_EM2 = "marvel-edad-moderna-2", HELLSTROM_EA = "marvel-actualidad";
const HELLSTROM_SERIES = [
    {"vol":"hl-ms","nombre":"Marvel Spotlight","anios":"1973-1975","era":HELLSTROM_EB,"rangos":[[13,24]],"verificado":true},
    {"vol":"hl-sos","nombre":"Son of Satan","anios":"1975-1977","era":HELLSTROM_EB,"rangos":[[1,8]],"verificado":true},
    {"vol":"hl-pol","nombre":"Hellstorm: Prince of Lies","anios":"1993-1994","era":HELLSTROM_EM1,"rangos":[[1,21]],"alias":["Hellstorm"],"estricto":true,"verificado":true},
    {"vol":"hl-hss","nombre":"Hellstorm: Son of Satan","anios":"2006-2007","era":HELLSTROM_EM2,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"hl-mt","nombre":"Hellstrom: Marvel Tales","anios":"2021","era":HELLSTROM_EA,"rangos":[],"extras":["#1"],"unico":true,"verificado":true}
];
HELLSTROM_SERIES.forEach(s => { s.portadas = HELLSTROM_PORTADAS[s.vol]; });
const HELLSTROM_ENTRADAS = construirEntradasRun(HELLSTROM_SERIES, "hellstrom-run-usa");
poblarBotonesVolumenRun("hellstrom-run-usa", HELLSTROM_SERIES);
