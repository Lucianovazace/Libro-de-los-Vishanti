// ============================================================
// BLADE (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / shang-chi-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "bl-"; constantes: BLADE_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// Orden por año de publicación; años de las series de los 90 y 2002 son del editor (verificado:false).
// Ya cargado en otras-series-marvel-data.js (no se duplica): Tomb of Dracula #10 (debut de Blade) y Blade Vol. 4 (2006-07) #1-6; aquí se completa Blade Vol. 4 con #7-12 (Whakoom lo llama Vol. 5).
// Blade (2023) #1-10 según Whakoom (Whakoom lo llama Vol. 4). Blade: Vampire Hunter (1999) tiene un "#1.1" en Whakoom que no se cargó.
// ============================================================
const BLADE_PORTADAS = {
    "bl-v94": {"#1":"3c/03/310ecc5fb804455d84fcc53906141e3e","#2":"0b/33/9bcabb620bc548218afe7c0347ff2085","#3":"19/23/978324a29c1e4b969efcd24d43562579","#4":"17/3b/80f407a01d86451d9d0fc0d9fa7769fd","#5":"33/20/7a2fadf75ed647e3b1d180a9b7a109f6","#6":"32/04/32c62e0a477c440f8beb85e59ea1fc7b","#7":"06/35/1984949753374eb8974a9721fe9b044c","#8":"2c/07/3e9893699f9141c1bb676d2b2df7095c","#9":"2e/23/3a4c78ac6e1b45cb9039d4ce692d93e4","#10":"38/18/ac5cf632d8444c10a7a963150589438d"},
    "bl-v98": {"#1":"39/0e/0b3902ae1346461b92d62e1355f48f45","#2":"12/1f/31840186549f4584824f1e961482062f","#3":"13/33/4b2f6d0eb2e04a6ba785fd532f203e8c"},
    "bl-vh": {"#1":"01/3c/4fb5e3d246c8403b83146698aeb10580","#2":"1b/07/70fb46af136d4155b3cdceb27e287ca8","#3":"2c/20/ccfddf1019a54983b1a5d44646cec613","#4":"21/33/ba5485f320844bff98a38c2da2581b10","#5":"2b/2a/f59329ec5d2f43c38141966fe4c6d3e8","#6":"31/00/1ccdfc53872b4818a8f6a263b5a5d3fa"},
    "bl-v2": {"#1":"3a/3a/f96cc87b17284d369878db6e8d2de757","#2":"1f/3c/138772b2b04c4b4d86d80b5207f93242","#3":"1e/02/0a4feb5b4106446ea3a803e0de726cc1","#4":"3e/30/d8b25b1e3aa645ba90386c73cbd2e0bd","#5":"0a/03/b9628cf1f14d46778018a0d37f1fb41b","#6":"3e/34/6137c17732994ff685e3b27057f66ba1"},
    "bl-v4": {"#7":"0e/06/7a46e41b3450487aac3ce78e89e38e0f","#8":"34/0f/2afcb89d50204848b6cec5518dbc52b0","#9":"0d/02/018a61b307454e04a8c66fbdb5ac1758","#10":"37/35/5c8c76076e9c439da4cdf5e134d1feac","#11":"3c/37/7ce50c24d0ad43cbafac9f765913b087","#12":"3a/22/bff93d48aec74afb8ca3f108d5935d6d"},
    "bl-23": {"#1":"2e/1a/07f1e6a122894179a0bb9f9c2366d8c6","#2":"22/1d/57061818b6094bf9ab74335f268234f3","#3":"28/08/e52f9220fb604f3baca391054d4f3199","#4":"1f/2c/c60788858cfd4fdb95027ceed0169305","#5":"34/2d/65925da14e10427bad6d480b1bef822f","#6":"1b/2d/bea309b92bf54ff482e1377127d064a6","#7":"04/31/f28fcd62729d4729b0f8beb07fe38682","#8":"00/31/8b729264afea47a9b69041820ff9112d","#9":"09/24/4f0cb04c6ba74ffd8940f846f438f5ab","#10":"03/00/91b188691cbc45408ae7b026b74ffaa6"}
};
const BLADE_SERIES = [
    {"vol":"bl-v94","nombre":"Blade: The Vampire-Hunter (1994)","anios":"1994-1995","era":"marvel-edad-moderna-1","rangos":[[1,10]],"alias":["Blade: The Vampire Hunter"],"verificado":false,"estricto":true},
    {"vol":"bl-v98","nombre":"Blade Vol. 1 (1998)","anios":"1998","era":"marvel-edad-moderna-1","rangos":[[1,3]],"alias":["Blade Vol. 1","Blade"],"verificado":false,"estricto":true},
    {"vol":"bl-vh","nombre":"Blade: Vampire Hunter","anios":"1999-2000","era":"marvel-edad-moderna-1","rangos":[[1,6]],"verificado":false,"estricto":true},
    {"vol":"bl-v2","nombre":"Blade Vol. 2 (2002)","anios":"2002","era":"marvel-edad-moderna-2","rangos":[[1,6]],"alias":["Blade Vol. 2","Blade"],"verificado":false,"estricto":true},
    {"vol":"bl-v4","nombre":"Blade Vol. 4","anios":"2006-2007","era":"marvel-edad-moderna-2","rangos":[[7,12]],"alias":["Blade"],"verificado":false,"estricto":true},
    {"vol":"bl-23","nombre":"Blade (2023)","anios":"2023-2024","era":"marvel-actualidad","rangos":[[1,10]],"alias":["Blade"],"verificado":false,"estricto":true}
];
BLADE_SERIES.forEach(s => { s.portadas = BLADE_PORTADAS[s.vol]; });
const BLADE_ENTRADAS = construirEntradasRun(BLADE_SERIES, "blade-run-usa");
poblarBotonesVolumenRun("blade-run-usa", BLADE_SERIES);
