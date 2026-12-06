// ============================================================
// HAWKMAN - RUN COMPLETO EN USA (Carter Hall / Katar Hol). Usa construirEntradasRun() de flash-data.js (cargar después). Formato y reglas de sincronización con tomos de DC Argentina: ver encabezado de flash-data.js.
// Serie: { vol, nombre, anios ("1987-2009"), alias?, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// CRITERIO: series y minis numeradas de Hawkman (Hawk and Dove, Atom and Hawkman #39-45, Brave and the Bold, Rann-Thanagar War/Holy War omitidos).
// Numeración del Contiene de los tomos argentinos: Vol. 4 = 2002 (Robinson/Johns), Vol. 5 = Rebirth 2018 (Venditti); el Hawkman de los N52 se llama "The Savage Hawkman".
// "Hawkman: Endless Flight" es un tomo (Vol. 4 #1-6), no una serie: no genera entradas.
// Fuentes: 13th Dimension, DC Wiki, Comic Book Herald, tomos de DC Argentina. Wikipedia no fue accesible en esta pasada.
// PENDIENTE: cierre exacto de Vol. 5 (2018) y anuales, anuales de Vol. 3 y 4, Secret Files, #0; portadas de Whakoom (sin cargar: placeholder).
// ============================================================
const HAWKMAN_SERIES = [
    { vol: "hk-v1", nombre: "Hawkman Vol. 1", anios: "1964-1968", era: "pre-crisis", rangos: [[1, 27]], verificado: true },
    // false: 13th Dimension cita "un especial" de Vol. 2 sin número.
    { vol: "hk-shadow-war", nombre: "The Shadow War of Hawkman", anios: "1985-1985", era: "pre-crisis", rangos: [[1, 4]], verificado: true },
    { vol: "hk-v2", nombre: "Hawkman Vol. 2", anios: "1986-1987", era: "post-crisis", rangos: [[1, 17]], extras: ["Special #1"], verificado: false },
    { vol: "hk-hawkworld-mini", nombre: "Hawkworld", anios: "1989-1989", era: "post-crisis", rangos: [[1, 3]], verificado: true },
    // false: cantidad de anuales (3) según una sola fuente.
    { vol: "hk-hawkworld-v2", nombre: "Hawkworld Vol. 2", anios: "1990-1993", era: "post-crisis", rangos: [[1, 32]], extras: ["Annual #1", "Annual #2", "Annual #3"], verificado: false },
    // false: 33 números según 13th Dimension; anuales (1 o 2) sin confirmar.
    { vol: "hk-v3", nombre: "Hawkman Vol. 3", anios: "1993-1996", era: "post-crisis", rangos: [[1, 33]], verificado: false },
    { vol: "hk-legend", nombre: "Legend of the Hawkman", anios: "2000-2000", era: "post-crisis", rangos: [[1, 3]], verificado: true },
    // false: #50-66 salieron como "Hawkgirl" dentro de la numeración de Vol. 4; anuales/Secret Files sin confirmar.
    { vol: "hk-v4", nombre: "Hawkman Vol. 4", anios: "2002-2007", era: "post-crisis", rangos: [[1, 66]], verificado: false },
    { vol: "hk-savage", nombre: "The Savage Hawkman", anios: "2011-2013", era: "nuevos-52", rangos: [[1, 20]], extras: ["#0"], verificado: true },
    // false: Convergence (2015), 2 números según el Contiene de los tomos.
    { vol: "hk-convergence", nombre: "Convergence: Hawkman", anios: "2015-2015", era: "nuevos-52", rangos: [[1, 2]], verificado: false },
    { vol: "hk-death", nombre: "Death of Hawkman", anios: "2016-2017", era: "renacimiento", rangos: [[1, 6]], verificado: true },
    { vol: "hk-found", nombre: "Hawkman: Found", anios: "2018-2018", era: "renacimiento", rangos: [[1, 1]], verificado: true },
    // false: confirmado #1-29 por los tomos; falta el número final y anuales.
    { vol: "hk-v5", nombre: "Hawkman Vol. 5 (Rebirth)", anios: "2018-2021", era: "renacimiento", rangos: [[1, 29]], verificado: false },
];
const HAWKMAN_ENTRADAS = construirEntradasRun(HAWKMAN_SERIES, "hawkman-run-usa");
poblarBotonesVolumenRun("hawkman-run-usa", HAWKMAN_SERIES);
