// ============================================================
// BLACK PANTHER (MARVEL) - RUN COMPLETO EN USA. Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Una tarjeta por número de las series USA protagonizadas por T'Challa y Shuri.
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, extras, alias, unico, estricto, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado.
// Numeración y fechas: Marvel Database (marvel.fandom.com), páginas de cada volumen, cotejadas dic. 2026. Portadas: pendientes (placeholder) salvo las de BLACK_PANTHER_PORTADAS.
// REGLA DE CRONOLOGÍA: series ordenadas por año/mes de inicio de publicación (sin reordenar números dentro de una serie). Cronología interna distinta:
//   Black Panther: Rise of the Black Panther (2018): orígenes de T'Challa (flashbacks a su juventud y ascenso al trono).
//   Black Panther: World of Wakanda (2017): historia de Ayo y Aneka (Dora Milaje), con retrocesos.
//   Black Panther: Panther's Prey (1991) y Black Panther Vol. 2 (1988): continuidad previa a los reboots de Priest.
//   Ultimate Black Panther (2024-26): Universo Ultimate (Tierra-6160), historia independiente de la Tierra-616.
//   Jungle Action: números #6-24 (Panther's Rage = #6-18, la primera saga larga de Black Panther).
// Omitido: Jungle Action #1-5 (reimpresiones, según Marvel Database), reimpresiones/TPB/Omnibus (p. ej. Black Panther: Bad Mutha, Panther's Quest = serie en Marvel Comics Presents),
//   Wakanda Forever: Amazing Spider-Man y Avengers (ya en spiderman-data.js y avengers-data.js), Marvel's Voices: Wakanda Forever (antología), Black Panther: The Movie Special (adaptación),
//   X-Men/Avengers donde T'Challa es secundario, Black Panther Vol. 10 y mini-series de 2025-26 si existen (no figuran en Marvel Database a dic. 2026).
// Nombres del pedido que no existen con ese nombre: "Black Panther and the Agents of Atlas" = Black Panther and the Agents of Wakanda (2019-20); "Soul of Machine" = Soul of a Machine; "Shuri: Rivals" y un 2.º volumen de Shuri no figuran en Marvel Database (Shuri tiene 1 solo volumen, 2018-19) -> no cargados.
// Numeración de Vol. 6: #1-18 y legacy #166-172 (Marvel Database lista 25 números). Vol. 7 (2018-21): #1-25 (su numeración legacy no se cargó). Vol. 8 = 2022-23 (#1-15), Vol. 9 = 2023-24 (#1-10).
// Cortes de era (año de portada): hasta 1985 Edad de Bronce; 1986-1999 Moderna I; 2000-2009 Moderna II; 2010 en adelante Actualidad.
// ============================================================
const _KB = "marvel-edad-bronce", _K1 = "marvel-edad-moderna-1", _K2 = "marvel-edad-moderna-2", _KA = "marvel-actualidad", _KU = "marvel-universo-ultimate";
const _k1 = (vol, nombre, anios, era, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, 1]], unico: true, alias: alias || [], verificado: verificado !== false });
const BLACK_PANTHER_PORTADAS = {};
const BLACK_PANTHER_SERIES = [
    { vol: "bkp-ja", nombre: "Jungle Action", anios: "1972-1976", era: _KB, rangos: [[6, 24]], alias: ["Jungle Action"], estricto: true, verificado: true },
    { vol: "bkp-v1", nombre: "Black Panther Vol. 1", anios: "1977-1979", era: _KB, rangos: [[1, 15]], alias: ["Black Panther", "Black Panther Vol. 1977", "Black Panther (1977)"], estricto: true, verificado: true },
    { vol: "bkp-v2", nombre: "Black Panther Vol. 2", anios: "1988", era: _K1, rangos: [[1, 4]], alias: ["Black Panther", "Black Panther Vol. 1988", "Black Panther (1988)"], estricto: true, verificado: true },
    { vol: "bkp-prey", nombre: "Black Panther: Panther's Prey", anios: "1991", era: _K1, rangos: [[1, 4]], alias: ["Panther's Prey"], estricto: true, verificado: true },
    // Black Panther Vol. 3 (Christopher Priest): #1-62. Corte de era: #14 = ene. 2000.
    { vol: "bkp-v3", nombre: "Black Panther Vol. 3", anios: "1998-2003", era: _K1, rangos: [[1, 13, _K1], [14, 62, _K2]], alias: ["Black Panther", "Black Panther Vol. 1998", "Black Panther (1998)"], estricto: true, verificado: true },
    // Black Panther Vol. 4 (Reginald Hudlin): #1-41 + Annual 2008.
    { vol: "bkp-v4", nombre: "Black Panther Vol. 4", anios: "2005-2008", era: _K2, rangos: [[1, 41]], alias: ["Black Panther", "Black Panther Vol. 2005", "Black Panther (2005)"], estricto: true, verificado: true },
    _k1("bkp-annual08", "Black Panther Annual (2008)", "2008", _K2, ["Black Panther Annual"], true),
    // Black Panther Vol. 5 (2009-10): #10-12 llevan fecha de portada 2010.
    { vol: "bkp-v5", nombre: "Black Panther Vol. 5", anios: "2009-2010", era: _K2, rangos: [[1, 9, _K2], [10, 12, _KA]], alias: ["Black Panther", "Black Panther Vol. 2009", "Black Panther (2009)"], estricto: true, verificado: true },
    { vol: "bkp-doomwar", nombre: "Doomwar", anios: "2010", era: _KA, rangos: [[1, 6]], alias: ["Black Panther: Doomwar"], estricto: true, verificado: true },
    { vol: "bkp-flags", nombre: "Black Panther/Captain America: Flags of Our Fathers", anios: "2010", era: _KA, rangos: [[1, 4]], alias: ["Flags of Our Fathers", "Black Panther & Captain America: Flags of Our Fathers"], verificado: true },
    { vol: "bkp-klaws", nombre: "Klaws of the Panther", anios: "2010-2011", era: _KA, rangos: [[1, 4]], verificado: true },
    // Daredevil legacy #513-523 (Black Panther toma el lugar de Daredevil en Hell's Kitchen).
    { vol: "bkp-mwf", nombre: "Black Panther: The Man Without Fear", anios: "2011", era: _KA, rangos: [[513, 523]], alias: ["The Man Without Fear"], estricto: true, verificado: true },
    { vol: "bkp-mdma", nombre: "Black Panther: The Most Dangerous Man Alive", anios: "2011-2012", era: _KA, rangos: [[524, 529]], extras: ["#523.1"], alias: ["Black Panther: The Most Dangerous Man Alive!", "The Most Dangerous Man Alive"], estricto: true, verificado: true },
    // Black Panther Vol. 6 (Ta-Nehisi Coates): #1-18 y numeración legacy #166-172.
    { vol: "bkp-v6", nombre: "Black Panther Vol. 6", anios: "2016-2018", era: _KA, rangos: [[1, 18], [166, 172]], alias: ["Black Panther", "Black Panther Vol. 2016", "Black Panther (2016)"], estricto: true, verificado: true },
    { vol: "bkp-wow", nombre: "Black Panther: World of Wakanda", anios: "2017", era: _KA, rangos: [[1, 6]], alias: ["World of Wakanda"], estricto: true, verificado: true },
    { vol: "bkp-crew", nombre: "Black Panther and the Crew", anios: "2017", era: _KA, rangos: [[1, 6]], alias: ["Black Panther & the Crew"], verificado: true },
    { vol: "bkp-soul", nombre: "Black Panther: Soul of a Machine", anios: "2017-2018", era: _KA, rangos: [[1, 8]], alias: ["Black Panther: Soul of the Machine", "Soul of a Machine"], estricto: true, verificado: true },
    { vol: "bkp-llk", nombre: "Black Panther: Long Live the King", anios: "2017-2018", era: _KA, rangos: [[1, 6]], alias: ["Long Live the King"], estricto: true, verificado: true },
    // Rise of the Black Panther (2018): orígenes de T'Challa (cronología interna anterior).
    { vol: "bkp-rise", nombre: "Rise of the Black Panther", anios: "2018", era: _KA, rangos: [[1, 6]], alias: ["Black Panther: Rise of the Black Panther"], verificado: true },
    _k1("bkp-sound", "Black Panther: The Sound and the Fury", "2018", _KA, ["The Sound and the Fury"], true),
    _k1("bkp-annual18", "Black Panther Annual (2018)", "2018", _KA, ["Black Panther Annual"], true),
    { vol: "bkp-v7", nombre: "Black Panther Vol. 7", anios: "2018-2021", era: _KA, rangos: [[1, 25]], alias: ["Black Panther", "Black Panther Vol. 2018", "Black Panther (2018)"], estricto: true, verificado: true },
    _k1("bkp-wf-xmen", "Wakanda Forever: X-Men", "2018", _KA, ["Wakanda Forever X-Men"], true),
    { vol: "bkp-shuri", nombre: "Shuri", anios: "2018-2019", era: _KA, rangos: [[1, 10]], alias: ["Shuri"], estricto: true, verificado: true },
    { vol: "bkp-vsdp", nombre: "Black Panther vs. Deadpool", anios: "2018-2019", era: _KA, rangos: [[1, 5]], alias: ["Black Panther vs Deadpool"], verificado: true },
    { vol: "bkp-aow", nombre: "Black Panther and the Agents of Wakanda", anios: "2019-2020", era: _KA, rangos: [[1, 8]], alias: ["Black Panther and the Agents of Atlas", "Agents of Wakanda"], verificado: true },
    _k1("bkp-kib", "King in Black: Black Panther", "2021", _KA, [], true),
    { vol: "bkp-legends", nombre: "Black Panther Legends", anios: "2021-2022", era: _KA, rangos: [[1, 4]], alias: ["Black Panther: Legends"], verificado: true },
    { vol: "bkp-v8", nombre: "Black Panther Vol. 8", anios: "2022-2023", era: _KA, rangos: [[1, 15]], alias: ["Black Panther", "Black Panther Vol. 2022", "Black Panther (2022)"], estricto: true, verificado: true },
    // Wakanda (2022-23): miniserie protagonizada por Shuri.
    { vol: "bkp-wakanda", nombre: "Wakanda (2022)", anios: "2022-2023", era: _KA, rangos: [[1, 5]], alias: ["Wakanda"], estricto: true, verificado: true },
    _k1("bkp-unconq", "Black Panther: Unconquered", "2023", _KA, ["Unconquered"], true),
    { vol: "bkp-v9", nombre: "Black Panther Vol. 9", anios: "2023-2024", era: _KA, rangos: [[1, 10]], alias: ["Black Panther", "Black Panther Vol. 2023", "Black Panther (2023)"], estricto: true, verificado: true },
    { vol: "bkp-blood", nombre: "Black Panther: Blood Hunt", anios: "2024", era: _KA, rangos: [[1, 3]], alias: ["Blood Hunt: Black Panther"], estricto: true, verificado: true },
    // Ultimate Black Panther (2024-26): Universo Ultimate, Marvel Database lista #1-24 (mar. 2026).
    { vol: "bkp-ult", nombre: "Ultimate Black Panther", anios: "2024-2026", era: _KU, rangos: [[1, 24]], alias: ["Ultimate Black Panther (2024)"], verificado: true },
];
BLACK_PANTHER_SERIES.forEach(s => { s.portadas = BLACK_PANTHER_PORTADAS[s.vol]; });
const BLACK_PANTHER_ENTRADAS = construirEntradasRun(BLACK_PANTHER_SERIES, "black-panther-run-usa");
poblarBotonesVolumenRun("black-panther-run-usa", BLACK_PANTHER_SERIES);
