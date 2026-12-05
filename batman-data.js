// ============================================================
// BATMAN - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
// Portadas reales de Whakoom (ediciones USA de DC). Valor = ruta dentro de https://i1.whakoom.com/large/ (sin .jpg).
const BATMAN_PORTADAS = {};
// PARTE 1: Detective Comics y Batman (run en USA a la venta al 05/12/2026). La parte 2 (otras series) se agrega aparte.
// Numeración según Wikipedia ("Detective Comics", "Batman (comic book)", "Dawn of DC"), DC Wiki y fichas de dc.com.
// Cortes de era: pre/post-crisis en Batman #400/#401 y Detective #567/#568 (nov. 1986; criterio editorial propio);
// Infinite Frontier en Batman #106 y Detective #1034 (marzo 2021); Dawn of DC en Batman #135 (mayo 2023).
// Detective no llevó la marca Dawn of DC: se corta por calendario en #1068 (enero 2023).
// "alias": nombre con el que aparecen en los "Contiene" de los tomos (para marcar "Lo tengo").
const BATMAN_SERIES = [
    // #882-933 no existen: la numeración legacy retoma en #934 (2016). #1115 a la venta el 18/11/2026.
    { vol: "bm-detective-v1", nombre: "Detective Comics Vol. 1", alias: ["Detective Comics"], anios: "1939-2011, 2016-actualidad", era: "pre-crisis", rangos: [[27, 567], [568, 881, "post-crisis"], [934, 1033, "renacimiento"], [1034, 1067, "infinite-frontier"], [1068, 1115, "dawn-of-dc"]], extras: [["#0", "post-crisis"], ["#1,000,000", "post-crisis"], ["Annual #1", "post-crisis"], ["Annual #2", "post-crisis"], ["Annual #3", "post-crisis"], ["Annual #4", "post-crisis"], ["Annual #5", "post-crisis"], ["Annual #6", "post-crisis"], ["Annual #7", "post-crisis"], ["Annual #8", "post-crisis"], ["Annual #9", "post-crisis"], ["Annual #10", "post-crisis"], ["Annual #11", "post-crisis"], ["Annual #12", "post-crisis"], ["Annual #1 (2018)", "renacimiento"], ["Annual #2 (2019)", "renacimiento"], ["Annual #3 (2020)", "renacimiento"], ["2021 Annual #1", "infinite-frontier"], ["2022 Annual #1", "infinite-frontier"], ["2025 Annual #1", "dawn-of-dc"], ["2026 Annual #1", "dawn-of-dc"]], verificado: true },
    { vol: "bm-detective-v2", nombre: "Detective Comics Vol. 2 (Nuevos 52)", anios: "2011-2016", era: "nuevos-52", rangos: [[1, 52]], extras: ["#0", "#23.1 (Poison Ivy)", "#23.2 (Harley Quinn)", "#23.3 (Scarecrow)", "#23.4 (Man-Bat)", "Annual #1", "Annual #2", "Annual #3", "Futures End #1"], verificado: true },
    // Annual #1-10: hasta 1986 (pre-crisis); #11-28: post-crisis.
    { vol: "bm-batman-v1", nombre: "Batman Vol. 1", alias: ["Batman"], anios: "1940-2011", era: "pre-crisis", rangos: [[1, 400], [401, 713, "post-crisis"]], extras: [["#0", "post-crisis"], ["#1,000,000", "post-crisis"], "Annual #1", "Annual #2", "Annual #3", "Annual #4", "Annual #5", "Annual #6", "Annual #7", "Annual #8", "Annual #9", "Annual #10", ["Annual #11", "post-crisis"], ["Annual #12", "post-crisis"], ["Annual #13", "post-crisis"], ["Annual #14", "post-crisis"], ["Annual #15", "post-crisis"], ["Annual #16", "post-crisis"], ["Annual #17", "post-crisis"], ["Annual #18", "post-crisis"], ["Annual #19", "post-crisis"], ["Annual #20", "post-crisis"], ["Annual #21", "post-crisis"], ["Annual #22", "post-crisis"], ["Annual #23", "post-crisis"], ["Annual #24", "post-crisis"], ["Annual #25", "post-crisis"], ["Annual #26", "post-crisis"], ["Annual #27", "post-crisis"], ["Annual #28", "post-crisis"]], verificado: true },
    { vol: "bm-batman-v2", nombre: "Batman Vol. 2 (Nuevos 52)", anios: "2011-2016", era: "nuevos-52", rangos: [[1, 52]], extras: ["#0", "#23.1 (The Joker)", "#23.2 (The Riddler)", "#23.3 (The Penguin)", "#23.4 (Bane)", "Annual #1", "Annual #2", "Annual #3", "Annual #4", "Futures End #1"], verificado: true },
    { vol: "bm-batman-v3", nombre: "Batman Vol. 3 (Rebirth)", anios: "2016-2026", era: "renacimiento", rangos: [[1, 105], [106, 134, "infinite-frontier"], [135, 163, "dawn-of-dc"]], extras: ["Rebirth #1", "Annual #1", "Annual #2", "Annual #3", "Annual #4", "Annual #5", ["2021 Annual #1", "infinite-frontier"], ["2022 Annual #1", "infinite-frontier"]], verificado: true },
    // #16 a la venta el 02/12/2026.
    { vol: "bm-batman-v4", nombre: "Batman Vol. 4 (2025)", anios: "2025-actualidad", era: "dawn-of-dc", rangos: [[1, 16]], extras: ["2026 Annual #1"], verificado: true },
];
BATMAN_SERIES.forEach(s => { s.portadas = BATMAN_PORTADAS[s.vol]; });
const BATMAN_ENTRADAS = construirEntradasRun(BATMAN_SERIES, "batman-run-usa");
poblarBotonesVolumenRun("batman-run-usa", BATMAN_SERIES);
