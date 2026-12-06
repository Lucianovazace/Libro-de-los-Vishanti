// ============================================================
// DEATHSTROKE - RUN COMPLETO EN USA (Slade Wilson). Usa construirEntradasRun() de flash-data.js (cargar después). Formato y reglas de sincronización con tomos de DC Argentina: ver encabezado de flash-data.js.
// Serie: { vol, nombre, anios ("1987-2009"), alias?, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Numeración (DCUGuide y el Contiene de los tomos argentinos): Vol. 1 = 1991, Vol. 2 = 2011 (N52), Vol. 3 = 2014, Vol. 4 = Rebirth 2016.
// Fuentes: DCUGuide (Vol. 2-4), Comic Book Herald, DC Wiki. Wikipedia no fue accesible en esta pasada.
// PENDIENTE: confirmar en GCD la cantidad exacta de números de Vol. 1 y de Deathstroke Inc.; portadas de Whakoom (sin cargar: se usa placeholder);
// no se encontraron "Year One"/"Archer" ni series de 2024+ en las fuentes leídas (no se inventan).
// ============================================================
const DEATHSTROKE_SERIES = [
    // false: el cierre (#65) no pudo cotejarse en esta pasada (CBH solo muestra #1-25 por tomos); Annual #1-2 según CBH. Confirmar en GCD.
    { vol: "ds-v1", nombre: "Deathstroke the Terminator", anios: "1991-1996", alias: ["Deathstroke"], era: "post-crisis", rangos: [[1, 65]], extras: ["Annual #1", "Annual #2"], verificado: false },
    { vol: "ds-flashpoint", nombre: "Flashpoint: Deathstroke and the Curse of the Ravager", anios: "2011-2011", era: "nuevos-52", rangos: [[1, 3]], verificado: true },
    { vol: "ds-v2", nombre: "Deathstroke Vol. 2", anios: "2011-2013", era: "nuevos-52", rangos: [[1, 20]], extras: ["#0"], verificado: true },
    { vol: "ds-v3", nombre: "Deathstroke Vol. 3", anios: "2014-2016", era: "nuevos-52", rangos: [[1, 20]], extras: ["Annual #1", "Annual #2"], verificado: true },
    { vol: "ds-v4", nombre: "Deathstroke Vol. 4 (Rebirth)", anios: "2016-2020", era: "renacimiento", rangos: [[1, 50]], extras: ["Rebirth #1", "Annual #1"], verificado: true },
    // false: Fandom da 2021-2023 y #1-15; confirmar fechas y números en GCD.
    { vol: "ds-inc", nombre: "Deathstroke Inc.", anios: "2021-2023", era: "infinite-frontier", rangos: [[1, 15]], verificado: false },
    // false: one-shot sin número (2009); confirmado solo por Comic Book Herald.
    { vol: "ds-especiales", nombre: "Deathstroke (especiales):", anios: "2009-2009", era: "post-crisis", extras: ["Faces of Evil: Deathstroke #1"], verificado: false },
];
const DEATHSTROKE_ENTRADAS = construirEntradasRun(DEATHSTROKE_SERIES, "deathstroke-run-usa");
poblarBotonesVolumenRun("deathstroke-run-usa", DEATHSTROKE_SERIES);
