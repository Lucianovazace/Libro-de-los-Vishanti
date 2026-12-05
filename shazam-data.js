// ============================================================
// SHAZAM (CAPTAIN MARVEL) - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const SHAZAM_SERIES = [
];
const SHAZAM_ENTRADAS = construirEntradasRun(SHAZAM_SERIES, "shazam-run-usa");
poblarBotonesVolumenRun("shazam-run-usa", SHAZAM_SERIES);
