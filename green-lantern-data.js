// ============================================================
// GREEN LANTERN (HAL JORDAN Y CORPS) - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const GREEN_LANTERN_SERIES = [
];
const GREEN_LANTERN_ENTRADAS = construirEntradasRun(GREEN_LANTERN_SERIES, "green-lantern-run-usa");
poblarBotonesVolumenRun("green-lantern-run-usa", GREEN_LANTERN_SERIES);
