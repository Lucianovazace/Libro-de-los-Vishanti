// ============================================================
// GHOST RIDER (MARVEL) - RUN COMPLETO EN USA. Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Una tarjeta por número de las series USA protagonizadas por Ghost Rider
// (Johnny Blaze, Danny Ketch, Robbie Reyes y otros Espíritus de Venganza).
// Formato y sincronización: ver spiderman-data.js / punisher-data.js (series con vol, nombre, anios, era, rangos, numeros, extras, alias, unico, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "gr-"; constantes: _GR*/_gr*.
// Numeración de volúmenes = Wikipedia "Ghost Rider (comic book)" (dic. 2026), la misma que usan los "Contiene" de RECOPILA_MARVEL:
//   Vol. 2 = 1973 (Johnny Blaze), Vol. 3 = 1990 (Danny Ketch), Vol. 4 = 2001, Vol. 5 = 2005 (Road to Damnation), Vol. 6 = 2006, Vol. 7 = 2011,
//   Vol. 8 = 2016 (Robbie Reyes, 5 núm.), Vol. 9 = 2019, Vol. 10 = 2022. (Vol. 1 = Ghost Rider western de 1967, Carter Slade: no es de este run.)
// REGLA DE CRONOLOGÍA: series ordenadas por mes/año de inicio de publicación (sin reordenar números dentro de una serie). Eras por año de tapa.
// Omitido a propósito: Marvel Team-Up #15 (run de Spider-Man), Marvel Two-in-One #8 (run de Cuatro Fantásticos), Ghost Rider/Wolverine/Punisher: Hearts of Darkness y The Dark Design
//   (punisher-data.js), Absolute Carnage: Ghost Rider (carnage-data.js), Ghost Rider 2099 (Kenshiro Cochrane), Cosmic Ghost Rider (Frank Castle), Midnight Sons (antologías/eventos).
// Portadas: pendientes (placeholder) salvo las de GHOST_RIDER_PORTADAS (Whakoom USA).
// ============================================================
const _GRB = "marvel-edad-bronce", _GRM1 = "marvel-edad-moderna-1", _GRM2 = "marvel-edad-moderna-2", _GRA = "marvel-actualidad";
const _gr1 = (vol, nombre, anios, era, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, 1]], unico: true, alias: alias || [], verificado: verificado === true });
const _grn = (vol, nombre, anios, era, n, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, n]], alias: alias || [], verificado: verificado === true });
const GHOST_RIDER_PORTADAS = {};
const GHOST_RIDER_SERIES = [
    // Johnny Blaze: debut en Marvel Spotlight #5 (ago. 1972) y serie propia
    { vol: "gr-spotlight", nombre: "Marvel Spotlight", anios: "1972-1973", era: _GRB, rangos: [[5, 12]], alias: ["Marvel Spotlight Vol. 1"], verificado: true },
    { vol: "gr-v2", nombre: "Ghost Rider Vol. 2 (1973)", anios: "1973-1983", era: _GRB, rangos: [[1, 81]], alias: ["Ghost Rider Vol. 2", "Ghost Rider Vol. 1973", "Ghost Rider"], verificado: true },
    // Danny Ketch (may. 1990-feb. 1998) #-1, #1-93 + Annual #1-2
    { vol: "gr-v3", nombre: "Ghost Rider Vol. 3 (1990)", anios: "1990-1998", era: _GRM1, rangos: [[1, 93]], extras: ["#-1", "Annual #1", "Annual #2"], alias: ["Ghost Rider Vol. 3", "Ghost Rider vol.3", "Ghost Rider Vol. 1990", "Ghost Rider"], verificado: true },
    _gr1("gr-fear", "Ghost Rider/Captain America: Fear", "1992", _GRM1, ["Captain America/Ghost Rider: Fear", "Ghost Rider/Captain America 'Fear'", "Ghost Rider/Captain America: Fear"]),
    _grn("gr-sov", "Ghost Rider/Blaze: Spirits of Vengeance", "1992-1994", _GRM1, 23, ["Spirits of Vengeance Vol. 1", "Ghost Rider/Blaze Spirits of Vengeance", "Spirits of Vengeance"]),
    _grn("gr-blaze-lob", "Blaze: Legacy of Blood", "1993", _GRM1, 4, ["Blaze Legacy of Blood"]),
    _grn("gr-blaze", "Blaze", "1994-1995", _GRM1, 12, ["Blaze Vol. 1", "Blaze (1994)"]),
    _gr1("gr-crossroads", "Ghost Rider: Crossroads", "1995", _GRM1, ["Ghost Rider Crossroads"]),
    // Vol. 4 (jul. 2001-ene. 2002) Devin Grayson, Blaze
    _grn("gr-v4", "Ghost Rider Vol. 4 (2001)", "2001-2002", _GRM2, 6, ["Ghost Rider Vol. 4", "Ghost Rider vol.4", "Ghost Rider Vol. 2001", "Ghost Rider"], true),
    // Vol. 5: Road to Damnation (Ennis, nov. 2005-abr. 2006)
    _grn("gr-v5", "Ghost Rider Vol. 5 (2005)", "2005-2006", _GRM2, 6, ["Ghost Rider Vol. 5", "Ghost Rider vol.5", "Ghost Rider: Road to Damnation", "Ghost Rider Road to Damnation", "Ghost Rider Vol. 2005", "Ghost Rider"], true),
    // Vol. 6 (sep. 2006-jul. 2009) #1-35 + Annual #1-2 (Way, Aaron)
    { vol: "gr-v6", nombre: "Ghost Rider Vol. 6 (2006)", anios: "2006-2009", era: _GRM2, rangos: [[1, 35]], extras: ["Annual #1", "Annual #2"], alias: ["Ghost Rider Vol. 6", "Ghost Rider vol.6", "Ghost Rider Vol. 2006", "Ghost Rider"], verificado: true },
    _gr1("gr-finale", "Ghost Rider Finale", "2007", _GRM2, ["Ghost Rider: Finale", "Ghost Rider Vol. 3 #94"]),
    _grn("gr-trail", "Ghost Rider: Trail of Tears", "2007", _GRM2, 6, ["Ghost Rider Trail of Tears"]),
    _grn("gr-laststand", "Ghost Rider: Last Stand", "2008", _GRM2, 4, ["Ghost Rider Last Stand"]),
    _grn("gr-danny", "Ghost Rider: Danny Ketch", "2008-2009", _GRM2, 5, ["Ghost Rider Danny Ketch"]),
    _grn("gr-heaven", "Ghost Riders: Heaven's on Fire", "2009-2010", _GRM2, 6, ["Ghost Riders Heaven's on Fire", "Ghost Rider: Heaven's on Fire"]),
    // Vol. 7 (ago. 2011-may. 2012) #0.1, #1-9 (Rob Williams)
    { vol: "gr-v7", nombre: "Ghost Rider Vol. 7 (2011)", anios: "2011-2012", era: _GRA, rangos: [[1, 9]], extras: ["#0.1"], alias: ["Ghost Rider Vol. 7", "Ghost Rider vol.7", "Ghost Rider Vol. 2011", "Ghost Rider"], verificado: false },
    // Robbie Reyes
    _grn("gr-allnew", "All-New Ghost Rider", "2014-2015", _GRA, 12, ["All New Ghost Rider"], true),
    _grn("gr-racers", "Ghost Racers", "2015-2016", _GRA, 4, ["Secret Wars: Ghost Racers"]),
    _grn("gr-v8", "Ghost Rider Vol. 8 (2016)", "2016-2017", _GRA, 5, ["Ghost Rider Vol. 8", "Ghost Rider Vol. 2016", "Ghost Rider (2016)", "Ghost Rider"], true),
    _grn("gr-sov2017", "Spirits of Vengeance (2017)", "2017-2018", _GRA, 5, ["Spirits of Vengeance Vol. 1", "Spirits of Vengeance"]),
    // Vol. 9 (dic. 2019-sep. 2020) Ed Brisson (7 núm. según Wikipedia; sin confirmar)
    _grn("gr-v9", "Ghost Rider Vol. 9 (2019)", "2019-2020", _GRA, 7, ["Ghost Rider Vol. 9", "Ghost Rider Vol. 2019", "Ghost Rider"]),
    _gr1("gr-mother", "Spirits of Ghost Rider: Mother of Demons", "2020", _GRA, ["Spirits of Vengeance: Mother of Demons"]),
    _gr1("gr-return", "Ghost Rider: Return of Vengeance", "2021", _GRA),
    _gr1("gr-kib", "King in Black: Ghost Rider", "2021", _GRA),
    _gr1("gr-spiritrider", "Spirits of Vengeance: Spirit Rider", "2021", _GRA),
    // Vol. 10 (feb. 2022-dic. 2023) #1-21 + Annual #1 (Percy)
    { vol: "gr-v10", nombre: "Ghost Rider Vol. 10 (2022)", anios: "2022-2023", era: _GRA, rangos: [[1, 21]], extras: ["Annual #1"], alias: ["Ghost Rider Vol. 10", "Ghost Rider Vol. 2022", "Ghost Rider"], verificado: true },
    _gr1("gr-forever", "Ghost Rider: Vengeance Forever", "2022", _GRA),
    { vol: "gr-weapons", nombre: "Ghost Rider/Wolverine: Weapons of Vengeance", anios: "2023", era: _GRA, numeros: [], extras: ["Alpha #1", "Omega #1"], alias: ["Ghost Rider/Wolverine Weapons of Vengeance"], verificado: false },
    _grn("gr-dk2023", "Danny Ketch: Ghost Rider", "2023", _GRA, 4, ["Danny Ketch Ghost Rider"]),
    _grn("gr-final", "Ghost Rider: Final Vengeance", "2024", _GRA, 6, ["Ghost Rider Final Vengeance"]),
    _grn("gr-sov2024", "Spirits of Vengeance Vol. 2 (2024)", "2024-2025", _GRA, 6, ["Spirits of Vengeance Vol. 2", "Spirits of Vengeance"]),
    _gr1("gr-galactus", "Ghost Rider vs. Galactus", "2025", _GRA, ["Ghost Rider vs Galactus"]),
    _grn("gr-violence", "Spirits of Violence", "2025-2026", _GRA, 5),
];
GHOST_RIDER_SERIES.forEach(s => { s.portadas = GHOST_RIDER_PORTADAS[s.vol]; });
const GHOST_RIDER_ENTRADAS = construirEntradasRun(GHOST_RIDER_SERIES, "ghost-rider-run-usa");
poblarBotonesVolumenRun("ghost-rider-run-usa", GHOST_RIDER_SERIES);
