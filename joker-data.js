// ============================================================
// JOKER - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios ("1987-2009"), alias?, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const JOKER_SERIES = [
];
const JOKER_ENTRADAS = construirEntradasRun(JOKER_SERIES, "joker-run-usa");
poblarBotonesVolumenRun("joker-run-usa", JOKER_SERIES);
