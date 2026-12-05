// ============================================================
// ROBIN - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const ROBIN_SERIES = [
];
const ROBIN_ENTRADAS = construirEntradasRun(ROBIN_SERIES, "robin-run-usa");
poblarBotonesVolumenRun("robin-run-usa", ROBIN_SERIES);
