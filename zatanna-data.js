// ============================================================
// ZATANNA - RUN COMPLETO EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Orden de publicación. No se duplica lo cargado en otros runs: "Black Canary and Zatanna: Bloodspell" y
// "Knight Terrors: Zatanna" (eventos-dc-data.js), "DC K.O.: Harley Quinn vs. Zatanna" (harley-quinn-data.js),
// "Hawkman Vol. 1 #4" (hawkman-data.js), "Green Lantern Vol. 2 #42" (green-lantern-data.js), Detective Comics y
// Justice League of America (batman-data.js / justice-league-data.js).
// De otras series solo historias propias de Zatanna que no estaban en ningún run: The Atom #19 (Zatanna's Search)
// y los complementos de Adventure Comics y World's Finest.
// Existencia y portadas: Whakoom (dic. 2026). Lo anunciado y no publicado (Zatanna 2026 #9 en adelante) no se carga.
// ============================================================
const ZATANNA_PORTADAS = {
    "zat-atom": {"#19":"03/0b/de5c7d8238f84cebbbe8e7c4bfbf158e"},
    "zat-adventure": {"#413":"04/27/31be587c615d40a7aadc265ec22c69bb","#414":"05/37/8f908b00cbfd448aacdeec0138f9edfb","#415":"34/02/1492d79ff4804555becb95acad5e4eec"},
    "zat-worlds": {"#274":"10/0c/d0a5915c1e6043d8b345304a86f33284","#275":"04/17/cec8c781171643f5b74b5a685c568d0d","#276":"3e/35/c78eb644cb994adcb5e257e9517eeb56","#277":"09/1b/602ddfd4c29a4d37aaa6aec89ea2153e","#278":"06/36/c5a9fa0c1ce24755af4ebf992383f7fa"},
    "zat-special": {"#1":"13/3d/767535283feb4a469275f020129d1103"},
    "zat-v93": {"#1":"18/00/5743e8a5978c4bed93c0fe27c0013578","#2":"2d/1d/7245758480f944f9b96c229c8dd52600","#3":"3e/2e/e68c09a1199549c3849d11fad1cadbdf","#4":"23/07/b9ca97ea6b604d33bafccc34d7f49c9e"},
    "zat-everyday": {"#1":"2c/03/1f7a5278024d4139a63478f4e83ed55f"},
    "zat-seven": {"#1":"1a/0d/a22040af9e594f4d8fbe32710f88f0d3","#2":"3c/14/f314a343ed344d43b78e5859453c3d02","#3":"29/1c/8b6647cc3ec448fe933e1dd8f5b96ade","#4":"20/11/be40307917e8492781fbbaa9cff946a6"},
    "zat-v2010": {"#1":"1b/0b/65b09a5d4cb144478f1c03cb02d9c229","#2":"19/35/4fa3227b223046b3b93593663aa8a372","#3":"3c/11/d5432b304f8548449a65d90cb14b7532","#4":"18/24/b46989fbca944dd6ac5ba3e99cefc3f7","#5":"34/2c/b18893e23ce54b9486fe76fb585e9474","#6":"2b/15/0ab655809392457480227ea675459167","#7":"03/13/a5ce62fd0e244382a84247b2d2ebfc21","#8":"23/16/9138449f4f9a450f956a0a513bcb3839","#9":"08/0e/d5701147291a4a3899257780abc58cae","#10":"0c/36/c8cc0c77b1c04dc0891d88fea4e7de19","#11":"2d/08/c3fc03844fc744428cb225bc7cac3675","#12":"29/3d/f948abf513764ebbb10a1bcd2155054e","#13":"1d/3d/58d282ba9e01422ea16918844b191769","#14":"16/11/03e269c7846b4a7585da7b20543953d8","#15":"3d/33/16da40e9e7ed4416be0a966cc8c25272","#16":"1f/06/0080cc5844994d01a2a0f6e3688563c7"},
    "zat-mystik": {"#1":"20/0f/cd2aa5fbaca14c32a45326f61686b364","#2":"35/32/0d31c3d5c00c4b42a4fb879615b7b8ab","#3":"38/0f/09adc86c855c4214b1359a0e653639b0"},
    "zat-hos": {"#1":"1e/11/6d7925e7e5244ce1bfd1ac0d30ecadba"},
    "zat-jewel": {"#1":"03/0c/50e1ea398ecd41b1bd9c6b5415634f3e"},
    "zat-ripper": {"#1":"02/0e/9c0d67946def43938d875473923dc39b","#2":"30/34/7167b5d3b52e4327b4232d695035ff5d","#3":"34/19/959c8fd1707e4198957f2e9de420e835","#4":"00/07/c685d0f5d3064357a318297afeb39b1b"},
    "zat-bring": {"#1":"0b/3e/7e6042f4ec35432ab604e0cf8ff736ac","#2":"12/21/1c0b5794bbb14221b573af2c25339d9d","#3":"34/35/bb622c73c55f435c8de5a864712bf513","#4":"33/24/4c4b9c101a164d2a91a9f9fd97f72314","#5":"2b/12/89f016371c014f6f9968ea2d36f12674"},
    "zat-v2025": {"#1":"13/0c/83da6d29a2de44eb81c44b0b2379f173","#2":"1a/11/cb9524f453394674bfef69b1b2cc8fb2","#3":"1d/3d/24cd74a2558e437d97f02d9eb4bfd9c8","#4":"0d/3f/24a6d36b31e34d7bbfda23bdfb1b77b2","#5":"18/11/32f8572d65d64c66a0f9dc788b493295","#6":"1a/1e/55858d522794432abba3e56f6dc0084f"},
    "zat-v2026": {"#1":"14/16/1d952e63ba75431a9e342ffd772f794c","#2":"27/1c/a9033ffc580c4309907070fb4f277fc7","#3":"02/24/74369f901c5845fe9e0a1ffd5ab2ef38","#4":"3d/25/0fa4c478155a4113a842735cf06e81a2","#5":"38/1c/3e625311a9df406cb4d1bd7faeaebecf","#6":"36/3f/fcca397f04f44facbdbbea0cc0627bca","#7":"1f/25/417de975ad07441783c2c5c66f843c58","#8":"02/3e/218c2adeea3c4d9e987382ec02ef5a05"},
};
const ZATANNA_SERIES = [
    { vol: "zat-atom", nombre: "The Atom", anios: "1965", era: "pre-crisis", rangos: [[19, 19]], soloNombre: true, alias: ["DC K.O.: Harley Quinn vs. Zatanna"], verificado: true },
    { vol: "zat-adventure", nombre: "Adventure Comics (Zatanna)", anios: "1971", era: "pre-crisis", rangos: [[413, 415]], soloNombre: true, verificado: true },
    { vol: "zat-worlds", nombre: "World's Finest Comics (Zatanna)", anios: "1981-1982", era: "pre-crisis", rangos: [[274, 278]], soloNombre: true, verificado: true },
    { vol: "zat-special", nombre: "Zatanna Special", anios: "1987", era: "post-crisis", rangos: [[1, 1]], alias: ["Zatanna Special"], verificado: true },
    { vol: "zat-v93", nombre: "Zatanna (1993)", anios: "1993", era: "post-crisis", rangos: [[1, 4]], alias: ["Zatanna Vol. 1"], verificado: true },
    { vol: "zat-everyday", nombre: "Zatanna: Everyday Magic", anios: "2003", era: "post-crisis", rangos: [[1, 1]], unico: true, verificado: true },
    { vol: "zat-seven", nombre: "Seven Soldiers: Zatanna", anios: "2005", era: "post-crisis", rangos: [[1, 4]], verificado: true },
    { vol: "zat-v2010", nombre: "Zatanna (2010)", anios: "2010-2011", era: "post-crisis", rangos: [[1, 16]], alias: ["Zatanna Vol. 2"], verificado: true },
    { vol: "zat-mystik", nombre: "Mystik U", anios: "2017-2018", era: "renacimiento", rangos: [[1, 3]], verificado: true },
    { vol: "zat-hos", nombre: "Zatanna and the House of Secrets", anios: "2020", era: "renacimiento", rangos: [[1, 1]], unico: true, verificado: true },
    { vol: "zat-jewel", nombre: "Zatanna: The Jewel of Gravesend", anios: "2022", era: "infinite-frontier", rangos: [[1, 1]], unico: true, verificado: true },
    { vol: "zat-ripper", nombre: "Zatanna & the Ripper", anios: "2023-2024", era: "dawn-of-dc", rangos: [[1, 4]], verificado: true },
    { vol: "zat-bring", nombre: "Zatanna: Bring Down the House", anios: "2024", era: "dawn-of-dc", rangos: [[1, 5]], verificado: true },
    { vol: "zat-v2025", nombre: "Zatanna (2025)", anios: "2025", era: "dawn-of-dc", rangos: [[1, 6]], alias: ["Zatanna Vol. 3"], verificado: true },
    { vol: "zat-v2026", nombre: "Zatanna (2026)", anios: "2026-actualidad", era: "dawn-of-dc", rangos: [[1, 8]], alias: ["Zatanna Vol. 4"], verificado: true },
];
// El alias "DC K.O.: Harley Quinn vs. Zatanna" (en The Atom, que no tiene #1) evita que el Contiene de DC K.O. #5
// marque el #1 de alguna serie "Zatanna".
ZATANNA_SERIES.forEach(s => { s.portadas = ZATANNA_PORTADAS[s.vol]; });
const ZATANNA_ENTRADAS = construirEntradasRun(ZATANNA_SERIES, "zatanna-run-usa");
poblarBotonesVolumenRun("zatanna-run-usa", ZATANNA_SERIES);
