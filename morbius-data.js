// ============================================================
// MORBIUS (MARVEL) - RUN COMPLETO EN USA (complemento). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver deathlok-data.js / mystique-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "mv-"; constantes: MORBIUS_*.
// Ya cargado en otro archivo: nada (en el sitio solo existía la película Morbius 2022; sus apariciones en Marvel Team-Up, Adventure into Fear, Spider-Man, etc. quedan en esos runs).
// Numeración de volúmenes = Comic Vine: Morbius: The Living Vampire 1992 (4050-4798, #1-32), Morbius Revisited 1993 (4050-5031, #1-5), Legion of Monsters: Morbius 2007 (4050-18947, #1), Morbius: The Living Vampire 2013 (4050-55329, #1-9), Morbius 2020 (4050-122817, #1-5), Morbius: Bond of Blood 2021 (4050-133725, #1).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y hoja de contactos a ojo).
// Sin cargar: The Man Called Morbius (2013, reimpresión), Morbius: Old Wounds / Viejas Heridas, Marvel-Verse: Morbius, Marvel Select, Marvel Platinum, Epic Collection, Omnibus (tomos y reimpresiones).
// ============================================================
const _CLMV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const MORBIUS_PORTADAS_REL = {
    "mv-92":{"#1":"0/4/32421-4798-36155-1-morbius-the-living-.jpg","#2":"0/4/32527-4798-36280-1-morbius-the-living-.jpg","#3":"0/4/32635-4798-36403-1-morbius-the-living-.jpg","#4":"0/4/32733-4798-36517-1-morbius-the-living-.jpg","#5":"0/4/32933-4798-36760-1-morbius-the-living-.jpg","#6":"0/4/33025-4798-36864-1-morbius-the-living-.jpg","#7":"0/4/33120-4798-36975-1-morbius-the-living-.jpg","#8":"0/4/33225-4798-37093-1-morbius-the-living-.jpg","#9":"6/67663/6538825-9264284962-69879.jpg","#10":"0/4/33466-4798-37368-1-morbius-the-living-.jpg","#11":"0/4/33604-4798-37522-1-morbius-the-living-.jpg","#12":"0/4/33733-4798-37663-1-morbius-the-living-.jpg","#13":"0/4/33859-4798-37802-1-morbius-the-living-.jpg","#14":"0/8056/180572-4798-113887-1-morbius-the-living.gif","#15":"1/13340/274998-4798-121192-1-morbius-the-living.gif","#16":"0/4/34266-4798-38259-1-morbius-the-living-.jpg","#17":"0/4/34478-4798-38507-1-morbius-the-living-.jpg","#18":"0/4/34611-4798-38656-1-morbius-the-living-.jpg","#19":"1/13340/275001-4798-121193-1-morbius-the-living.gif","#20":"1/13340/275004-4798-121194-1-morbius-the-living.gif","#21":"0/4/34992-4798-39083-1-morbius-the-living-.jpg","#22":"0/4/35120-4798-39224-1-morbius-the-living-.jpg","#23":"0/4/35250-4798-39373-1-morbius-the-living-.jpg","#24":"0/4/35376-4798-39507-1-morbius-the-living-.jpg","#25":"1/13340/275008-4798-121195-1-morbius-the-living.gif","#26":"1/13340/275009-4798-121196-1-morbius-the-living.gif","#27":"0/4/50754-4798-66563-1-morbius-the-living-.jpg","#28":"0/4/50755-4798-66564-1-morbius-the-living-.jpg","#29":"0/4/50756-4798-66565-1-morbius-the-living-.jpg","#30":"0/4/50757-4798-66566-1-morbius-the-living-.jpg","#31":"0/4/50758-4798-66567-1-morbius-the-living-.jpg","#32":"0/4/50759-4798-66568-1-morbius-the-living-.jpg"},
    "mv-rv":{"#1":"11/117763/2582672-199308_morbius_revisited_v1__1___page_1.jpg","#2":"11/117763/2582729-199309_morbius_revisited_v1__2___page_1.jpg","#3":"11/117763/2582757-199310_morbius_revisited_v1__3___page_1.jpg","#4":"11/117763/2582770-199311_morbius_revisited_v1__4___page_1.jpg","#5":"11/117763/2582798-199312_morbius_revisited_v1__5___page_1.jpg"},
    "mv-13":{"#1":"6/67663/2781294-01.jpg","#2":"6/67663/2880025-02a.jpg","#3":"6/67663/2952167-03a.jpg","#4":"6/67663/3001173-04.jpg","#5":"6/67663/3072083-05.jpg","#6":"6/67663/3114642-06a.jpg","#7":"6/67663/3176706-07.jpg","#8":"6/67663/3252917-08.jpg","#9":"6/67663/3316873-09.jpg"},
    "mv-20":{"#1":"6/67663/7144089-01.jpg","#2":"6/67663/7175996-02.jpg","#3":"6/67663/7204823-03.jpg","#4":"6/67663/7242086-04.jpg","#5":"6/67663/7284339-05.jpg"},
    "mv-lm":{"#1":"0/574/161832-18947-112255-1-legion-of-monsters.jpg"},
    "mv-bb":{"#1":"6/67663/7808140-01.jpg"}
};
const MORBIUS_PORTADAS = {};
Object.keys(MORBIUS_PORTADAS_REL).forEach(v => { MORBIUS_PORTADAS[v] = {}; Object.keys(MORBIUS_PORTADAS_REL[v]).forEach(k => { MORBIUS_PORTADAS[v][k] = _CLMV + MORBIUS_PORTADAS_REL[v][k]; }); });
const MORBIUS_EB = "marvel-edad-bronce", MORBIUS_EM1 = "marvel-edad-moderna-1", MORBIUS_EM2 = "marvel-edad-moderna-2", MORBIUS_EA = "marvel-actualidad";
const MORBIUS_SERIES = [
    {"vol":"mv-92","nombre":"Morbius: The Living Vampire (1992)","anios":"1992-1995","era":MORBIUS_EM1,"rangos":[[1,32]],"estricto":true,"verificado":true},
    {"vol":"mv-rv","nombre":"Morbius Revisited","anios":"1993","era":MORBIUS_EM1,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"mv-lm","nombre":"Legion of Monsters: Morbius","anios":"2007","era":MORBIUS_EM2,"rangos":[[1,1]],"estricto":true,"verificado":true},
    {"vol":"mv-13","nombre":"Morbius: The Living Vampire (2013)","anios":"2013","era":MORBIUS_EA,"rangos":[[1,9]],"estricto":true,"verificado":true},
    {"vol":"mv-20","nombre":"Morbius (2020)","anios":"2020","era":MORBIUS_EA,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"mv-bb","nombre":"Morbius: Bond of Blood","anios":"2021","era":MORBIUS_EA,"rangos":[[1,1]],"estricto":true,"verificado":true}
];
MORBIUS_SERIES.forEach(s => { s.portadas = MORBIUS_PORTADAS[s.vol]; });
const MORBIUS_ENTRADAS = construirEntradasRun(MORBIUS_SERIES, "morbius-run-usa");
poblarBotonesVolumenRun("morbius-run-usa", MORBIUS_SERIES);
