// ============================================================
// HAWKMAN - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios ("1987-2009"), alias?, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const HAWKMAN_SERIES = [
];
const HAWKMAN_ENTRADAS = construirEntradasRun(HAWKMAN_SERIES, "hawkman-run-usa");
poblarBotonesVolumenRun("hawkman-run-usa", HAWKMAN_SERIES);
