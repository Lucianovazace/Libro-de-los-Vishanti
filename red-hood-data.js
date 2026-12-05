// ============================================================
// RED HOOD (JASON TODD) - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const RED_HOOD_SERIES = [
];
const RED_HOOD_ENTRADAS = construirEntradasRun(RED_HOOD_SERIES, "red-hood-run-usa");
poblarBotonesVolumenRun("red-hood-run-usa", RED_HOOD_SERIES);
