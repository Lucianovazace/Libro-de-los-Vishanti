// ============================================================
// SUICIDE SQUAD - RUN COMPLETO EN USA. Usa construirEntradasRun() de flash-data.js (cargar después). Formato y reglas de sincronización con tomos de DC Argentina: ver encabezado de flash-data.js.
// Serie: { vol, nombre, anios ("1987-2009"), alias?, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// CRITERIO: series regulares y minis/one-shots numerados del equipo (continuidad principal). Secret Six aparte (omitido). Justice League vs. Suicide Squad está en justice-league-data;
// Legends y Secret Origins Vol. 2 #14 son de otras series; Future State: Suicide Squad queda fuera (evento alternativo).
// PENDIENTE: Task Force X, Suicide Squad Most Wanted (3 minis de 6 números, 2016), Black Files nº exactos, Hell to Pay, From the Ashes, el "Special" de Vol. 1 y Vol. 4 y de New Suicide Squad
// (Wikipedia los cuenta pero no los nombra) y portadas de Whakoom. Fuentes: Wikipedia (infobox), Comic Book Herald, DCU Wiki, tomos de DC Argentina.
// Numeración: Wikipedia y CBH: Vol. 6 = Tom Taylor 2019-2020 (11 nros.), Vol. 7 = 2021-22 (15 nros.). DCU Wiki llama Vol. 6 a esta última.
const SUICIDE_SQUAD_SERIES = [
    { vol: "ss-v1", nombre: "Suicide Squad Vol. 1", anios: "1987-1992", era: "post-crisis", rangos: [[1, 66]], extras: ["Annual #1"], verificado: false },
    { vol: "ss-v2", nombre: "Suicide Squad Vol. 2", anios: "2001-2002", era: "post-crisis", rangos: [[1, 12]], verificado: true },
    { vol: "ss-v3", nombre: "Suicide Squad Vol. 3", anios: "2007-2008", alias: ["Suicide Squad: Raise the Flag"], era: "post-crisis", rangos: [[1, 8]], verificado: true },
    { vol: "ss-v4", nombre: "Suicide Squad Vol. 4", anios: "2011-2014", era: "nuevos-52", rangos: [[1, 30]], extras: ["#0"], verificado: false },
    { vol: "ss-new", nombre: "New Suicide Squad", anios: "2014-2016", era: "nuevos-52", rangos: [[1, 20]], extras: ["Annual #1"], verificado: false },
    { vol: "ss-v5", nombre: "Suicide Squad Vol. 5", anios: "2016-2019", era: "renacimiento", rangos: [[1, 50]], extras: ["Rebirth #1", "War Crimes Special #1"], verificado: false },
    { vol: "ss-v6", nombre: "Suicide Squad Vol. 6", anios: "2019-2021", era: "renacimiento", rangos: [[1, 10], [11, 11, "infinite-frontier"]], verificado: true },
    { vol: "ss-v7", nombre: "Suicide Squad Vol. 7", anios: "2021-2022", era: "infinite-frontier", rangos: [[1, 15]], extras: ["Annual #1"], verificado: true },
    { vol: "ss-get-joker", nombre: "Suicide Squad: Get Joker!", anios: "2021-2022", era: "infinite-frontier", rangos: [[1, 3]], verificado: true },
    // false: CBH da #1-6 (puede ser solo el primer tomo) y otra fuente #1-12; confirmar en GCD.
    { vol: "ss-king-shark", nombre: "Suicide Squad: King Shark", anios: "2021-2022", era: "infinite-frontier", rangos: [[1, 12]], verificado: false },
    { vol: "ss-blaze", nombre: "Suicide Squad: Blaze", anios: "2022-2022", era: "infinite-frontier", rangos: [[1, 3]], verificado: true },
    // false: números y años tomados de una sola fuente / memoria; confirmar en GCD.
    { vol: "ss-black-files", nombre: "Suicide Squad: Black Files", anios: "2018-2019", era: "renacimiento", rangos: [[1, 6]], verificado: false },
    { vol: "ss-kill-arkham", nombre: "Suicide Squad: Kill Arkham Asylum", anios: "2024-2025", era: "dawn-of-dc", rangos: [[1, 5]], verificado: false },
    { vol: "ss-dream-team", nombre: "Suicide Squad: Dream Team", anios: "2024-2025", era: "dawn-of-dc", rangos: [[1, 4]], verificado: false },
];
const SUICIDE_SQUAD_ENTRADAS = construirEntradasRun(SUICIDE_SQUAD_SERIES, "suicide-squad-run-usa");
poblarBotonesVolumenRun("suicide-squad-run-usa", SUICIDE_SQUAD_SERIES);
