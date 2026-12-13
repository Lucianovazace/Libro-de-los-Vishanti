// ============================================================
// GUARDIANES DE LA GALAXIA (MARVEL) - RUN COMPLETO EN USA. Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Una tarjeta por número de las series USA protagonizadas por los Guardianes de la Galaxia
// (originales de 1969-77, equipo de 1990, equipo cósmico de 2008, Star-Lord, Rocket, Groot, Gamora, Drax) más los eventos de la línea cósmica que forman su historia
// (Annihilation, Annihilation: Conquest, War of Kings, Realm of Kings, The Thanos Imperative).
// Formato y sincronización: ver spiderman-data.js / punisher-data.js (series con vol, nombre, anios, era, rangos, numeros, extras, alias, unico, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "gdg-"; constantes: _GD*/_gd*.
// Numeración de volúmenes = Wikipedia "Guardians of the Galaxy (2008 team)" + CBH (dic. 2026), la misma que usan los "Contiene" de RECOPILA_MARVEL:
//   Vol. 1 = 1990, Vol. 2 = 2008, Vol. 3 = 2013, Vol. 4 = 2015, Vol. 5 = 2019 (Cates), Vol. 6 = 2020 (Ewing), Vol. 7 = 2023.
//   Algunos "Contiene" llaman "Vol. 4" a la serie de 2013 ("Guardians of the Galaxy (Vol. 4) #1-5 (2013)"): cubierto con alias y decisión por año.
// REGLA DE CRONOLOGÍA: series ordenadas por mes/año de inicio de publicación (sin reordenar números dentro de una serie). Eras por año de tapa
//   (Plata hasta 1969, Bronce 1970-85, Moderna I 1986-1999, Moderna II 2000-2009, Actualidad desde 2010).
// Omitido a propósito: Marvel Two-in-One #4-5 (ya en el run de Cuatro Fantásticos), Avengers #167-177 (run de Avengers), Thor Annual #6 (run de Thor), Nova (serie propia de Richard Rider), Annihilation: Heralds of Galactus/Saga,
//   Realm of Kings: Son of Hulk (otra cartilla), Guardians 3000 (2014, otro equipo), Marvel's Guardians of the Galaxy (videojuego) y tie-ins mutantes (All-New X-Men, Cyclops).
// Portadas: pendientes (placeholder) salvo las de GUARDIANES_PORTADAS (Whakoom USA).
// ============================================================
const _GDP = "marvel-edad-plata", _GDB = "marvel-edad-bronce", _GDM1 = "marvel-edad-moderna-1", _GDM2 = "marvel-edad-moderna-2", _GDA = "marvel-actualidad";
const _gd1 = (vol, nombre, anios, era, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, 1]], unico: true, alias: alias || [], verificado: verificado === true });
const _gdn = (vol, nombre, anios, era, n, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, n]], alias: alias || [], verificado: verificado === true });
const _gdAnn = n => Array.from({ length: n }, (_, i) => "Annual #" + (i + 1));
const GUARDIANES_PORTADAS = {};
const GUARDIANES_SERIES = [
    // Guardianes originales (Vance Astro, Martinex, Charlie-27, Yondu) 1969-1977
    { vol: "gdg-msh", nombre: "Marvel Super-Heroes", anios: "1969", era: _GDP, numeros: [18], alias: ["Marvel Super Heroes", "Marvel Super-Heroes Vol. 1"], verificado: false },
    { vol: "gdg-defenders", nombre: "The Defenders", anios: "1975", era: _GDB, rangos: [[26, 29]], alias: ["Defenders", "The Defenders Vol. 1"], verificado: false },
    { vol: "gdg-gsdefenders", nombre: "Giant-Size Defenders", anios: "1975", era: _GDB, numeros: [5], alias: ["Giant Size Defenders"], verificado: false },
    { vol: "gdg-preview", nombre: "Marvel Preview", anios: "1976", era: _GDB, numeros: [4], alias: ["Marvel Preview"], verificado: false }, // debut de Star-Lord
    { vol: "gdg-presents", nombre: "Marvel Presents", anios: "1976-1977", era: _GDB, rangos: [[3, 12]], alias: ["Marvel Presents Vol. 1"], verificado: false },
    _gd1("gdg-slspecial", "Star-Lord Special Edition", "1982", _GDB, ["Star-Lord Special Edition", "Starlord Special Edition"]),
    // Guardians of the Galaxy Vol. 1 (jun. 1990-ago. 1995) #1-62 + Annuals #1-4 (1991-94) + Galactic Guardians (1994)
    { vol: "gdg-v1", nombre: "Guardians of the Galaxy Vol. 1 (1990)", anios: "1990-1995", era: _GDM1, rangos: [[1, 62]], extras: _gdAnn(4), alias: ["Guardians of the Galaxy Vol. 1", "Guardians of the Galaxy Vol. 1990", "Guardians of the Galaxy"], verificado: true },
    _gdn("gdg-galactic", "Galactic Guardians", "1994", _GDM1, 4, ["Guardians of the Galaxy: Galactic Guardians"]),
    // Annihilation (2006-07)
    _gd1("gdg-ann-prologue", "Annihilation: Prologue", "2006", _GDM2, ["Annihilation Prologue"]),
    _gdn("gdg-ann-nova", "Annihilation: Nova", "2006", _GDM2, 4, ["Annihilation Nova"]),
    _gdn("gdg-ann-skrull", "Annihilation: Super-Skrull", "2006", _GDM2, 4, ["Annihilation: Super Skrull", "Annihilation Super-Skrull"]),
    _gdn("gdg-ann-surfer", "Annihilation: Silver Surfer", "2006", _GDM2, 4, ["Annihilation Silver Surfer"]),
    _gdn("gdg-ann-ronan", "Annihilation: Ronan", "2006", _GDM2, 4, ["Annihilation Ronan"]),
    { vol: "gdg-ann", nombre: "Annihilation", anios: "2006-2007", era: _GDM2, rangos: [[1, 6]], alias: ["Annihilation"], verificado: true },
    // Annihilation: Conquest (2007-08)
    _gd1("gdg-conq-prologue", "Annihilation: Conquest - Prologue", "2007", _GDM2, ["Annihilation: Conquest Prologue", "Annihilation Conquest Prologue"]),
    _gdn("gdg-conq-wraith", "Annihilation: Conquest - Wraith", "2007-2008", _GDM2, 4, ["Annihilation: Conquest – Wraith", "Annihilation: Conquest Wraith"]),
    _gdn("gdg-conq-quasar", "Annihilation: Conquest - Quasar", "2007-2008", _GDM2, 4, ["Annihilation: Conquest – Quasar", "Annihilation: Conquest Quasar"]),
    _gdn("gdg-conq-starlord", "Annihilation: Conquest - Starlord", "2007-2008", _GDM2, 4, ["Annihilation: Conquest - Star-Lord", "Annihilation: Conquest – Starlord", "Annihilation: Conquest Starlord", "Annihilation: Conquest - Star Lord"], true),
    _gdn("gdg-conq", "Annihilation: Conquest", "2007-2008", _GDM2, 6, ["Annihilation Conquest"], true),
    // Guardians of the Galaxy Vol. 2 (2008-jun. 2010) #1-25
    _gdn("gdg-v2", "Guardians of the Galaxy Vol. 2 (2008)", "2008-2010", _GDM2, 25, ["Guardians of the Galaxy Vol. 2", "Guardians of the Galaxy Vol. 2008", "Guardians of the Galaxy"], true),
    // War of Kings / Realm of Kings (2008-10)
    _gd1("gdg-road-wok", "Road to War of Kings", "2009", _GDM2, ["War of Kings Prologue", "War of Kings: Prologue"]),
    _gdn("gdg-wok-ascension", "War of Kings: Ascension", "2009", _GDM2, 4, ["War of Kings Ascension"]),
    _gdn("gdg-wok-darkhawk", "War of Kings: Darkhawk", "2009", _GDM2, 4, ["War of Kings Darkhawk"]),
    _gdn("gdg-wok", "War of Kings", "2009", _GDM2, 6, ["War of Kings"], true),
    _gdn("gdg-wok-warriors", "War of Kings: Warriors", "2009", _GDM2, 2, ["War of Kings Warriors"]),
    _gd1("gdg-wok-sakaar", "War of Kings: Savage World of Sakaar", "2009", _GDM2, ["War of Kings: The Savage World of Sakaar"]),
    _gd1("gdg-wok-rule", "War of Kings: Who Will Rule?", "2009", _GDM2, ["War of Kings: Who Will Rule", "War of Kings Who Will Rule?"]),
    _gd1("gdg-wok-spotlight", "Marvel Spotlight: War of Kings", "2009", _GDM2, ["Marvel Spotlight War of Kings"]),
    _gdn("gdg-rok-inhumans", "Realm of Kings: Inhumans", "2010", _GDA, 5, ["Realm of Kings Inhumans"]),
    _gdn("gdg-rok-imperial", "Realm of Kings: Imperial Guard", "2010", _GDA, 5, ["Realm of Kings Imperial Guard"]),
    // The Thanos Imperative (2010)
    _gd1("gdg-ti-ignition", "The Thanos Imperative: Ignition", "2010", _GDA, ["Thanos Imperative: Ignition", "The Thanos Imperative Ignition"], true),
    _gdn("gdg-ti", "The Thanos Imperative", "2010", _GDA, 6, ["Thanos Imperative"], true),
    _gd1("gdg-ti-devastation", "The Thanos Imperative: Devastation", "2011", _GDA, ["Thanos Imperative: Devastation", "The Thanos Imperative Devastation"]),
    // Guardians of the Galaxy Vol. 3 (abr. 2013-jul. 2015) #0.1, #1-27 (el #11 salió como "#11.NOW") + Annual #1 (2014)
    { vol: "gdg-v3", nombre: "Guardians of the Galaxy Vol. 3 (2013)", anios: "2013-2015", era: _GDA,
      numeros: ["0.1", ...Array.from({ length: 27 }, (_, i) => i + 1).map(n => n === 11 ? "11.NOW" : n)], extras: ["Annual #1"],
      alias: ["Guardians of the Galaxy Vol. 3", "Guardians of the Galaxy Vol. 2013", "Guardians of the Galaxy (Vol. 4)", "Guardians of the Galaxy Vol. 4 (2013)", "Guardians Of The Galaxy Vol. 3", "Guardians of the Galaxy"], verificado: true },
    _gd1("gdg-tomorrow", "Guardians of the Galaxy: Tomorrow's Avengers", "2013", _GDA, ["Guardians of the Galaxy: Tomorrows Avengers", "Tomorrow's Avengers"], true),
    _gdn("gdg-legendary", "Legendary Star-Lord", "2014-2015", _GDA, 12, ["Legendary Star-Lord"]),
    _gdn("gdg-rocket14", "Rocket Raccoon Vol. 2 (2014)", "2014-2015", _GDA, 11, ["Rocket Raccoon Vol. 2", "Rocket Raccoon"]),
    _gd1("gdg-fcbd", "Free Comic Book Day: Guardians of the Galaxy", "2014", _GDA, ["Free Comic Book Day 2014: Guardians of the Galaxy", "Free Comic Book Day: Guardians of the Galaxy"]),
    _gdn("gdg-groot", "Groot", "2015-2016", _GDA, 6, ["Groot"]),
    _gdn("gdg-drax", "Drax", "2015-2016", _GDA, 11, ["Drax"]),
    _gdn("gdg-teamup", "Guardians Team-Up", "2015-2016", _GDA, 10, ["Guardians Team Up", "Guardians Team-Up"]),
    _gdn("gdg-infinity", "Guardians of Infinity", "2015-2016", _GDA, 8, ["Guardians of Infinity"]),
    _gdn("gdg-knowhere", "Guardians of Knowhere", "2015", _GDA, 4, ["Guardians of Knowhere"], true),
    _gdn("gdg-kitty", "Star-Lord and Kitty Pryde", "2015", _GDA, 3, ["Star-Lord & Kitty Pryde"], true),
    // Guardians of the Galaxy Vol. 4 (dic. 2015-jun. 2017) #1-19 (Bendis)
    { vol: "gdg-v4", nombre: "Guardians of the Galaxy Vol. 4 (2015)", anios: "2015-2017", era: _GDA, rangos: [[1, 19]], alias: ["Guardians of the Galaxy Vol. 4", "Guardians of the Galaxy Vol. 2015", "Guardians of the Galaxy"], verificado: true },
    _gd1("gdg-best", "Guardians of the Galaxy: Best Story Ever", "2016", _GDA, ["GOTG: Best Story Ever", "Guardians of the Galaxy Best Story Ever"]),
    _gd1("gdg-wanted", "Guardians of the Galaxy: Galaxy's Most Wanted", "2016", _GDA, ["GOTG: Galaxy’s Most Wanted", "GOTG: Galaxy's Most Wanted", "Guardians of the Galaxy: Galaxy’s Most Wanted"]),
    _gdn("gdg-gamora", "Gamora", "2016", _GDA, 5, ["Gamora"]),
    _gdn("gdg-starlord16", "Star-Lord Vol. 2 (2016)", "2016-2017", _GDA, 8, ["Star-Lord Vol. 2", "Star-Lord"]),
    _gdn("gdg-rocket17", "Rocket Vol. 1 (2017)", "2017", _GDA, 6, ["Rocket"]),
    _gdn("gdg-mother", "Guardians of the Galaxy: Mother Entropy", "2017", _GDA, 5, ["Mother Entropy"]),
    _gdn("gdg-allnew", "All-New Guardians of the Galaxy", "2017", _GDA, 12, ["All-New Guardians of the Galaxy", "All New Guardians of the Galaxy"]),
    // Vol. 5 (mar. 2019-feb. 2020) #1-12 + Annual #1 (Cates)
    { vol: "gdg-v5", nombre: "Guardians of the Galaxy Vol. 5 (2019)", anios: "2019-2020", era: _GDA, rangos: [[1, 12]], extras: ["Annual #1"], alias: ["Guardians of the Galaxy Vol. 5", "Guardians of the Galaxy Vol. 2019", "Guardians of the Galaxy"], verificado: true },
    // Vol. 6 (mar. 2020-nov. 2021) #1-18 (Ewing) + Annual #1 (2021)
    { vol: "gdg-v6", nombre: "Guardians of the Galaxy Vol. 6 (2020)", anios: "2020-2021", era: _GDA, rangos: [[1, 18]], extras: ["Annual #1"], alias: ["Guardians of the Galaxy Vol. 6", "Guardians of the Galaxy Vol. 2020", "Guardians of the Galaxy"], verificado: false },
    _gdn("gdg-rocket22", "Rocket Vol. 2 (2022)", "2022", _GDA, 6, ["Rocket"]),
    // Vol. 7 (jun. 2023-mar. 2024) #1-10 + Annual #1 (Kelly/Lanzing)
    { vol: "gdg-v7", nombre: "Guardians of the Galaxy Vol. 7 (2023)", anios: "2023-2024", era: _GDA, rangos: [[1, 10]], extras: ["Annual #1"], alias: ["Guardians of the Galaxy Vol. 7", "Guardians of the Galaxy Vol. 2023", "Guardians of the Galaxy"], verificado: false },
];
GUARDIANES_SERIES.forEach(s => { s.portadas = GUARDIANES_PORTADAS[s.vol]; });
const GUARDIANES_ENTRADAS = construirEntradasRun(GUARDIANES_SERIES, "guardianes-run-usa");
poblarBotonesVolumenRun("guardianes-run-usa", GUARDIANES_SERIES);
