// ============================================================
// BATGIRL - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const BATGIRL_SERIES = [
];
const BATGIRL_ENTRADAS = construirEntradasRun(BATGIRL_SERIES, "batgirl-run-usa");
poblarBotonesVolumenRun("batgirl-run-usa", BATGIRL_SERIES);
