// ============================================================
// MARTIAN MANHUNTER - RUN COMPLETO EN USA. Se completa por tarea programada (ver formato en flash-data.js).
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// ============================================================
const MARTIAN_MANHUNTER_SERIES = [
];
const MARTIAN_MANHUNTER_ENTRADAS = construirEntradasRun(MARTIAN_MANHUNTER_SERIES, "martian-manhunter-run-usa");
poblarBotonesVolumenRun("martian-manhunter-run-usa", MARTIAN_MANHUNTER_SERIES);
