// ============================================================
// SUPERMAN - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const SUPERMAN_SERIES = [
];
const SUPERMAN_ENTRADAS = construirEntradasRun(SUPERMAN_SERIES, "superman-run-usa");
poblarBotonesVolumenRun("superman-run-usa", SUPERMAN_SERIES);
