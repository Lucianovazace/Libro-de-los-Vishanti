// ============================================================
// AQUAMAN - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const AQUAMAN_SERIES = [
];
const AQUAMAN_ENTRADAS = construirEntradasRun(AQUAMAN_SERIES, "aquaman-run-usa");
poblarBotonesVolumenRun("aquaman-run-usa", AQUAMAN_SERIES);
