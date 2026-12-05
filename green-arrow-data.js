// ============================================================
// GREEN ARROW - RUN COMPLETO EN USA (Oliver Queen). Usa construirEntradasRun() de flash-data.js (cargar después).
// Rangos según Wikipedia "Green Arrow (comic book)" (dic. 2026). Ver reglas de formato en flash-data.js.
// ============================================================
const GREEN_ARROW_SERIES = [
    { vol: "ga-more-fun", nombre: "More Fun Comics", anios: "1941-1946", era: "pre-crisis", rangos: [[73, 107]], verificado: false },
    { vol: "ga-adventure", nombre: "Adventure Comics (Green Arrow)", anios: "1946-1960", era: "pre-crisis", rangos: [[103, 269]], verificado: false },
    { vol: "ga-brave-bold", nombre: "The Brave and the Bold", anios: "1969", era: "pre-crisis", numeros: [85], verificado: false },
    { vol: "ga-gl-ga", nombre: "Green Lantern / Green Arrow (GL Vol. 2)", anios: "1970-1972", era: "pre-crisis", rangos: [[76, 89]], verificado: false },
    { vol: "ga-v1", nombre: "Green Arrow Vol. 1 (miniserie)", anios: "1983", era: "pre-crisis", rangos: [[1, 4]], verificado: true },
    { vol: "ga-longbow", nombre: "Green Arrow: The Longbow Hunters", anios: "1987", era: "post-crisis", rangos: [[1, 3]], verificado: true },
    { vol: "ga-v2", nombre: "Green Arrow Vol. 2", anios: "1988-1998", era: "post-crisis", rangos: [[1, 137]], extras: ["#0"].concat(Array.from({ length: 7 }, (_, i) => "Annual #" + (i + 1))), verificado: false },
    { vol: "ga-wonder-year", nombre: "Green Arrow: The Wonder Year", anios: "1993", era: "post-crisis", rangos: [[1, 4]], verificado: false },
    { vol: "ga-v3", nombre: "Green Arrow Vol. 3", anios: "2001-2007", era: "post-crisis", rangos: [[1, 75]], verificado: true },
    { vol: "ga-year-one", nombre: "Green Arrow: Year One", anios: "2007", era: "post-crisis", rangos: [[1, 6]], verificado: true },
    { vol: "ga-black-canary", nombre: "Green Arrow/Black Canary", anios: "2007-2010", era: "post-crisis", rangos: [[1, 30]], extras: ["Wedding Special #1", "Secret Files #1"], verificado: false },
    { vol: "ga-v4", nombre: "Green Arrow Vol. 4", anios: "2010-2011", era: "post-crisis", rangos: [[1, 15]], verificado: true },
    { vol: "ga-v5", nombre: "Green Arrow Vol. 5 (Nuevos 52)", anios: "2011-2016", era: "nuevos-52", rangos: [[1, 52]], extras: ["#0", "#23.1", "Annual #1", "Annual #2"], verificado: true },
    { vol: "ga-v6", nombre: "Green Arrow Vol. 6 (Rebirth)", anios: "2016-2019", era: "renacimiento", rangos: [[1, 50]], extras: ["Rebirth #1", "Annual #1"], verificado: true },
    { vol: "ga-v7", nombre: "Green Arrow Vol. 7 (Dawn of DC)", anios: "2023-2024", era: "dawn-of-dc", rangos: [[1, 12]], verificado: true },
];
const GREEN_ARROW_ENTRADAS = construirEntradasRun(GREEN_ARROW_SERIES, "green-arrow-run-usa");
