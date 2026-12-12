// ============================================================
// THE PUNISHER (MARVEL) - RUN COMPLETO EN USA. Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Una tarjeta por número de las series USA protagonizadas por Frank Castle.
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, extras, alias, unico, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "pun-"; constantes: _PU*/_pu*.
// Los volúmenes llevan el año en el nombre ("Punisher Vol. 2 (1987)") porque "Punisher Vol. 1 #1/#2" ya son títulos de tomos de OVNI en script.js.
// Numeración de volúmenes = Wikipedia "List of Punisher titles" (dic. 2026): Vol. 1 = 1986, Vol. 2 = 1987, Vol. 3 = 1995, Vol. 4 = 1998, Vol. 5 = 2000,
//   Vol. 6 = 2001, Vol. 7 = 2004 (MAX), Vol. 8 = 2009, Vol. 9 = 2011, Vol. 10 = 2014, Vol. 11 = 2016, Vol. 12 = 2018, Vol. 13 = 2022, Vol. 14 = 2023. Los "Contiene" de
//   RECOPILA_MARVEL a veces usan otra numeración o el año ("Punisher Vol. 2000", "Punisher Vol. 5 (2000)"): cubierto con `alias` + decisión por año.
// REGLA DE CRONOLOGÍA: series ordenadas por mes/año de inicio de publicación (sin reordenar números dentro de una serie). Eras por año de tapa;
//   realidades alternativas (Kills the Marvel Universe, Noir, Marvel Universe vs. the Punisher, Space: Punisher, What If?, Mangaverse, Bullets and Bracelets): era propia.
// Omitido a propósito: Punisher 2099 (protagoniza Jake Gallows), Cosmic Ghost Rider (otra cartilla), reimpresiones (Punisher Magazine, Punisher vs. Daredevil 2000,
//   Spider-Man vs. Punisher 2000, Ashcan) y los que ya están en otra cartilla: Wolverine and the Punisher: Damaging Evidence y Wolverine/Punisher: Revelation (wolverine-data.js),
//   Doctor Strange/Punisher: Magic Bullets (doctor-strange-data.js), Deadpool vs. The Punisher (deadpool-data.js).
// Portadas: pendientes (placeholder) salvo las de PUNISHER_PORTADAS (Whakoom USA).
// ============================================================
const _PP = "marvel-edad-plata", _PB = "marvel-edad-bronce", _PM1 = "marvel-edad-moderna-1", _PM2 = "marvel-edad-moderna-2", _PA = "marvel-actualidad", _PR = "marvel-realidades-alternativas";
const _pu1 = (vol, nombre, anios, era, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, 1]], unico: true, alias: alias || [], verificado: verificado === true });
const _pun = (vol, nombre, anios, era, n, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, n]], alias: alias || [], verificado: verificado === true });
const _puAnn = n => Array.from({ length: n }, (_, i) => "Annual #" + (i + 1));
const PUNISHER_PORTADAS = {};
const PUNISHER_SERIES = [
    // Orígenes (Amazing Spider-Man #129 está en el run de Spider-Man)
    { vol: "pun-preview", nombre: "Marvel Preview", anios: "1975", era: _PB, numeros: [2], alias: ["Marvel Preview"], verificado: false },
    { vol: "pun-superaction", nombre: "Marvel Super-Action", anios: "1976", era: _PB, numeros: [1], alias: ["Marvel Super Action"], verificado: false },
    // Punisher Vol. 1 (ene.-may. 1986), miniserie "Circle of Blood"
    _pun("pun-v1", "Punisher Vol. 1 (1986)", "1986", _PM1, 5, ["The Punisher Vol. 1", "The Punisher", "Punisher"], true),
    // Punisher Vol. 2 (jul. 1987-jul. 1995) #1-104 + Annuals #1-7 (1988-94)
    { vol: "pun-v2", nombre: "Punisher Vol. 2 (1987)", anios: "1987-1995", era: _PM1, rangos: [[1, 104]], extras: _puAnn(7), alias: ["The Punisher Vol. 2", "The Punisher", "Punisher"], verificado: true },
    _pu1("pun-assassins", "Marvel Graphic Novel: The Punisher: Assassins' Guild", "1988", _PM1, ["The Punisher: Assassins' Guild", "Assassins' Guild"]),
    // The Punisher War Journal Vol. 1 (nov. 1988-jul. 1995) #1-80
    { vol: "pun-wj1", nombre: "Punisher: War Journal Vol. 1 (1988)", anios: "1988-1995", era: _PM1, rangos: [[1, 80]], alias: ["The Punisher War Journal", "Punisher War Journal", "The Punisher: War Journal", "Punisher War Journal Vol. 1"], verificado: true },
    _pu1("pun-bignothing", "Epic Graphic Novel: The Punisher: Return to Big Nothing", "1989", _PM1, ["Return to Big Nothing", "The Punisher: Return to Big Nothing"]),
    _pu1("pun-intruder", "Marvel Graphic Novel: The Punisher: Intruder", "1989", _PM1, ["The Punisher: Intruder", "Punisher: Intruder"]),
    _pu1("pun-movie", "The Punisher Movie Special", "1990", _PM1, ["Punisher Movie Special"]),
    { vol: "pun-armory", nombre: "The Punisher Armory", anios: "1990-1994", era: _PM1, rangos: [[1, 10]], alias: ["Punisher Armory"], verificado: false },
    _pu1("pun-noescape", "The Punisher: No Escape", "1990", _PM1, ["Punisher: No Escape"]),
    _pu1("pun-prize", "The Punisher: The Prize", "1990", _PM1, ["Punisher: The Prize"]),
    _pu1("pun-kingdom", "The Punisher: Kingdom Gone", "1990", _PM1, ["Punisher: Kingdom Gone"]),
    _pun("pun-pov", "Punisher: P.O.V.", "1991", _PM1, 4, ["The Punisher: P.O.V.", "Punisher P.O.V."]),
    _pu1("pun-bloodlines", "Punisher Bloodlines", "1991", _PM1, ["Punisher: Bloodlines"]),
    { vol: "pun-summer", nombre: "The Punisher Summer Special", anios: "1991-1994", era: _PM1, rangos: [[1, 4]], alias: ["Punisher Summer Special"], verificado: false },
    _pu1("pun-heartsdark", "Ghost Rider/Wolverine/Punisher: Hearts of Darkness", "1991", _PM1, ["Ghost Rider; Wolverine; Punisher: Hearts of Darkness", "Ghost Rider/Wolverine/Punisher: Hearts of Darkness"]),
    // Punisher: War Zone (mar. 1992-jul. 1995) #1-41 + Annuals #1-2
    { vol: "pun-wz1", nombre: "Punisher: War Zone Vol. 1 (1992)", anios: "1992-1995", era: _PM1, rangos: [[1, 41]], extras: _puAnn(2), alias: ["The Punisher War Zone", "Punisher War Zone", "Punisher: War Zone", "Punisher War Zone Vol. 1"], verificado: true },
    _pu1("pun-gforce", "Punisher: G-Force", "1992", _PM1, ["The Punisher: G-Force"]),
    _pu1("pun-bigeasy", "The Punisher: Die Hard in the Big Easy", "1992", _PM1, ["Punisher: Die Hard in the Big Easy"]),
    _pun("pun-bloodglory", "Blood and Glory", "1992", _PM1, 3, ["Punisher/Captain America: Blood and Glory", "Captain America/Punisher: Blood and Glory"]),
    { vol: "pun-backschool", nombre: "Punisher Back to School Special", anios: "1992-1994", era: _PM1, rangos: [[1, 3]], alias: ["The Punisher Back to School Special"], verificado: false },
    _pu1("pun-moors", "Punisher: Blood on the Moors", "1992", _PM1, ["The Punisher: Blood on the Moors"]),
    _pu1("pun-doomsday", "Punisher/Black Widow: Spinning Doomsday's Web", "1992", _PM1, ["Punisher / Black Widow: Spinning Doomsday's Web", "Punisher/Black Widow 'Spinning Doomsday's Web'"]),
    _pun("pun-ghosts", "Punisher: The Ghosts of Innocents", "1993", _PM1, 2, ["The Punisher: The Ghosts of Innocents"]),
    { vol: "pun-holiday", nombre: "The Punisher Holiday Special", anios: "1993-1995", era: _PM1, rangos: [[1, 3]], alias: ["Punisher Holiday Special"], verificado: false },
    _pun("pun-microchip", "The Punisher: The Origin of Microchip", "1993", _PM1, 2, ["Punisher: The Origin of Micro Chip", "Origin of Microchip"]),
    _pu1("pun-designer", "Spider-Man, Punisher, Sabretooth: Designer Genes", "1993", _PM1, ["Spider-Man/Punisher/Sabretooth: Designer Genes"]),
    _pu1("pun-manfrank", "Punisher: A Man Named Frank", "1994", _PM1, ["The Punisher: A Man Named Frank"]),
    _pu1("pun-archie", "The Punisher Meets Archie", "1994", _PM1, ["Punisher Meets Archie"]),
    _pu1("pun-lakefire", "Batman/Punisher: Lake of Fire", "1994", _PM1, ["Batman / Punisher: Lake of Fire"]),
    _pu1("pun-deadlyknights", "Punisher/Batman: Deadly Knights", "1994", _PM1, ["Punisher / Batman: Deadly Knights"]),
    _pu1("pun-emptyquarter", "The Punisher: Empty Quarter", "1994", _PM1, ["Punisher: Empty Quarter"]),
    _pu1("pun-darkdesign", "Ghost Rider/Wolverine/Punisher: The Dark Design", "1994", _PM1, ["Ghost Rider, Wolverine, Punisher: The Dark Design", "Ghost Rider/Wolverine/Punisher: The Dark Design"]),
    _pun("pun-yearone", "The Punisher: Year One", "1994-1995", _PM1, 4, ["Punisher: Year One"], true),
    _pu1("pun-doublealpha", "Double Edge: Alpha", "1995", _PM1, ["Double Edge Alpha"]),
    _pu1("pun-doubleomega", "Double Edge: Omega", "1995", _PM1, ["Double Edge Omega"]),
    // Punisher Vol. 3 (nov. 1995-abr. 1997) #1-18 (Marvel Edge #1-6)
    _pun("pun-v3", "Punisher Vol. 3 (1995)", "1995-1997", _PM1, 18, ["The Punisher Vol. 3", "The Punisher", "Punisher"], true),
    _pu1("pun-ktmu", "Punisher Kills the Marvel Universe", "1995", _PR, ["The Punisher Kills the Marvel Universe"], true),
    _pun("pun-familyplot", "Spider-Man/Punisher: Family Plot", "1996", _PM1, 2, ["Spider-Man / Punisher: Family Plot"]),
    _pu1("pun-bullets", "Bullets and Bracelets", "1996", _PR, ["Punisher/Wonder Woman: Bullets and Bracelets"]),
    // Punisher Vol. 4 (nov. 1998-feb. 1999) #1-4, Marvel Knights (Purgatory)
    _pun("pun-v4", "Punisher Vol. 4 (1998)", "1998-1999", _PM1, 4, ["The Punisher Vol. 4", "The Punisher", "Punisher"]),
    // Punisher Vol. 5 (abr. 2000-mar. 2001) #1-12 "Welcome Back, Frank" (Ennis)
    _pun("pun-v5", "Punisher Vol. 5 (2000)", "2000-2001", _PM2, 12, ["The Punisher Vol. 5", "Punisher Vol. 2000", "The Punisher", "Punisher"], true),
    _pu1("pun-painkiller", "The Punisher/Painkiller Jane", "2001", _PM2, ["Punisher/Painkiller Jane", "The Punisher / Painkiller Jane"]),
    // Punisher Vol. 6 (ago. 2001-feb. 2004) #1-37 (Ennis)
    _pun("pun-v6", "Punisher Vol. 6 (2001)", "2001-2004", _PM2, 37, ["The Punisher Vol. 6", "Punisher Vol. 2001", "The Punisher", "Punisher"], true),
    _pu1("pun-mangaverse", "Marvel Mangaverse: Punisher", "2002", _PR, ["Mangaverse: Punisher", "Marvel Mangaverse Punisher"]),
    _pun("pun-born", "Punisher: Born", "2003", _PM2, 4, ["Born", "Punisher Born"], true),
    // Punisher Vol. 7 MAX (mar. 2004-oct. 2009) #1-75 (desde #66 "Punisher: Frank Castle MAX") + Annual #1
    { vol: "pun-v7", nombre: "Punisher Vol. 7 (2004)", anios: "2004-2009", era: _PM2, rangos: [[1, 75]], extras: ["Annual #1"], alias: ["The Punisher Vol. 7", "Punisher MAX", "Punisher Vol. 2004", "Punisher Max", "The Punisher MAX", "The Punisher", "Punisher", "Punisher: Frank Castle MAX"], verificado: true },
    _pun("pun-movieadapt", "Punisher: The Official Movie Adaptation", "2004", _PM2, 3, ["The Punisher: The Official Movie Adaptation"]),
    _pu1("pun-end", "Punisher: The End", "2004", _PM2, ["The Punisher: The End"], true),
    _pu1("pun-redxmas", "Punisher: Red X-Mas", "2005", _PM2, ["The Punisher: Red X-Mas"]),
    _pu1("pun-cell", "Punisher: The Cell", "2005", _PM2, ["The Punisher: The Cell"]),
    _pun("pun-ddvspun", "Daredevil vs. Punisher", "2005-2006", _PM2, 6, ["Daredevil vs Punisher", "Daredevil Vs. Punisher", "Daredevil vs. Punisher 'Means And Ends'"], true),
    _pun("pun-bullseye", "Punisher vs. Bullseye", "2006", _PM2, 5, ["Punisher vs Bullseye", "Punisher Vs. Bullseye"]),
    _pu1("pun-silentnight", "Punisher: Silent Night", "2006", _PM2, ["The Punisher: Silent Night"]),
    _pu1("pun-tyger", "Punisher: The Tyger", "2006", _PM2, ["The Punisher: The Tyger"]),
    _pu1("pun-valentine", "Punisher: Bloody Valentine", "2006", _PM2, ["The Punisher: Bloody Valentine"]),
    // Punisher: War Journal Vol. 2 (ene. 2007-ene. 2009) #1-26 + Annual #1 (Fraction); Contiene la cita como 2006
    { vol: "pun-wj2", nombre: "Punisher: War Journal Vol. 2 (2007)", anios: "2007-2009", era: _PM2, rangos: [[1, 26]], extras: ["Annual #1"], alias: ["Punisher War Journal Vol. 2", "Punisher War Journal", "The Punisher War Journal Vol. 2", "Punisher: War Journal"], verificado: true },
    _pu1("pun-xmas2006", "Punisher: X-Mas Special 2006", "2007", _PM2, ["Punisher X-Mas Special"]),
    _pun("pun-barracuda", "The Punisher Presents: Barracuda MAX", "2007", _PM2, 5, ["Punisher Presents: Barracuda MAX", "Barracuda MAX"]),
    _pu1("pun-witchblade", "Witchblade/The Punisher", "2007", _PM2, ["Witchblade / The Punisher", "Witchblade/Punisher"]),
    _pu1("pun-force", "The Punisher: Force of Nature", "2008", _PM2, ["Punisher: Force of Nature", "Punisher MAX: Force of Nature"]),
    _pu1("pun-littleblack", "Punisher MAX Special: Little Black Book", "2008", _PM2, ["Punisher Max Special: Little Black Book"]),
    // Punisher Vol. 8 (mar. 2009-nov. 2010) #1-21 (desde #17 "Franken-Castle") + Annual #1
    { vol: "pun-v8", nombre: "Punisher Vol. 8 (2009)", anios: "2009-2010", era: _PM2, rangos: [[1, 21]], extras: ["Annual #1"], alias: ["The Punisher Vol. 8", "Punisher Vol. 2009", "Franken-Castle", "The Punisher", "Punisher"], verificado: false },
    _pun("pun-wz2", "Punisher: War Zone Vol. 2 (2009)", "2009", _PM2, 6, ["Punisher War Zone Vol. 2", "Punisher War Zone", "Punisher: War Zone", "The Punisher War Zone"]),
    _pu1("pun-maxxmas", "Punisher MAX X-Mas Special", "2009", _PM2, ["Punisher Max X-Mas Special"]),
    _pu1("pun-eminem", "Eminem/The Punisher", "2009", _PM2, ["Eminem / The Punisher"]),
    _pu1("pun-nakedkill", "Punisher MAX: Naked Kill", "2009", _PM2, ["Punisher Max: Naked Kill"]),
    _pun("pun-noir", "Punisher Noir", "2009", _PR, 4, ["The Punisher Noir"]),
    _pu1("pun-darkreign", "Dark Reign: The List - The Punisher", "2009", _PM2, ["Dark Reign: The List – The Punisher", "Dark Reign: The List - Punisher"]),
    // PunisherMAX (ene. 2010-feb. 2012) #1-22 (Aaron)
    { vol: "pun-max", nombre: "PunisherMAX", anios: "2010-2012", era: _PM2, rangos: [[1, 22]], alias: ["Punisher MAX Vol. 2", "Punisher Max", "Punisher MAX"], verificado: false },
    _pu1("pun-getcastle", "Punisher MAX: Get Castle", "2010", _PM2, ["Punisher Max: Get Castle"]),
    _pu1("pun-butterfly", "Punisher MAX: Butterfly", "2010", _PA, ["Punisher Max: Butterfly"]),
    _pu1("pun-frankencastle", "Punisher: Franken-Castle - The Birth of the Monster", "2010", _PA, ["Franken-Castle: The Birth of the Monster"]),
    _pun("pun-mu-vs", "Marvel Universe vs. the Punisher", "2010", _PR, 4, ["Marvel Universe vs The Punisher", "Marvel Universe Vs. The Punisher"], true),
    _pu1("pun-happyending", "Punisher MAX: Happy Ending", "2010", _PA, ["Punisher Max: Happy Ending"]),
    _pu1("pun-hotrods", "Punisher MAX: Hot Rods of Death", "2010", _PA, ["Punisher Max: Hot Rods of Death"]),
    _pu1("pun-tinyugly", "Punisher MAX: Tiny Ugly World", "2010", _PA, ["Punisher Max: Tiny Ugly World"]),
    _pun("pun-intheblood", "Punisher: In the Blood", "2011", _PA, 5, ["The Punisher: In the Blood"]),
    // Punisher Vol. 9 (ago. 2011-sep. 2012) #1-16 (Rucka)
    _pun("pun-v9", "Punisher Vol. 9 (2011)", "2011-2012", _PA, 16, ["The Punisher Vol. 9", "Punisher Vol. 2011", "The Punisher", "Punisher"], true),
    _pun("pun-untold", "Untold Tales of Punisher MAX", "2012", _PA, 5, ["Untold Tales of Punisher Max"]),
    _pun("pun-space", "Space: Punisher", "2012", _PR, 4, ["Space Punisher"]),
    _pun("pun-wz3", "Punisher: War Zone Vol. 3 (2012)", "2012-2013", _PA, 5, ["Punisher War Zone Vol. 3", "Punisher War Zone", "Punisher: War Zone", "The Punisher War Zone"]),
    _pun("pun-nightmare", "Punisher: Nightmare", "2013", _PA, 5, ["The Punisher: Nightmare"]),
    _pun("pun-trial", "The Punisher: The Trial of the Punisher", "2013", _PA, 2, ["The Trial of the Punisher", "Punisher: The Trial of the Punisher"]),
    // Punisher Vol. 10 (feb. 2014-jun. 2015) #1-20 (Edmondson)
    _pun("pun-v10", "Punisher Vol. 10 (2014)", "2014-2015", _PA, 20, ["The Punisher Vol. 10", "Punisher Vol. 2014", "The Punisher", "Punisher"], true),
    // Punisher Vol. 11 (may. 2016-jul. 2018) #1-17 + legacy #218-228 + Annual #1 (Rosenberg)
    { vol: "pun-v11", nombre: "Punisher Vol. 11 (2016)", anios: "2016-2018", era: _PA, rangos: [[1, 17], [218, 228]], extras: ["Annual #1"], alias: ["The Punisher Vol. 11", "Punisher Vol. 2016", "The Punisher", "Punisher"], verificado: false },
    _pun("pun-seventhcircle", "Daredevil/Punisher: Seventh Circle", "2016", _PA, 4, ["Daredevil / Punisher: Seventh Circle", "Daredevil/The Punisher: Seventh Circle"]),
    _pun("pun-platoon", "Punisher MAX: The Platoon", "2017-2018", _PA, 6, ["Punisher Max: The Platoon", "The Platoon"]),
    // Punisher Vol. 12 (ago. 2018-oct. 2019) #1-16 + Annual #1 (legacy #229-244)
    { vol: "pun-v12", nombre: "Punisher Vol. 12 (2018)", anios: "2018-2019", era: _PA, rangos: [[1, 16]], extras: ["Annual #1"], alias: ["The Punisher Vol. 12", "Punisher Vol. 2018", "The Punisher", "Punisher"], verificado: false },
    _pu1("pun-whatif", "What If? Punisher", "2018", _PR, ["What If? The Punisher", "What If...? Punisher"]),
    _pun("pun-wotr", "War of the Realms: Punisher", "2019", _PA, 3, ["War of the Realms: The Punisher"]),
    _pun("pun-killkrew", "Punisher Kill Krew", "2019-2020", _PA, 5, ["Punisher: Kill Krew", "The Punisher Kill Krew"]),
    _pun("pun-soviet", "Punisher: Soviet", "2020", _PA, 6, ["The Punisher: Soviet", "Punisher Soviet"]),
    // Punisher Vol. 13 (mar. 2022-abr. 2023) #1-12 (Aaron; legacy #245-256)
    _pun("pun-v13", "Punisher Vol. 13 (2022)", "2022-2023", _PA, 12, ["The Punisher Vol. 13", "Punisher Vol. 2022", "The Punisher", "Punisher"]),
    _pu1("pun-blitz", "Punisher War Journal: Blitz", "2022", _PA, ["Punisher: War Journal: Blitz"]),
    // Punisher Vol. 14 (nov. 2023-abr. 2024) #1-4
    _pun("pun-v14", "Punisher Vol. 14 (2023)", "2023-2024", _PA, 4, ["The Punisher Vol. 14", "Punisher Vol. 2023", "The Punisher", "Punisher"]),
    // Punisher: Red Band (2025, Percy/Checchetto), 5 números según blog (sin confirmar)
    _pun("pun-redband", "Punisher: Red Band", "2025", _PA, 5, ["The Punisher: Red Band", "Punisher Red Band"]),
];
PUNISHER_SERIES.forEach(s => { s.portadas = PUNISHER_PORTADAS[s.vol]; });
const PUNISHER_ENTRADAS = construirEntradasRun(PUNISHER_SERIES, "punisher-run-usa");
poblarBotonesVolumenRun("punisher-run-usa", PUNISHER_SERIES);
