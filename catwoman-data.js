// ============================================================
// CATWOMAN - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const CATWOMAN_SERIES = [
];
const CATWOMAN_ENTRADAS = construirEntradasRun(CATWOMAN_SERIES, "catwoman-run-usa");
poblarBotonesVolumenRun("catwoman-run-usa", CATWOMAN_SERIES);
