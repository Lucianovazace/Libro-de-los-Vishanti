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
// Portadas reales de Whakoom (ediciones USA), extraídas de las páginas /todos de cada volumen (dic. 2026).
// Valor = ruta dentro de https://i1.whakoom.com/large/ (sin .jpg).
const JOKER_PORTADAS = {
    "jk-v1": {"#1":"19/08/8b6898a32daf47cd918ff7684f856604","#2":"1b/23/23660ef1c2ad42ed83bac9c4889b5269","#3":"0d/35/5d5616f9757741a59f98365cfd911691","#4":"0e/3c/7ff4a793c8bf4bfc8fb15b3bc371b796","#5":"0c/04/51b1add554a1433cbeea2c9d8850dad1","#6":"39/35/1be70ec1a459496a9fe23aa25fc9d199","#7":"2d/21/226374b1ae834683a4b85fb24bf6f426","#8":"0a/12/35333fd09d384a8192df4754f2988ea4","#9":"37/36/a310efccadc149bc967295a13eb68588"},
    "jk-last-laugh": {"#1":"35/25/a4ec585b3e66475ba730071c845fb968","#2":"2c/00/65b9be37512a4c338dbc081cebb5ea71","#3":"3e/39/a570768937294bc6a0f7942c8a0f29ef","#4":"02/16/ab4e4a3ceefe49bba5455f0e143791b3","#5":"1d/0e/32752b288d9a4b93af3f797ee9934538","#6":"0a/16/c48efd6b594b42f99cb9773eec999fc7"},
    "jk-killer-smile": {"#1":"06/38/4a7f11c4be2c4b258b14d9d2abc616da","#2":"0e/16/ed8129740b084ca7ac87493d0d5d2ab2","#3":"02/10/9eeea36c287843b4b99f60621110ada7"},
    "jk-v2": {"#1":"06/28/17a44949d9dd4dec8dcdc3049368646a","#2":"23/3c/7979c5a6ec12414dad74e1c462208f80","#3":"3d/05/c0ee9b7b10484d64983b7d6718ee5ce7","#4":"0a/20/efe325e8359740b0950f95726064addc","#5":"20/0a/567188f28df04a069b8fdde0897068b1","#6":"27/21/48c21dbb28b34c8ba6efa357b9ac0455","#7":"3f/22/0feb6f064cfa408983f010669e2a13ff","#8":"0d/24/ac9bd3dfc835425daa25ded6ebe0cb33","#9":"15/01/9616d10da5ca42e28b9f53a20b11f085","#10":"1d/32/e3623e4343b4476a9ef0d6cb53a25bae","#11":"22/37/17ffa4d60f55426799ffed58632aab5d","#12":"2c/33/761f6af681a44743988ef56efa0d49a6","#13":"35/0c/257711e71e034281a98fb8b70047c207","#14":"20/16/74162470b5ff43ff852e8b059c229ab4","#15":"2d/20/0779c9c75f3b4c5eb831e731eb88d0a5"},
    "jk-mwsl": {"#1":"0b/34/dd022103ff674e1b87e7346a5fc56b97","#2":"3c/1b/f38c5930a396491486d8d809041359f0","#3":"1f/33/8b4eecfda6f44ad097ccd9c7f69a6187","#4":"26/1e/59e753f5e98f4a61ad2b3e56c5193089","#5":"25/26/fb9d8a8f72ad4ffdb8da9980947ffa6b","#6":"08/2d/543162d89d2642f593473f6ccedf8f4a","#7":"25/3e/ae8615b234e8494c895968c2d482a0b7","#8":"0a/0d/ea31b831a07c481c91796abaffb32e46","#9":"29/05/3620579df1c24d40a1330e39e660b28f","#10":"37/0f/ed50519783f443c7881e42ddbc228f98","#11":"2e/10/0173a60d095b4f03945ee34878c520b4","#12":"0b/18/60cf83f1c2f14b77bcfc3661bdb398cd"}
};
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
// Portadas de Comic Vine (URL completa) para lo que Whakoom no tiene como edición USA.
Object.entries({
    "jk-devils-advocate": {"#1":"https://comicvine.gamespot.com/a/uploads/scale_large/8/84205/2888441-joker___devil_s_advocate_vol_1_1.jpg"},
    "jk-last-laugh-sf": {"#1":"https://comicvine.gamespot.com/a/uploads/scale_large/5/50638/1331877-39930_20060909225609_large.jpg"}
}).forEach(([v, m]) => { JOKER_PORTADAS[v] = Object.assign(JOKER_PORTADAS[v] || {}, m); });
// Portadas Whakoom (DC, 18/12): solo claves que faltaban.
Object.entries({
    "jk-yotv": {"#1":"17/38/9a9e8d92ef434e418dd2f28263fd3c66"},
    "jk-asylum": {"#1":"28/19/5ebf805687c640b48014cfdd4f54651a"}
}).forEach(([v, m]) => { const t = (JOKER_PORTADAS[v] = JOKER_PORTADAS[v] || {}); Object.keys(m).forEach(k => { if (!(k in t)) t[k] = m[k]; }); });
// Portadas Whakoom (DC, 18/12): solo claves que faltaban.
Object.entries({
    "jk-v2": {"Annual #1":"18/1a/af27cccbf0b5472d882dba4a770b35f9"},
    "jk-80th": {"#1":"00/26/37800720223f476eacd8ad316e379a3a"}
}).forEach(([v, m]) => { const t = (JOKER_PORTADAS[v] = JOKER_PORTADAS[v] || {}); Object.keys(m).forEach(k => { if (!(k in t)) t[k] = m[k]; }); });
JOKER_SERIES.forEach(s => { s.portadas = JOKER_PORTADAS[s.vol]; });
const JOKER_ENTRADAS = construirEntradasRun(JOKER_SERIES, "joker-run-usa");
poblarBotonesVolumenRun("joker-run-usa", JOKER_SERIES);
