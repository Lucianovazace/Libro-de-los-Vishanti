// ============================================================
// SUICIDE SQUAD - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios ("1987-2009"), alias?, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const SUICIDE_SQUAD_SERIES = [
];
const SUICIDE_SQUAD_ENTRADAS = construirEntradasRun(SUICIDE_SQUAD_SERIES, "suicide-squad-run-usa");
poblarBotonesVolumenRun("suicide-squad-run-usa", SUICIDE_SQUAD_SERIES);
