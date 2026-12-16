// ============================================================
// ETERNALS (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / x-force-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "et-"; constantes: ETER_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// ============================================================
const ETER_PORTADAS = {
    "et-v1": {"#1":"13/1e/13848bc58d4d4b4fa180471c28c87a4f","#2":"3e/0a/c219f2d44d244667a81b4b872257164b","#3":"04/29/87b1b002d0e54ed3942c23957eb78c59","#4":"38/3c/a4daa3657c13413d9b6fc9b8600e55ec","#5":"24/2d/f4db5d34328d491abd2d44c5181fae66","#6":"24/3b/80d2c1eebef04f1ca0027f9c10c35f64","#7":"0c/0d/be02d7844b3149c488a401ee57e9f391","#8":"1c/0e/b2949908dcf943b7b0c09fa78dcd53a1","#9":"04/24/87f88a97bd924650ba57316d059b23cc","#10":"0e/24/4984f3cdc51a49ff90a47578de502320","#11":"08/10/2689295cc51b4f388dc3c1605e592981","#12":"22/35/8fb1af4d07a04ad48eaa56fc8c4082b9","#13":"1a/3f/b93218300f7f4fd586d825617ca40e5b","#14":"19/17/c6942004289c413380203f2b5822036b","#15":"3f/25/5e011abdd4ed4bd1989f0ceb7ac0c282","#16":"21/2d/2374d52c7e414bf3a562df1de43397e9","#17":"04/25/cc87afa51f5c41e686132b094d681db0","#18":"1d/0a/9d32f1dea1954e55a82e1e9e33117aa5","#19":"29/1a/181275516a12484da29d808fdf806639","Annual #1":"00/0e/d7df86c9676240bd9d4c40145f0f3e19"},
    "et-v2": {"#1":"18/18/f03ade1a5e1e4431bfc7ce4bbb439a7f","#2":"17/18/07d4edf0f4434ccd85d33dad80e42213","#3":"18/25/2f88fad6d9d842febf9c90e1144e93a3","#4":"2c/1f/0de06585e90547f2923c2b7b9a6f3675","#5":"1a/2c/80c0694772604b09a8d66d9c4a595854","#6":"19/23/94a914ecc3bf49d8bb8d3efec073a758","#7":"1b/04/bf0407645bba4e53a8b5db604eacd495","#8":"1e/28/4992472ea424494b8d89586eb6e51f7f","#9":"18/06/e8c5ada8e55e4308bb55e9a0651625ee","#10":"20/1e/772ee5b63aee4da9be0ba81b7f645ed4","#11":"05/16/acbbe90428df4bb4b4e2b2a6fa48daac","#12":"25/00/c6fec8d3e6f54cf496dbac57dab61275"},
    "et-v4": {"#1":"31/0c/53aed1bf04b24da6b3d90cb244c22eec","#2":"33/0a/e177e9879366488294890e9fc9045ca1","#3":"2c/3f/168e3a7cc26f486d9bba704942fab16d","#4":"26/21/0a0dc734fbba4ef2a62d23441d4269fe","#5":"0f/27/49210b129ab54fc1b3dce266d25c0630","#6":"0b/0f/109ea481bd28429cba1e7c9411c4aeac","#7":"1c/1c/87a354b2fa124bcf8b6e94bb0b847f4a","#8":"3b/12/5f51a28c800a409ca0802f7324c10571","#9":"3c/22/91e931a9b07143ee99b387139c9de8a4","Annual #1":"0e/1e/36a724468fae421c9514023c158d7592"},
    "et-v5": {"#1":"1b/1f/c7028d51cecb4b12b23471624daad94e","#2":"33/12/adc183c0962145fdbc0e3c2946932a4c","#3":"14/26/1e0c6853ab4e4edc9ee5dd50080cb085","#4":"0a/2a/30090a44c4244dde9d9f58d8bd8ddd2b","#5":"1a/37/b3f9221a0c10411f953c61e2f2edb4f5","#6":"21/37/3862bb6778354dd79b068e25f48b01a6","#7":"02/06/3dce824e969a44d0ac69241d3f031794","#8":"02/36/96a60c2e2f494bd0a9edd70f923cb828","#9":"05/0e/4de6b5cb77344fcfb4d36b6a20abe978","#10":"0b/05/3048e86230e44190ac930cad1f877ff2","#11":"0e/2a/087497dcbdfa47f49d27caffe073f90e","#12":"00/02/7bd5e56ea4ba41dcbd3fdf2ad2228341"},
    "et-thanos": {"#1":"0c/21/9a4459e2804742ce90fec76e5ec07e88"},
    "et-celestia": {"#1":"10/2a/b340ebc2596c4a96ab7c2287aac15eb3"},
    "et-heretic": {"#1":"07/20/c546c385aabb4e76997c29f0af49f924"},
    "et-forever": {"#1":"07/38/4295808314cd498f99e6471b11db13ff"}
};
const ETER_SERIES = [
    {"vol":"et-v1","nombre":"Eternals Vol. 1","anios":"1976-1978","era":"marvel-edad-bronce","rangos":[[1,19]],"extras":["Annual #1"],"alias":["Eternals Annual"],"estricto":true,"verificado":true},
    {"vol":"et-v2","nombre":"Eternals Vol. 2","anios":"1985-1986","era":"marvel-edad-bronce","rangos":[[1,12]],"estricto":true,"verificado":true},
    {"vol":"et-v4","nombre":"Eternals Vol. 4","anios":"2008-2009","era":"marvel-edad-moderna-2","rangos":[[1,9]],"extras":["Annual #1"],"estricto":true,"verificado":true},
    {"vol":"et-v5","nombre":"Eternals Vol. 5","anios":"2021-2022","era":"marvel-actualidad","rangos":[[1,12]],"estricto":true,"verificado":true},
    {"vol":"et-thanos","nombre":"Eternals: Thanos Rises","anios":"2021","era":"marvel-actualidad","rangos":[[1,1]],"unico":true,"estricto":true,"verificado":true},
    {"vol":"et-celestia","nombre":"Eternals: Celestia","anios":"2021","era":"marvel-actualidad","rangos":[[1,1]],"unico":true,"estricto":true,"verificado":true},
    {"vol":"et-heretic","nombre":"Eternals: The Heretic","anios":"2022","era":"marvel-actualidad","rangos":[[1,1]],"unico":true,"estricto":true,"verificado":true},
    {"vol":"et-forever","nombre":"Eternals Forever","anios":"2021","era":"marvel-actualidad","rangos":[[1,1]],"unico":true,"estricto":true,"verificado":true}
];
ETER_SERIES.forEach(s => { s.portadas = ETER_PORTADAS[s.vol]; });
const ETER_ENTRADAS = construirEntradasRun(ETER_SERIES, "eternals-run-usa");
poblarBotonesVolumenRun("eternals-run-usa", ETER_SERIES);
