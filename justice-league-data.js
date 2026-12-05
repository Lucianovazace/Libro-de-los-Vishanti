// ============================================================
// JUSTICE LEAGUE - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const JUSTICE_LEAGUE_SERIES = [
];
const JUSTICE_LEAGUE_ENTRADAS = construirEntradasRun(JUSTICE_LEAGUE_SERIES, "justice-league-run-usa");
poblarBotonesVolumenRun("justice-league-run-usa", JUSTICE_LEAGUE_SERIES);
