// ============================================================
// WOLVERINE (MARVEL) - RUN COMPLETO EN USA. Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Una tarjeta por número de las series USA protagonizadas por Wolverine (Logan y Laura Kinney en All-New Wolverine).
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, extras, alias, unico, estricto, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado.
// Portadas: pendientes (placeholder). Valor futuro = ruta dentro de https://i1.whakoom.com/large/ (sin .jpg), por vol y número.
// REGLA DE CRONOLOGÍA: series ordenadas por año de inicio (sin reordenar números dentro de una serie). Cronología interna distinta (ver notas en cada serie):
//   Wolverine: The Origin (2001-02, infancia, ~1880-1900), Wolverine: Season One (2013, primeras aventuras), Wolverine: Patch (2022, Madripoor años 40),
//   Old Man Logan / Wolverine: Old Man Logan Giant-Size (futuro alternativo, Tierra-807128), Wolverine: The End (futuro lejano),
//   Wolverine: Days of Future Past (1997, futuro alternativo), Wolverine: Killing Made Simple, Wolverine: Black, White & Blood (historias sueltas, varias épocas).
//   Dentro de Wolverine Vol. 3: Enemy of the State = #20-32, Old Man Logan = #66-72, Origins/Dark Wolverine = fuera (Dark Wolverine #75-90 es de Daken, omitido).
// Numeración (Marvel Database, la de los "Contiene" de RECOPILA_MARVEL): Vol. 1 = 1982, Vol. 2 = 1988-2003 (#1-189), Vol. 3 = 2003-09 (#1-74), Vol. 4 = 2010-12 (#1-20 y legacy #300-317),
//   Vol. 5 = 2013, Vol. 6 = 2014, Vol. 7 = 2020-24 (#1-50), Vol. 8 = 2024- (Saladin Ahmed). El pedido hablaba de Vol. 7 = Death/Return of Wolverine y Vol. 8/9 para 2020/2024: se usó la numeración de Marvel Database/Wikipedia/RECOPILA y las minis llevan su nombre propio.
// Omitido: Wolverine & the X-Men (2011-14, serie de equipo), Dark Wolverine, Wolverine/Hulk y Hulk/Wolverine (ya en Hulk), series de otros personajes (X-23, Daken), reimpresiones, eventos (Hunt for Wolverine, Enemy of the State como evento), Marvel Comics Presents.
//   Pendientes sin confirmar: Wolverine #900 / #1000 (en la página de Vol. 4 de Marvel Database sin ficha clara), Wolverine Annual 2007-2008 / 2012, Origin II (2014), Dead Man Logan numeración, Wolverine: Save the Tiger, tie-ins fuera de serie, numeración "legacy" de Vol. 7 y 8.
// Cortes de era (año de publicación): hasta 1985 Edad de Bronce; 1986-1999 Moderna I; 2000-2009 Moderna II; 2010 en adelante Actualidad. Vol. 2: #146 (ene. 2000) en adelante Moderna II.
// ============================================================
const _WB = "marvel-edad-bronce", _W1 = "marvel-edad-moderna-1", _W2 = "marvel-edad-moderna-2", _WA = "marvel-actualidad";
const _w1 = (vol, nombre, anios, era, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, 1]], unico: true, alias: alias || [], verificado: verificado !== false });
const WOLVERINE_PORTADAS = {};
const WOLVERINE_SERIES = [
    { vol: "wlv-v1", nombre: "Wolverine Vol. 1", anios: "1982", era: _WB, rangos: [[1, 4]], alias: ["Wolverine", "Wolverine Vol. 1982", "Wolverine (1982)"], estricto: true, verificado: true },
    // Wolverine Vol. 2 #1-189 (1988-2003) con #-1 (jul. 1997), #1/2 (1997), #102.5 y los anuales 1995-1997, 1999, 2000, 2001.
    { vol: "wlv-v2", nombre: "Wolverine Vol. 2", anios: "1988-2003", era: _W1, rangos: [[1, 145, _W1], [146, 189, _W2]],
      extras: [["#-1", _W1], ["#1/2", _W1], ["#102.5", _W1], ["Annual 1995", _W1], ["Annual 1996", _W1], ["Annual 1997", _W1], ["Annual 1999", _W1], ["Annual 2000", _W2], ["Annual 2001", _W2]],
      alias: ["Wolverine", "Wolverine Vol. 1988", "Wolverine (1988)"], estricto: true, verificado: true },
    { vol: "wlv-meltdown", nombre: "Havok & Wolverine: Meltdown", anios: "1988-1989", era: _W1, rangos: [[1, 4]], alias: ["Havok and Wolverine: Meltdown", "Meltdown"], estricto: true, verificado: false },
    _w1("wlv-scorpio-conn", "Wolverine/Nick Fury: The Scorpio Connection", "1989", _W1, ["Wolverine & Nick Fury: The Scorpio Connection", "Wolverine/Nick Fury"], false),
    _w1("wlv-jungle", "Wolverine: The Jungle Adventure", "1990", _W1, ["Wolverine The Jungle Adventure"], true),
    _w1("wlv-bloodlust", "Wolverine: Bloodlust", "1990", _W1, [], false),
    _w1("wlv-rahne", "Wolverine: Rahne of Terra", "1991", _W1, ["Rahne of Terra"], true),
    _w1("wlv-bloody", "Wolverine: Bloody Choices", "1991", _W1, [], false),
    _w1("wlv-inner-fury", "Wolverine: Inner Fury", "1992", _W1, ["Inner Fury"], true),
    _w1("wlv-killing", "Wolverine: Killing", "1993", _W1, [], true),
    _w1("wlv-global", "Wolverine: Global Jeopardy", "1993", _W1, ["Global Jeopardy"], true),
    _w1("wlv-blood-hungry", "Wolverine: Blood Hungry", "1993", _W1, [], true),
    { vol: "wlv-damaging", nombre: "Wolverine and the Punisher: Damaging Evidence", anios: "1993", era: _W1, rangos: [[1, 3]], alias: ["Wolverine & the Punisher: Damaging Evidence", "Damaging Evidence"], verificado: false },
    _w1("wlv-scorpio-rising", "Wolverine & Nick Fury: Scorpio Rising", "1994", _W1, ["Wolverine/Nick Fury: Scorpio Rising", "Scorpio Rising"], true),
    _w1("wlv-evilution", "Wolverine: Evilution", "1994", _W1, ["Evilution"], true),
    _w1("wlv-knight", "Wolverine: Knight of Terra", "1995", _W1, ["Knight of Terra"], true),
    { vol: "wlv-gambit", nombre: "Wolverine/Gambit: Victims", anios: "1995", era: _W1, rangos: [[1, 4]], alias: ["Wolverine/Gambit", "Wolverine Gambit: Victims"], verificado: true },
    // Wolverine: Days of Future Past (1997-98): futuro alternativo (Days of Future Past).
    { vol: "wlv-dofp", nombre: "Wolverine: Days of Future Past", anios: "1997-1998", era: _W1, rangos: [[1, 3]], alias: ["Days of Future Past"], estricto: true, verificado: true },
    _w1("wlv-doombringer", "Wolverine: Doombringer", "1997", _W1, ["Doombringer"], true),
    { vol: "wlv-not-dead", nombre: "Wolverine: Not Dead Yet", anios: "1998", era: _W1, rangos: [[1, 4]], alias: ["Not Dead Yet"], verificado: false },
    { vol: "wlv-punisher", nombre: "Wolverine/Punisher: Revelation", anios: "1999", era: _W1, rangos: [[1, 3]], alias: ["Wolverine/Punisher", "Wolverine Punisher: Revelation"], verificado: false },
    // Wolverine: The Origin (2001-02): flashback a la infancia de Logan (~1880-1900); cronología interna anterior a todo lo demás.
    { vol: "wlv-origin", nombre: "Wolverine: The Origin", anios: "2001-2002", era: _W2, rangos: [[1, 6]], alias: ["Wolverine: Origin", "Wolverine Origin", "The Origin"], verificado: true },
    { vol: "wlv-netsuke", nombre: "Wolverine: Netsuke", anios: "2002-2003", era: _W2, rangos: [[1, 4]], alias: ["Netsuke"], verificado: true },
    { vol: "wlv-snikt", nombre: "Wolverine: Snikt!", anios: "2003", era: _W2, rangos: [[1, 5]], alias: ["Snikt!"], verificado: true },
    { vol: "wlv-xisle", nombre: "Wolverine: Xisle", anios: "2003", era: _W2, rangos: [[1, 5]], alias: ["Xisle"], verificado: true },
    // Wolverine Vol. 3 #1-74 (2003-09): Enemy of the State #20-32 (Millar), Old Man Logan #66-72 (futuro alternativo).
    { vol: "wlv-v3", nombre: "Wolverine Vol. 3", anios: "2003-2009", era: _W2, rangos: [[1, 74]], alias: ["Wolverine", "Wolverine Vol. 2003", "Wolverine (2003)"], estricto: true, verificado: true },
    // Wolverine: The End (2004): futuro lejano (último Wolverine).
    { vol: "wlv-end", nombre: "Wolverine: The End", anios: "2004", era: _W2, rangos: [[1, 6]], alias: ["The End"], estricto: true, verificado: true },
    { vol: "wlv-cap", nombre: "Wolverine/Captain America", anios: "2004", era: _W2, rangos: [[1, 4]], alias: ["Wolverine Captain America"], verificado: false },
    { vol: "wlv-soultaker", nombre: "Wolverine: Soultaker", anios: "2005", era: _W2, rangos: [[1, 5]], alias: ["Wolverine Soultaker", "Soultaker"], verificado: true },
    { vol: "wlv-origins", nombre: "Wolverine: Origins", anios: "2006-2010", era: _W2, rangos: [[1, 50]], extras: [["Annual #1", _W2]], alias: ["Wolverine Origins"], verificado: true },
    { vol: "wlv-manifest", nombre: "Wolverine: Manifest Destiny", anios: "2008-2009", era: _W2, rangos: [[1, 4]], alias: ["Manifest Destiny"], estricto: true, verificado: true },
    { vol: "wlv-logan", nombre: "Logan", anios: "2008", era: _W2, rangos: [[1, 3]], alias: ["Wolverine: Logan"], estricto: true, verificado: true },
    _w1("wlv-kms", "Wolverine: Killing Made Simple", "2008", _W2, ["Killing Made Simple", "Wolverine: Killing Made Easy"], true),
    _w1("wlv-firebreak", "Wolverine: Firebreak", "2008", _W2, ["Firebreak"], true),
    { vol: "wlv-fc", nombre: "Wolverine: First Class", anios: "2008-2010", era: _W2, rangos: [[1, 21]], alias: ["Wolverine First Class"], verificado: true },
    { vol: "wlv-wx", nombre: "Wolverine: Weapon X", anios: "2009-2010", era: _W2, rangos: [[1, 16]], alias: ["Wolverine Weapon X", "Weapon X"], estricto: true, verificado: true },
    _w1("wlv-switchback", "Wolverine: Switchback", "2009", _W2, ["Switchback"], true),
    _w1("wlv-wxfiles", "Wolverine: Weapon X Files", "2009", _W2, [], true),
    _w1("wlv-anniv", "Wolverine: The Anniversary", "2009", _W2, ["Wolverine: Anniversary"], true),
    _w1("wlv-xmo", "X-Men Origins: Wolverine", "2009", _W2, ["X-Men Orígenes: Wolverine"], true),
    // Wolverine: Old Man Logan Giant-Size (2009): epílogo del futuro alternativo de Old Man Logan.
    _w1("wlv-oml-gs", "Wolverine: Old Man Logan Giant-Size", "2009", _W2, ["Old Man Logan Giant-Size", "Wolverine: Giant-Size Old Man Logan"], true),
    { vol: "wlv-powerpack", nombre: "Wolverine and Power Pack", anios: "2009", era: _W2, rangos: [[1, 4]], alias: ["Wolverine & Power Pack"], verificado: true },
    // Wolverine Vol. 4 (2010-12): #1-20, #5.1 y numeración histórica #300-317 (Marvel: #1-20 = #280-299).
    { vol: "wlv-v4", nombre: "Wolverine Vol. 4", anios: "2010-2013", era: _WA, rangos: [[1, 20], [300, 317]], extras: ["#5.1"],
      alias: ["Wolverine", "Wolverine Vol. 2", "Wolverine Vol. 2010", "Wolverine (2010)"], estricto: true, verificado: true },
    { vol: "wlv-best", nombre: "Wolverine: The Best There Is", anios: "2011-2012", era: _WA, rangos: [[1, 12]], alias: ["Wolverine The Best There Is", "The Best There Is"], verificado: true },
    _w1("wlv-road", "Wolverine: Road to Hell", "2010", _WA, ["Road to Hell"], true),
    _w1("wlv-mrx", "Wolverine: Mr. X", "2010", _WA, ["Mr. X"], true),
    _w1("wlv-wendigo", "Wolverine: Wendigo!", "2010", _WA, ["Wendigo!"], true),
    { vol: "wlv-hercules", nombre: "Wolverine/Hercules: Myths, Monsters & Mutants", anios: "2011", era: _WA, rangos: [[1, 4]], alias: ["Wolverine/Hercules"], verificado: true },
    { vol: "wlv-jubilee", nombre: "Wolverine and Jubilee", anios: "2011", era: _WA, rangos: [[1, 4]], alias: ["Wolverine & Jubilee"], verificado: true },
    _w1("wlv-decoy", "Wolverine/Deadpool: The Decoy", "2011", _WA, ["Wolverine/Deadpool"], true),
    { vol: "wlv-savage", nombre: "Savage Wolverine", anios: "2013-2014", era: _WA, rangos: [[1, 13], [15, 23]], extras: ["#14.NOW"], verificado: true },
    // Wolverine: Season One (2013): primeras aventuras de Logan, cronología interna temprana.
    _w1("wlv-season", "Wolverine: Season One", "2013", _WA, ["Season One"], true),
    { vol: "wlv-v5", nombre: "Wolverine Vol. 5", anios: "2013-2014", era: _WA, rangos: [[1, 13]], alias: ["Wolverine", "Wolverine Vol. 2013", "Wolverine (2013)"], estricto: true, verificado: true },
    { vol: "wlv-v6", nombre: "Wolverine Vol. 6", anios: "2014-2015", era: _WA, rangos: [[1, 12]], extras: ["Annual #1"], alias: ["Wolverine", "Wolverine Vol. 2014", "Wolverine (2014)"], estricto: true, verificado: true },
    { vol: "wlv-death", nombre: "Death of Wolverine", anios: "2014", era: _WA, rangos: [[1, 4]], alias: ["La muerte de Wolverine"], verificado: true },
    // Old Man Logan: futuro alternativo (Tierra-807128 en Secret Wars; en 2016-18 vive en la Tierra-616).
    { vol: "wlv-oml15", nombre: "Old Man Logan (2015)", anios: "2015", era: _WA, rangos: [[1, 5]], alias: ["Old Man Logan"], estricto: true, verificado: true },
    { vol: "wlv-anw", nombre: "All-New Wolverine", anios: "2015-2018", era: _WA, rangos: [[1, 35]], extras: ["Annual #1"], alias: ["All New Wolverine"], verificado: true },
    { vol: "wlv-oml16", nombre: "Old Man Logan (2016)", anios: "2016-2018", era: _WA, rangos: [[1, 50]], alias: ["Old Man Logan", "Old Man Logan Vol. 2"], estricto: true, verificado: true },
    { vol: "wlv-return", nombre: "Return of Wolverine", anios: "2018-2019", era: _WA, rangos: [[1, 5]], verificado: true },
    { vol: "wlv-iw", nombre: "Wolverine: Infinity Watch", anios: "2019", era: _WA, rangos: [[1, 5]], alias: ["Infinity Watch"], estricto: true, verificado: true },
    _w1("wlv-exit", "Wolverine: Exit Wounds", "2019", _WA, ["Exit Wounds"], true),
    _w1("wlv-annual19", "Wolverine Annual (2019)", "2019", _WA, [], false),
    { vol: "wlv-dml", nombre: "Dead Man Logan", anios: "2019", era: _WA, rangos: [[1, 12]], alias: ["Old Man Logan: Dead Man Logan"], verificado: false },
    { vol: "wlv-v7", nombre: "Wolverine Vol. 7", anios: "2020-2024", era: _WA, rangos: [[1, 50]], alias: ["Wolverine", "Wolverine Vol. 2020", "Wolverine (2020)"], estricto: true, verificado: true },
    { vol: "wlv-bwb", nombre: "Wolverine: Black, White & Blood", anios: "2021", era: _WA, rangos: [[1, 4]], alias: ["Wolverine: Black, White and Blood", "Black, White & Blood"], estricto: true, verificado: true },
    // Wolverine: Patch (2022): Madripoor en los años 40 (cronología interna anterior).
    { vol: "wlv-patch", nombre: "Wolverine: Patch", anios: "2022", era: _WA, rangos: [[1, 5]], alias: ["Patch"], estricto: true, verificado: true },
    { vol: "wlv-deepcut", nombre: "Wolverine: Deep Cut", anios: "2024", era: _WA, rangos: [[1, 4]], alias: ["Deep Cut"], estricto: true, verificado: true },
    // Wolverine Vol. 8 (2024-, From the Ashes, Saladin Ahmed): Marvel Database lista #1-32 (dic. 2026).
    { vol: "wlv-v8", nombre: "Wolverine Vol. 8", anios: "2024-actualidad", era: _WA, rangos: [[1, 32]], alias: ["Wolverine", "Wolverine Vol. 2024", "Wolverine (2024)"], estricto: true, verificado: true },
    { vol: "wlv-revenge", nombre: "Wolverine: Revenge", anios: "2024-2025", era: _WA, rangos: [[1, 5]], alias: ["Revenge"], estricto: true, verificado: true },
    { vol: "wlv-madripoor", nombre: "Wolverine: Madripoor Knights", anios: "2024", era: _WA, rangos: [[1, 5]], alias: ["Madripoor Knights"], estricto: true, verificado: true },
    _w1("wlv-annual24", "Wolverine Annual (2024)", "2024", _WA, [], false),
];
WOLVERINE_SERIES.forEach(s => { s.portadas = WOLVERINE_PORTADAS[s.vol]; });
const WOLVERINE_ENTRADAS = construirEntradasRun(WOLVERINE_SERIES, "wolverine-run-usa");
poblarBotonesVolumenRun("wolverine-run-usa", WOLVERINE_SERIES);
