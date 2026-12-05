// ============================================================
// BATMAN - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const BATMAN_SERIES = [
];
const BATMAN_ENTRADAS = construirEntradasRun(BATMAN_SERIES, "batman-run-usa");
poblarBotonesVolumenRun("batman-run-usa", BATMAN_SERIES);
