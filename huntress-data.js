// ============================================================
// HUNTRESS (Helena Bertinelli / Helena Wayne) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "hu-"; constantes: HUNTRESS_*.
// Antes de cargar se chequeó contra listaMedia y todos los *-data.js. Ya estaban en otros runs y NO se repiten:
//   Birds of Prey (Huntress es integrante: birds-of-prey-data.js), Nightwing/Huntress (nightwing-data.js), Robin III: Cry of the Huntress (robin-data.js),
//   Batman Family Vol. 1 #1-20 (batman-data.js), Worlds' Finest 2012 #0-32 (eventos-dc-data.js; Helena Wayne junto a Power Girl), Wonder Woman Vol. 1 (relatos de Huntress, run de Wonder Woman).
// Cargado (numeración y portadas = Comic Vine, volúmenes 2836, 4196, 5246, 22889, 26017, 6599, 19989, 21645, 43047), orden de publicación:
//   DC Super Stars #17 (1977, debut de Helena Wayne); The Huntress Vol. 1 (1989-90) #1-19; Vol. 2 (1994) #1-4; Showcase '96 #3 (verificado:false: historia Birds of a Feather, sin confirmar el rol de Huntress);
//   Batman: Spoiler/Huntress - Blunt Trauma (1998); Batman/Huntress: Cry for Blood (2000) #1-6; Huntress: Darknight Daughter (2006); Huntress: Year One (2008) #1-6; Huntress Vol. 3 (2011-12) #1-6.
// Sin cargar: tomos (Huntress: Year One TPB, Cry for Blood TPB, Huntress: Dark Knight Daughter TPB, Birds of Prey Uncovered), Batman/Huntress: Cry for Blood Dollar Comics (2020) y la edición suelta de CV 34201 (reimpresiones),
//   DC Super-Stars #17 Facsimile (2020), ediciones alemanas de Egmont, Superman/Batman, apariciones invitadas (Detective Comics, Batman: No Man's Land, Gotham Knights, Earth 2).
// Portadas: Comic Vine (hotlink scale_medium; las 45 verificadas con Image.onload y revisadas a ojo en hoja de contactos). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Alias: no se usan; todas las series van soloNombre.
// ============================================================
const _CLHU = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const HUNTRESS_PORTADAS_REL = {
    "hu-dcss":{"#17":"0/4/16087-2836-17924-1-dc-super-stars.jpg"},
    "hu-v1":{"#19":"0/4/30000-4196-33351-1-huntress-the.jpg","#18":"0/4/29897-4196-33236-1-huntress-the.jpg","#17":"0/4/29791-4196-33115-1-huntress-the.jpg","#16":"1/14803/661533-huntress1989series16_1_.jpg","#15":"1/14803/661532-huntress1989series15_1_.jpg","#14":"0/4/55029-4196-76485-1-huntress-the.jpg","#13":"0/4/55028-4196-76484-1-huntress-the.jpg","#12":"0/4/55027-4196-76483-1-huntress-the.jpg","#11":"0/4/55026-4196-76482-1-huntress-the.jpg","#10":"0/4/55025-4196-76481-1-huntress-the.jpg","#9":"0/4/55024-4196-76480-1-huntress-the.jpg","#8":"0/4/55023-4196-76479-1-huntress-the.jpg","#7":"0/4/74507-4196-76478-1-huntress-the.jpg","#6":"0/4/74506-4196-76477-1-huntress-the.jpg","#5":"0/4/74505-4196-76476-1-huntress-the.jpg","#4":"0/978/98102-4196-106879-1-huntress-the.jpg","#3":"0/978/98098-4196-106877-1-huntress-the.jpg","#2":"0/978/98092-4196-106875-1-huntress-the.jpg","#1":"0/978/98090-4196-106874-1-huntress-the.jpg"},
    "hu-v2":{"#4":"0/4/35461-5246-39603-1-huntress.jpg","#3":"0/4/35334-5246-39464-1-huntress.jpg","#2":"0/4/35204-5246-39325-1-huntress.jpg","#1":"0/4/35072-5246-39175-1-huntress.jpg"},
    "hu-sh96":{"#3":"2/25579/528871-10455_4_003.jpg"},
    "hu-bt":{"#1":"2/23749/743424-34169_20060329133929_large.jpg"},
    "hu-cfb":{"#6":"0/4/41636-6599-47214-1-batman--huntress-c.jpg","#5":"0/4/41635-6599-47213-1-batman--huntress-c.jpg","#4":"0/4/41634-6599-47212-1-batman--huntress-c.jpg","#3":"0/4/41633-6599-47211-1-batman--huntress-c.jpg","#2":"0/4/41632-6599-47210-1-batman--huntress-c.jpg","#1":"0/4/41631-6599-47209-1-batman--huntress-c.jpg"},
    "hu-dkd":{"#1":"1/11307/251083-19989-119438-1-huntress-darknight.jpg"},
    "hu-yo":{"#6":"0/1093/480877-137729_20080803185435_large.jpg","#5":"0/1093/458232-135413_20080709191242_large.jpg","#4":"0/1093/430214-huntress4.jpg","#3":"0/1093/415821-133540_20080611185806_large.jpg","#2":"1/15530/408213-21645-131241-1-huntress-year-one.jpg","#1":"0/1093/395067-21645-130670-1-huntress-year-one.jpg"},
    "hu-v3":{"#6":"6/66303/2230970-hunt_cv6_ajskdhf6982456624bv.jpeg","#5":"6/66303/2191571-hunt_cv5_ds.jpeg","#4":"6/66303/2147062-hunt_cv4.jpeg","#3":"6/67663/2161635-03.jpg","#2":"6/67663/2161634-02.jpg","#1":"6/67663/2085924-01.jpg"}
};
const HUNTRESS_PORTADAS = {};
Object.keys(HUNTRESS_PORTADAS_REL).forEach(v => { HUNTRESS_PORTADAS[v] = {}; Object.keys(HUNTRESS_PORTADAS_REL[v]).forEach(k => { HUNTRESS_PORTADAS[v][k] = _CLHU + HUNTRESS_PORTADAS_REL[v][k]; }); });
const HUNTRESS_SERIES = [
    { vol: "hu-dcss", nombre: "DC Super Stars", anios: "1977", era: "pre-crisis", numeros: [17], soloNombre: true, verificado: true },
    { vol: "hu-v1", nombre: "The Huntress Vol. 1", anios: "1989-1990", era: "post-crisis", rangos: [[1, 19]], soloNombre: true, verificado: true },
    { vol: "hu-v2", nombre: "The Huntress Vol. 2", anios: "1994", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, verificado: true },
    { vol: "hu-sh96", nombre: "Showcase '96", anios: "1996", era: "post-crisis", numeros: [3], soloNombre: true, verificado: false },
    { vol: "hu-bt", nombre: "Batman: Spoiler/Huntress - Blunt Trauma", anios: "1998", era: "post-crisis", rangos: [[1, 1]], soloNombre: true, verificado: true },
    { vol: "hu-cfb", nombre: "Batman/Huntress: Cry for Blood", anios: "2000", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "hu-dkd", nombre: "Huntress: Darknight Daughter", anios: "2006", era: "post-crisis", rangos: [[1, 1]], soloNombre: true, verificado: true },
    { vol: "hu-yo", nombre: "Huntress: Year One", anios: "2008", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "hu-v3", nombre: "Huntress Vol. 3", anios: "2011-2012", era: "nuevos-52", rangos: [[1, 6]], soloNombre: true, verificado: true }
];
HUNTRESS_SERIES.forEach(s => { s.portadas = HUNTRESS_PORTADAS[s.vol]; });
const HUNTRESS_ENTRADAS = construirEntradasRun(HUNTRESS_SERIES, "huntress-run-usa");
poblarBotonesVolumenRun("huntress-run-usa", HUNTRESS_SERIES);
