// ============================================================
// HARLEY QUINN - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const HARLEY_QUINN_SERIES = [
];
const HARLEY_QUINN_ENTRADAS = construirEntradasRun(HARLEY_QUINN_SERIES, "harley-quinn-run-usa");
poblarBotonesVolumenRun("harley-quinn-run-usa", HARLEY_QUINN_SERIES);
