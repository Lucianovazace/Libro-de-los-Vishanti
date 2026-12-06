// ============================================================
// JOKER - RUN COMPLETO EN USA. Usa construirEntradasRun() de flash-data.js (cargar después). Formato y reglas de sincronización con tomos de DC Argentina: ver encabezado de flash-data.js.
// Serie: { vol, nombre, anios ("1987-2009"), alias?, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// CRITERIO: solo series/minis/one-shots numerados donde el Joker es protagonista y de continuidad principal.
// Fuera (ya están en otros runs o no son continuidad principal): Batman: Three Jokers (batman-data), Joker/Harley: Criminal Sanity y Harley Loves Joker (harley-quinn-data),
// DC K.O.: The Joker vs. Red Hood (red-hood-data), Suicide Squad: Get Joker! (suicide-squad-data), Batman: The Joker War y Joker War Zone (evento: números de Batman/Detective, no se duplican),
// Batman & The Joker: The Deadly Duo, Generation Joker, Batman: The Smile Killer, One Operation Joker (manga), Joker (2008, novela gráfica de Azzarello/Bermejo, fuera de continuidad),
// Joker's Asylum de otros villanos (Penguin, Poison Ivy, etc.), Joker: The World (2024, sin confirmar si es Black Label).
// PENDIENTE: revisar contra GCD posibles one-shots/minis de 2023-2026 (no encontrados en las fuentes consultadas) y las portadas de Whakoom.
// Fuentes: Wikipedia "The Joker (comic book)", DCUGuide, tomos de DC Argentina (RECOPILA_DC).
const JOKER_SERIES = [
    // #10 inédito de la serie original, publicado recién en 2019 (Wikipedia: infobox "10 issues"); se deja false por ese detalle.
    { vol: "jk-v1", nombre: "The Joker Vol. 1", anios: "1975-1976", era: "pre-crisis", rangos: [[1, 9]], extras: ["#10"], verificado: false },
    { vol: "jk-devils-advocate", nombre: "Joker: Devil's Advocate", anios: "1996-1996", era: "post-crisis", numeros: [1], verificado: true },
    { vol: "jk-last-laugh", nombre: "Joker: Last Laugh", anios: "2001-2002", era: "post-crisis", rangos: [[1, 6]], verificado: true },
    { vol: "jk-last-laugh-sf", nombre: "Joker: Last Laugh Secret Files and Origins", anios: "2001-2001", era: "post-crisis", numeros: [1], verificado: true },
    // false: Joker's Asylum es una antología de one-shots con el Joker de anfitrión; solo se carga el suyo (año 2008 según el Contiene del tomo argentino).
    { vol: "jk-asylum", nombre: "The Joker's Asylum: The Joker", anios: "2008-2008", era: "post-crisis", numeros: [1], verificado: false },
    { vol: "jk-yotv", nombre: "Joker: Year of the Villain", anios: "2019-2019", era: "renacimiento", numeros: [1], verificado: true },
    // false: DC Black Label (continuidad aparte); se incluye porque el proyecto lo pidió.
    { vol: "jk-killer-smile", nombre: "Joker: Killer Smile", anios: "2019-2020", era: "renacimiento", rangos: [[1, 3]], verificado: false },
    { vol: "jk-80th", nombre: "The Joker 80th Anniversary 100-Page Super Spectacular", anios: "2020-2020", era: "renacimiento", numeros: [1], verificado: true },
    // false: Wikipedia da 15 números en el texto pero "16 and 1 Annual" en el infobox (¿#0?); los tomos citan #1-15 y Annual #1.
    { vol: "jk-v2", nombre: "The Joker Vol. 2", anios: "2021-2022", era: "infinite-frontier", rangos: [[1, 15]], extras: ["Annual #1"], verificado: false },
    // false: cantidad de números (12) no figura en las fuentes consultadas; confirmar contra GCD. Debut oct. 2022 (límite Infinite Frontier / Dawn of DC).
    { vol: "jk-mwsl", nombre: "Joker: The Man Who Stopped Laughing", anios: "2022-2023", era: "infinite-frontier", rangos: [[1, 12]], verificado: false },
];
const JOKER_ENTRADAS = construirEntradasRun(JOKER_SERIES, "joker-run-usa");
poblarBotonesVolumenRun("joker-run-usa", JOKER_SERIES);
