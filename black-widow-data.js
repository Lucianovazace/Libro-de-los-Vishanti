// ============================================================
// BLACK WIDOW (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / shang-chi-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "bw-"; constantes: BLACK_WIDOW_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// Natasha Romanoff. Web of Black Widow #1-5 (2019-20) ya está cargado en eventos-marvel-data.js (no se duplica). Orden por año de publicación. Los años de Vol. 1, Breakdown, Pale Little Spider, Vol. 3, Deadly Origin, Marvel Girls y los one-shots de 2018-2021 salen de memoria del editor (Whakoom no los muestra): verificado:false donde corresponde.
// Whakoom llama Vol. 3 a la miniserie de Morgan (2004-05); RECOPILA_MARVEL la cita como "Black Widow Vol. 2": queda como alias.
// Black Widow & Hawkeye (2024) #1-4 va aquí (Hawkeye lo menciona en hawkeye-data.js). No hay serie 2025 en Whakoom.
// Apariciones previas (Amazing Adventures, Daredevil, etc.) ya están en otros runs o no son propias.
// ============================================================
const BLACK_WIDOW_PORTADAS = {
    "bw-ab": {"#1":"1e/27/0edb05bf4fc348478ab758863cbb16d2"},
    "bw-v1": {"#1":"36/13/9ca3fc1d89ba46baa076736795dfd3ce","#2":"18/00/defe509493784363b252bddf0e1b3674","#3":"37/0a/c2b72a236e8a4f118eee026056fcd562"},
    "bw-bd": {"#1":"3e/2d/1752f7c1bbba4591a3d2ad5152f21d9a","#2":"36/1e/b6b4cccd9da048edbcf215500600486e","#3":"18/3e/7b31ffa611344bc3a7fb679c24ad9b10"},
    "bw-pls": {"#1":"00/2d/8882168e2bd24b8bad0f09373c29267d","#2":"0b/33/231915effe9e458183917b9b9489c512","#3":"39/02/664bc4752bda47128064c8b07f3de0bf"},
    "bw-v3": {"#1":"13/10/87f1686d0a4d4610afd5ed7d43f98eb8","#2":"3f/0e/b1c7f3e843aa4730942582b2d3472643","#3":"38/2d/44f264e7d3c64fbe8bbc14bb506af1e7","#4":"31/28/85a728a9279145549264583f858873cc","#5":"19/26/7d8703a5da9445c5b0bdff2159662843","#6":"15/1e/ea5da12a7297454a9ed329e408b1d14d"},
    "bw-do": {"#1":"2a/01/17dbb6e556b8458aa18646081db7acbf","#2":"30/3b/8df0b00e7dcc40cb8fdbdd3078c747b6","#3":"1e/1f/fd3f7ab605a0464ea90d7a33e45e3e07","#4":"14/07/bc0a5c20a70b4bd4bab0ae35dcb97602"},
    "bw-v4": {"#1":"18/32/e0d82f62e6674d3e8eabe02a1f89e234","#2":"38/32/89cb0c4217784b2286bbf913bc1ad1c7","#3":"3c/1f/fccd617593284897aeae4d8ab489b284","#4":"3d/32/558e46f7b1f940abbec1f54c443658fd","#5":"1c/1f/e9ac5225704d4de4bfc0b1ec25e1723e","#6":"3c/38/c6309a29b61345baabf3dd8f6b21f04c","#7":"16/31/9a8604e953db488e93e141c6632bdc1a","#8":"14/2e/1db10c47b99a497aa7d7f7b81f173183"},
    "bw-mg": {"#1":"2f/17/e0e29920f91f47028a1ebb3b3456356a","#2":"03/0b/321d50291a994140a93b36b29c78b747","#3":"20/3c/d973b922041848eb838ec58a2a30f96d","#4":"26/1b/9035fc4cc97c49cfb792ef91f7b978c9"},
    "bw-v5": {"#1":"12/2e/8b3ae685d806415e8e7b68297fa11889","#2":"26/11/5535b0a6950a46749fb667231941ef8f","#3":"21/2a/ee7f3d500e73406f878b49bf8961bf9e","#4":"01/3d/29689b551fb644dab3da50b3346713d2","#5":"14/30/6ab7c8e8d58c4c14a3c9415c722891ae","#6":"0e/02/184b286403ef47feba30eddb4275566b","#7":"09/14/a821649f04ce4bcea3e0e45ba15da83a","#8":"1d/00/6c84d7a4dfae46f290d161001f995501","#9":"2e/27/12902e9b294046cf82c910e57fbb8f89","#10":"25/18/011d1eb57922486a8798ebb72685ab08","#11":"16/14/559dccf322044e12b49321c103a792e1","#12":"38/15/80dbd54268fb4ad7aec57ce8a7fa6e8b","#13":"01/3d/50518127c4f349508f3e00b5d289d709","#14":"2b/31/ed0f1442a4ef4e268f600a389c9b62df","#15":"05/28/0d82cdc076094cfaa7950453258ab534","#16":"30/05/fdb3fe177cfc445096474b5ddc543810","#17":"02/12/4032fa8e55e14dbbaf6bb44ccbe60ed4","#18":"25/2a/6c255d1209264d5387183cf4feadc8c1","#19":"0f/38/6f91248104eb4f72899f82e6b737b421","#20":"3d/2a/609168b77fd9400cab627c3e6baa68a7"},
    "bw-v6": {"#1":"06/05/248c1969812847489503ac60c0a14a08","#2":"03/0b/60cee5aade524e99923c63375e7489ef","#3":"13/3d/a52d2b2a54f947e9a4e2cc50681ee3d2","#4":"3e/1b/1cf4b2996fd04abf8639392942afbe68","#5":"11/19/2e392e4194df4e5f8808e8a4a4fbecf6","#6":"0b/01/5e6801a92dad4ffcb992c21899b4c00a","#7":"0e/2e/11c11af8fb374bb1901944b82753377a","#8":"3a/34/f084dc1c34134b6fb927445bc4d3089b","#9":"09/03/6bda039516f34f7fa67b0fd954953fd4","#10":"26/33/1c3f8e4fa7334211885251a6c29f51f6","#11":"0e/0f/afc3b937d43d46f3813ac7cf875032f0","#12":"0a/1b/4c9ca6046ac04194acedd2405379af89"},
    "bw-ic": {"#1":"27/08/11fe2488eafc4d03956d5a7022646659"},
    "bw-pre": {"#1":"19/21/95c629cf0cd54e9ebbb08dbfe035a089","#2":"2c/14/670c02beb73846e3aceba151d321ceef"},
    "bw-v7": {"#1":"2b/22/f84e810720a14d219672c34b6e8dce7a","#2":"3b/30/eb9a34fca1e74c33aa7beadef95d2030","#3":"29/29/a2a457f655314c489668e8873050a282","#4":"11/3d/e28a77100abc4e70bcfce592d5bb070a","#5":"3e/3e/684a28d3eefe47599e3ba1c68115c3ba","#6":"2b/32/a00d64ca4d3142ab9d48b1cc6ccbd98f","#7":"21/0d/47d435eff5f540f58d5e9a0a9db2e4a8","#8":"02/29/bbfe149695474827b77efd92fb4f3619","#9":"1f/19/253a53b760554f61a30d4d147ba85167","#10":"1c/27/89a9ac4c19a04f0c939f15aa8804d803","#11":"21/26/f31f179f3a4d4a8ea9ba0969d172cc1d","#12":"37/37/f88e616e8f694ce381a06c9fbd4962b3","#13":"38/30/7a06eb1be9f041029d8dc164b9ecb959","#14":"11/0c/ad5dda67888546eeaec86bb69a51204c","#15":"10/0e/a3e61e67890d4dcb9e3c72d354032862"},
    "bw-ws": {"#1":"17/30/eca303cb8ce1427491a358a3ea4f628d"},
    "bw-av": {"#1":"26/1c/b3a3e2fa835344379240f13072b7fca2"},
    "bw-wl": {"#1":"1f/11/c45e651f8b0e429ba45ca77f6b14fcd6"},
    "bw-hk": {"#1":"35/19/d71795cd686b43f782f70e6727ff1960","#2":"36/28/a1262f88f1f94d4fbd3107ab6371bade","#3":"29/24/e2a5d30510a044ac8a4207b65fd8ba7b","#4":"26/0a/2087b52da5414db88b351181e7f0e204"}
};
const BLACK_WIDOW_SERIES = [
    {"vol":"bw-ab","nombre":"Daredevil/Black Widow: Abattoir","anios":"1993","era":"marvel-edad-moderna-1","rangos":[],"extras":["#1"],"unico":true,"verificado":false,"alias":["Daredevil/Black Widow"],"estricto":true},
    {"vol":"bw-v1","nombre":"Black Widow Vol. 1","anios":"1999","era":"marvel-edad-moderna-1","rangos":[[1,3]],"verificado":false,"alias":["Black Widow"],"estricto":true},
    {"vol":"bw-bd","nombre":"Black Widow: Breakdown","anios":"2001","era":"marvel-edad-moderna-2","rangos":[[1,3]],"verificado":false,"estricto":true},
    {"vol":"bw-pls","nombre":"Black Widow: Pale Little Spider","anios":"2002","era":"marvel-edad-moderna-2","rangos":[[1,3]],"verificado":false,"estricto":true},
    {"vol":"bw-v3","nombre":"Black Widow Vol. 3","anios":"2004-2005","era":"marvel-edad-moderna-2","rangos":[[1,6]],"verificado":false,"alias":["Black Widow Vol. 2","Black Widow"],"estricto":true},
    {"vol":"bw-do","nombre":"Black Widow: Deadly Origin","anios":"2009-2010","era":"marvel-edad-moderna-2","rangos":[[1,4]],"verificado":false,"estricto":true},
    {"vol":"bw-v4","nombre":"Black Widow Vol. 4","anios":"2010-2011","era":"marvel-actualidad","rangos":[[1,8]],"alias":["Black Widow"],"estricto":true,"verificado":true},
    {"vol":"bw-mg","nombre":"Black Widow & The Marvel Girls","anios":"2010","era":"marvel-actualidad","rangos":[[1,4]],"verificado":false,"estricto":true},
    {"vol":"bw-v5","nombre":"Black Widow Vol. 5","anios":"2014-2015","era":"marvel-actualidad","rangos":[[1,20]],"alias":["Black Widow"],"verificado":false,"estricto":true},
    {"vol":"bw-v6","nombre":"Black Widow Vol. 6","anios":"2016-2017","era":"marvel-actualidad","rangos":[[1,12]],"alias":["Black Widow"],"verificado":false,"estricto":true},
    {"vol":"bw-ic","nombre":"Infinity Countdown: Black Widow","anios":"2018","era":"marvel-actualidad","rangos":[],"extras":["#1"],"unico":true,"verificado":false,"estricto":true},
    {"vol":"bw-pre","nombre":"Black Widow Prelude","anios":"2020","era":"marvel-actualidad","rangos":[[1,2]],"verificado":false,"estricto":true},
    {"vol":"bw-v7","nombre":"Black Widow Vol. 7","anios":"2020-2021","era":"marvel-actualidad","rangos":[[1,15]],"alias":["Black Widow"],"verificado":false,"estricto":true},
    {"vol":"bw-ws","nombre":"Black Widow: Widow's Sting","anios":"2020","era":"marvel-actualidad","rangos":[],"extras":["#1"],"unico":true,"verificado":false,"estricto":true},
    {"vol":"bw-av","nombre":"Marvel's Avengers: Black Widow","anios":"2020","era":"marvel-actualidad","rangos":[],"extras":["#1"],"unico":true,"verificado":false,"estricto":true},
    {"vol":"bw-wl","nombre":"Wastelanders: Black Widow","anios":"2021","era":"marvel-actualidad","rangos":[],"extras":["#1"],"unico":true,"verificado":false,"estricto":true},
    {"vol":"bw-hk","nombre":"Black Widow & Hawkeye","anios":"2024","era":"marvel-actualidad","rangos":[[1,4]],"verificado":false,"estricto":true}
];
BLACK_WIDOW_SERIES.forEach(s => { s.portadas = BLACK_WIDOW_PORTADAS[s.vol]; });
const BLACK_WIDOW_ENTRADAS = construirEntradasRun(BLACK_WIDOW_SERIES, "black-widow-run-usa");
poblarBotonesVolumenRun("black-widow-run-usa", BLACK_WIDOW_SERIES);
