// ============================================================
// DEADPOOL (MARVEL) - RUN COMPLETO EN USA. Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Una tarjeta por número de las series USA protagonizadas por Deadpool.
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, extras, alias, unico, estricto, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "dpl-".
// Numeración: Marvel Database / "Contiene" de RECOPILA_MARVEL, comicbookherald, denofgeek, mycomicscollection, ComicVine (dic. 2026).
// Wikipedia y Marvel Database no se pudieron abrir en esta tarea (permiso de lectura no concedido): lo no cotejado va con verificado:false.
// Portadas: pendientes (placeholder); Whakoom casi no tiene ediciones USA de Deadpool encontrables por su buscador.
// (Vol. 2 se llama "Deadpool Vol. 2 (1997)" porque "Deadpool Vol. 2 #1-18" ya existe como título de tomos argentinos en script.js.)
// NUMERACIÓN DE VOLÚMENES (la del pedido): Vol. 1 = 1994 (Sins of the Past), Vol. 2 = 1997, Vol. 3 = 2008, Vol. 4 = 2012, Vol. 5 = 2015,
//   Vol. 6 = 2018 (Skottie Young), Vol. 7 = 2019 (Kelly Thompson), Vol. 8 = 2022 (Alyssa Wong), Vol. 9 = 2024. Los tomos argentinos (RECOPILA_MARVEL)
//   usan la de Marvel Database (+1 hasta el Vol. 9: 1994 = "Vol. 2", 1997 = "Vol. 3", 2008 = "Vol. 4", 2012 = "Vol. 5", 2015 = "Vol. 6", 2018 = "Vol. 7"), cubierta en `alias`.
// REGLA DE CRONOLOGÍA: series ordenadas por año/mes de inicio de publicación (sin reordenar números dentro de una serie). Cronología interna distinta:
//   The New Mutants #98 (1991): primera aparición de Deadpool. Deadpool Kills the Marvel Universe (2011), ... Again (2017), Killustrated y Kills Deadpool (2013),
//   Night/Return of the Living Deadpool y Deadpool the Duck: realidades alternativas (era marvel-realidades-alternativas, fuera de la continuidad principal).
//   Mrs. Deadpool and the Howling Commandos y Deadpool's Secret Secret Wars (2015): tie-ins de Secret Wars (Battleworld), van en Actualidad.
//   Deadpool Max (Max imprint, 2010-11): continuidad propia, fuera de la 616.
// Omitido: reimpresiones (Deadpool Classic, World's Greatest, Omnibus, etc.), Wolverine y X-Force (cartillas aparte), y los que ya están en otra cartilla:
//   Deadpool vs. Carnage y Absolute Carnage vs. Deadpool (carnage-data.js), Venom War: Deadpool (venom-data.js), Wolverine/Deadpool: The Decoy (wolverine-data.js),
//   Black Panther vs. Deadpool (black-panther-data.js). Gwenpool, Uncanny X-Force, 5 Ronin y apariciones de Deadpool como secundario.
// Del pedido sin ficha confirmada (no cargados): Deadpool: Samurai, Deadpool: Dead Presidents, Deadpool: The Gauntlet (infinity comic), Deadpool/Wolverine: Hell's Bells
//   y "Deadpool: Sins of the Past" como serie aparte (es la miniserie de 1994 = Vol. 1).
// Deadpool Team-Up (2009): numeración retroactiva #883-899 (#900 pertenece a Deadpool Vol. 3). Deadpool Vol. 3: #900 (dic. 2009) y #1000 (oct. 2010) según ComicVine.
// Cortes de era (año de portada): hasta 1985 Edad de Bronce; 1986-1999 Moderna I; 2000-2009 Moderna II; 2010 en adelante Actualidad.
// ============================================================
const _DP1 = "marvel-edad-moderna-1", _DP2 = "marvel-edad-moderna-2", _DPA = "marvel-actualidad", _DPR = "marvel-realidades-alternativas";
const _dp1 = (vol, nombre, anios, era, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, 1]], unico: true, alias: alias || [], verificado: verificado !== false });
const _dpn = (vol, nombre, anios, era, n, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, n]], alias: alias || [], verificado: verificado !== false });
const DEADPOOL_PORTADAS = {};
const DEADPOOL_SERIES = [
    // 1991-1994: primera aparición y primeras miniseries.
    { vol: "dpl-nm", nombre: "The New Mutants", anios: "1991", era: _DP1, rangos: [[98, 98]], alias: ["New Mutants", "The New Mutants"], verificado: true },
    _dpn("dpl-cc", "Deadpool: The Circle Chase", "1993", _DP1, 4, ["The Circle Chase", "Deadpool Circle Chase"]),
    // Vol. 1 (1994): Mark Waid / Ian Churchill, "Sins of the Past" (Marvel Database la cuenta como Vol. 2).
    { vol: "dpl-v1", nombre: "Deadpool Vol. 1", anios: "1994-1995", era: _DP1, rangos: [[1, 4]], alias: ["Deadpool", "Deadpool Vol. 2", "Deadpool (Vol. 2)", "Deadpool: Sins of the Past", "Sins of the Past", "Deadpool Vol. 1994", "Deadpool (1994)"], verificado: true },
    // Vol. 2 (1997-2002, Joe Kelly / Priest / Simone): #1-69, #-1 (jul. 1997) y #0. Corte de era aproximado: #37 = ene. 2000.
    { vol: "dpl-v2", nombre: "Deadpool Vol. 2 (1997)", anios: "1997-2002", era: _DP1, rangos: [[1, 36, _DP1], [37, 69, _DP2]], extras: ["#-1", "#0"], alias: ["Deadpool", "Deadpool Vol. 3", "Deadpool (Vol. 3)", "Deadpool Vol. 1997", "Deadpool (1997)"], verificado: true },
    _dp1("dpl-dd-annual97", "Daredevil/Deadpool Annual (1997)", "1997", _DP1, ["Daredevil/Deadpool Annual", "Daredevil/Deadpool '97"], true),
    _dp1("dpl-death-annual98", "Deadpool & Death Annual (1998)", "1998", _DP1, ["Deadpool/Death Annual", "Deadpool & Death Annual", "Deadpool/Death '98"], false),
    _dp1("dpl-tu98", "Deadpool Team-Up (1998)", "1998", _DP1, [], false),
    // Agent X (2002-04): Alex Hayden toma el manto de Deadpool; el pedido lo incluye.
    { vol: "dpl-agentx", nombre: "Agent X", anios: "2002-2004", era: _DP2, rangos: [[1, 15]], alias: ["Agent X"], verificado: true },
    { vol: "dpl-cd", nombre: "Cable & Deadpool", anios: "2004-2008", era: _DP2, rangos: [[1, 50]], alias: ["Cable/Deadpool", "Cable and Deadpool", "Cable & Deadpool"], verificado: true },
    // Vol. 3 (2008-12, Daniel Way): #1-63, #33.1, #49.1, #900 (dic. 2009) y #1000 (oct. 2010) + Annual #1 (Games of Death, 2009). #13 = ene. 2010.
    { vol: "dpl-v3", nombre: "Deadpool Vol. 3", anios: "2008-2012", era: _DP2, rangos: [[1, 12, _DP2], [13, 63, _DPA]], extras: [["#900", _DP2], ["#1000", _DPA], ["#33.1", _DPA], ["#49.1", _DPA], ["Annual #1", _DP2]], alias: ["Deadpool", "Deadpool Vol. 4", "Deadpool (Vol. 4)", "Deadpool Vol. 2008", "Deadpool Vol. 2009", "Deadpool (2008)"], verificado: true },
    { vol: "dpl-suicide", nombre: "Deadpool: Suicide Kings", anios: "2009", era: _DP2, rangos: [[1, 5]], alias: ["Suicide Kings"], estricto: true, verificado: true },
    // Merc with a Mouth (2009-10): #1-13; corte de era estimado (#5 = ene. 2010).
    { vol: "dpl-merc", nombre: "Deadpool: Merc with a Mouth", anios: "2009-2010", era: _DP2, rangos: [[1, 4, _DP2], [5, 13, _DPA]], alias: ["Merc with a Mouth", "Deadpool Merc with a Mouth"], verificado: false },
    { vol: "dpl-tu09", nombre: "Deadpool Team-Up (2009)", anios: "2009-2011", era: _DP2, rangos: [[883, 899]], alias: ["Deadpool Team-Up"], estricto: true, verificado: true },
    _dpn("dpl-wws", "Deadpool: Wade Wilson's War", "2010", _DPA, 4, ["Wade Wilson's War"]),
    _dpn("dpl-pulp", "Deadpool Pulp", "2010-2011", _DPA, 4, ["Deadpool: Pulp", "Pulp"], false),
    { vol: "dpl-max", nombre: "Deadpool Max", anios: "2010-2011", era: _DPA, rangos: [[1, 12]], alias: ["Deadpool MAX", "Deadpool: Max"], verificado: false },
    _dpn("dpl-prelude", "Prelude to Deadpool Corps", "2010", _DPA, 5, [], false),
    _dpn("dpl-corps", "Deadpool Corps", "2010-2011", _DPA, 12, ["Deadpool Corps"]),
    _dpn("dpl-fear", "Fear Itself: Deadpool", "2011", _DPA, 3, [], false),
    { vol: "dpl-max2", nombre: "Deadpool Max 2", anios: "2011-2012", era: _DPA, rangos: [[1, 6]], alias: ["Deadpool MAX 2"], verificado: false },
    _dp1("dpl-max-xmas", "Deadpool Max X-Mas Special", "2011", _DPA, ["Deadpool MAX X-Mas Special", "Deadpool Max Xmas Special"], false),
    // Deadpool Kills the Marvel Universe y variantes: realidades alternativas (Tierra-12041 y otras).
    _dpn("dpl-kmu", "Deadpool Kills the Marvel Universe", "2011-2012", _DPR, 4, []),
    // Vol. 4 (Marvel NOW!, 2012-15, Posehn/Duggan): #1-45 + Annual #1-2 (2013-14). Legacy #250 no confirmado, no cargado.
    { vol: "dpl-v4", nombre: "Deadpool Vol. 4", anios: "2012-2015", era: _DPA, rangos: [[1, 45]], extras: ["Annual #1", "Annual #2"], alias: ["Deadpool", "Deadpool Vol. 5", "Deadpool (Vol. 5)", "DEADPOOL Vol. 5", "Deadpool Vol. 2012", "Deadpool Vol. 2013", "Deadpool Vol. 2014", "Deadpool (2012)"], verificado: true },
    _dpn("dpl-killustrated", "Deadpool Killustrated", "2013", _DPR, 4, ["Classic Killustrated"]),
    _dpn("dpl-kdp", "Deadpool Kills Deadpool", "2013", _DPR, 4, ["Deadpool kills Deadpool"]),
    _dpn("dpl-vsxf", "Deadpool vs. X-Force", "2014", _DPA, 4, ["Deadpool vs X-Force"]),
    _dpn("dpl-aow", "Deadpool's Art of War", "2014", _DPA, 4, ["DEADPOOL’S ART OF WAR", "Deadpool: Art of War", "Deadpool Art of War"]),
    _dpn("dpl-notld", "Night of the Living Deadpool", "2014", _DPR, 4, []),
    { vol: "dpl-hawkeye", nombre: "Hawkeye vs. Deadpool", anios: "2014-2015", era: _DPA, rangos: [[1, 4]], extras: ["#0"], alias: ["Hawkeye vs Deadpool"], verificado: true },
    _dpn("dpl-gauntlet", "Deadpool: Dracula's Gauntlet", "2014", _DPA, 7, ["Dracula's Gauntlet"]),
    // Vol. 5 (2015-17, Gerry Duggan): fuentes dan #1-27 y hasta #36. Legacy no confirmado.
    { vol: "dpl-v5", nombre: "Deadpool Vol. 5", anios: "2015-2017", era: _DPA, rangos: [[1, 36]], extras: ["Annual #1"], alias: ["Deadpool", "Deadpool Vol. 6", "Deadpool (Vol. 6)", "Deadpool (Vol. 4)", "Deadpool Vol. 2015", "Deadpool Vol. 2016", "Deadpool Vol. 2017", "Deadpool (2015)"], verificado: false },
    _dpn("dpl-thanos", "Deadpool vs. Thanos", "2015", _DPA, 4, ["Deadpool vs Thanos"]),
    _dpn("dpl-sss", "Deadpool's Secret Secret Wars", "2015", _DPA, 4, ["Secret Secret Wars"]),
    _dpn("dpl-mrs", "Mrs. Deadpool and the Howling Commandos", "2015", _DPA, 4, [], true),
    _dpn("dpl-rotld", "Return of the Living Deadpool", "2015", _DPR, 4, []),
    _dpn("dpl-split", "Deadpool & Cable: Split Second", "2015-2016", _DPA, 3, ["Deadpool and Cable: Split Second", "Split Second"], false),
    _dpn("dpl-bib", "Deadpool: Back in Black", "2016", _DPA, 5, ["Deadpool Back in Black", "Back in Black"], false),
    _dpn("dpl-soon", "Deadpool: Too Soon?", "2016", _DPA, 4, ["Too Soon?"]),
    { vol: "dpl-mfm1", nombre: "Deadpool & the Mercs for Money Vol. 1", anios: "2016", era: _DPA, rangos: [[1, 5]], alias: ["Deadpool & The Mercs for Money", "Deadpool and the Mercs for Money", "Mercs for Money"], estricto: true, verificado: false },
    { vol: "dpl-mfm2", nombre: "Deadpool & the Mercs for Money Vol. 2", anios: "2016-2017", era: _DPA, rangos: [[1, 10]], extras: ["Annual #1"], alias: ["Deadpool & the Mercs for Money Vol. 2", "Deadpool and the Mercs for Money Vol. 2", "the Mercs for Money", "Mercs for Money Vol. 2"], estricto: true, verificado: false },
    _dpn("dpl-gambit", "Deadpool v Gambit", "2016", _DPA, 5, ["Deadpool vs Gambit", "Deadpool vs. Gambit"]),
    _dp1("dpl-lastdays", "Deadpool: Last Days of Magic", "2016", _DPA, ["Last Days of Magic"], false),
    { vol: "dpl-smdp", nombre: "Spider-Man/Deadpool", anios: "2016-2019", era: _DPA, rangos: [[1, 50]], extras: ["#1.MU"], alias: ["Spider-Man / Deadpool", "Spider-Man/Deadpool"], estricto: true, verificado: true },
    _dpn("dpl-duck", "Deadpool the Duck", "2017", _DPR, 5, [], false),
    _dpn("dpl-oml", "Deadpool vs. Old Man Logan", "2017", _DPA, 5, ["Deadpool vs Old Man Logan", "Deadpool Vs. Old Man Logan"]),
    _dpn("dpl-punisher", "Deadpool vs. The Punisher", "2017", _DPA, 5, ["Deadpool Versus The Punisher", "Deadpool vs The Punisher", "Deadpool Vs. The Punisher"]),
    _dpn("dpl-badblood", "Deadpool: Bad Blood", "2017", _DPA, 4, ["Bad Blood"], false),
    _dpn("dpl-kmu2", "Deadpool Kills the Marvel Universe Again", "2017", _DPR, 5, []),
    // Despicable Deadpool (2017-18): numeración legacy #287-300.
    { vol: "dpl-despicable", nombre: "Despicable Deadpool", anios: "2017-2018", era: _DPA, rangos: [[287, 300]], alias: ["The Despicable Deadpool", "Despicable Deadpool"], verificado: true },
    // Vol. 6 (2018-19, Skottie Young): #1-15 (legacy no cargado).
    { vol: "dpl-v6", nombre: "Deadpool Vol. 6", anios: "2018-2019", era: _DPA, rangos: [[1, 15]], alias: ["Deadpool", "Deadpool Vol. 7", "Deadpool (Vol. 7)", "Deadpool Vol. 2018", "Deadpool (2018)"], verificado: true },
    _dpn("dpl-assassin", "Deadpool: Assassin", "2018", _DPA, 6, ["Assassin"], true),
    // Vol. 7 (2019-20, Kelly Thompson): #1-10 + Annual #1 (2019).
    { vol: "dpl-v7", nombre: "Deadpool Vol. 7", anios: "2019-2020", era: _DPA, rangos: [[1, 10]], extras: ["Annual #1"], alias: ["Deadpool", "Deadpool Vol. 8", "Deadpool (Vol. 8)", "Deadpool Vol. 2019", "Deadpool (2019)"], verificado: true },
    _dpn("dpl-bwb", "Deadpool: Black, White & Blood", "2021", _DPA, 4, ["Deadpool Black White & Blood", "Black, White & Blood"], false),
    _dp1("dpl-nerdy", "Deadpool: Nerdy 30", "2021", _DPA, ["Nerdy 30", "Deadpool Nerdy 30"], false),
    // Vol. 8 (2022-23, Alyssa Wong): #1-10.
    { vol: "dpl-v8", nombre: "Deadpool Vol. 8", anios: "2022-2023", era: _DPA, rangos: [[1, 10]], alias: ["Deadpool", "Deadpool Vol. 9", "Deadpool (Vol. 9)", "Deadpool Vol. 2022", "Deadpool (2022)"], verificado: true },
    _dp1("dpl-seven", "Deadpool: Seven Slaughters", "2023", _DPA, ["Seven Slaughters"], false),
    _dpn("dpl-badder", "Deadpool: Badder Blood", "2023", _DPA, 5, ["Badder Blood"], false),
    // Vol. 9 (2024-, Cody Ziglar): ~15 números a dic. 2026 (sin cotejar; numeración legacy #350 no cargada).
    { vol: "dpl-v9", nombre: "Deadpool Vol. 9", anios: "2024-actualidad", era: _DPA, rangos: [[1, 15]], alias: ["Deadpool", "Deadpool Vol. 10", "Deadpool (Vol. 10)", "Deadpool Vol. 2024", "Deadpool (2024)"], verificado: false },
    _dpn("dpl-wwiii", "Deadpool & Wolverine: WWIII", "2024", _DPA, 3, ["Deadpool/Wolverine: WWIII", "Deadpool and Wolverine: WWIII", "WWIII"], false),
];
DEADPOOL_SERIES.forEach(s => { s.portadas = DEADPOOL_PORTADAS[s.vol]; });
const DEADPOOL_ENTRADAS = construirEntradasRun(DEADPOOL_SERIES, "deadpool-run-usa");
poblarBotonesVolumenRun("deadpool-run-usa", DEADPOOL_SERIES);
