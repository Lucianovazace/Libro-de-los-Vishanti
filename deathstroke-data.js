// ============================================================
// DEATHSTROKE - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios ("1987-2009"), alias?, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const DEATHSTROKE_SERIES = [
];
const DEATHSTROKE_ENTRADAS = construirEntradasRun(DEATHSTROKE_SERIES, "deathstroke-run-usa");
poblarBotonesVolumenRun("deathstroke-run-usa", DEATHSTROKE_SERIES);
