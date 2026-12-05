// ============================================================
// TEEN TITANS - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const TEEN_TITANS_SERIES = [
];
const TEEN_TITANS_ENTRADAS = construirEntradasRun(TEEN_TITANS_SERIES, "teen-titans-run-usa");
poblarBotonesVolumenRun("teen-titans-run-usa", TEEN_TITANS_SERIES);
