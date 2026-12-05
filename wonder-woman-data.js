// ============================================================
// WONDER WOMAN - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const WONDER_WOMAN_SERIES = [
];
const WONDER_WOMAN_ENTRADAS = construirEntradasRun(WONDER_WOMAN_SERIES, "wonder-woman-run-usa");
poblarBotonesVolumenRun("wonder-woman-run-usa", WONDER_WOMAN_SERIES);
