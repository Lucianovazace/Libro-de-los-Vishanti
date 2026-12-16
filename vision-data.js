// ============================================================
// VISION (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / x-force-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "vis-"; constantes: VIS_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// ============================================================
const VIS_PORTADAS = {
    "vis-gsa": {"#4":"0d/09/de18c636d0654b1c9d7f306a00f8b58d"},
    "vis-vsw1": {"#1":"06/3d/3bb9cf87709d45dea64344f6af7a7fe8","#2":"1a/08/190a2eae1f8e4b07b7ae4a944a20e0c8","#3":"08/2f/67bac7b76614436eafdb97876c67fec6","#4":"0e/02/c119eb4a8a924c53aaea33b0f5e560be"},
    "vis-vsw2": {"#1":"1d/3b/9c1de220dcfa404f929bf0ed2669a016","#2":"23/2b/3fd73e6820474aa5ae41e62428346676","#3":"1f/1b/6c1e43c38936488caa94c2dbf9b455cb","#4":"28/33/0ea2c1d4bb9f4ad3ade6c06697f53327","#5":"25/05/9e2b5f4c69e84eae8db0efaa5a5f49bf","#6":"14/36/0c71814bc0144c1e88fc634c72a30e79","#7":"21/26/35089bc6a46e4e51937fea31b038fb04","#8":"3e/31/347306fab72e45f095be2d11e9991c92","#9":"25/0d/d8e1f822abaa48fda323542dcb47e7b2","#10":"0a/0d/d83443694cf64a2d97271ee80d3235c1","#11":"14/1a/9b4e42e6b2c44796a789a9e212ea48fd","#12":"24/1b/3ae91e40c80047aa9a083351368202e4"},
    "vis-v1": {"#1":"23/1e/5891f99b828346dd929dccf04acc160a","#2":"2f/03/2e6a268dde434841a9f6639c96af7601","#3":"31/0b/28b787136dc34e26acd4173415d038e2","#4":"39/1c/ed49b0436db6493b89965fedcc9b3d9a"},
    "vis-v2": {"#1":"11/0a/fbc1504d04754f039078d99713219a49","#2":"15/21/9bbf47ccd7f94e0299ed97a568c15a8e","#3":"2b/35/ca0f8d3d66664c71bb42ca984df7687b","#4":"31/33/ffe1f4bef737426e8907ddeb3318da8d"},
    "vis-v3": {"#1":"20/2c/c3c7a7517e5c4490a8ba5d67cc4a3b0c","#2":"1d/14/5debb06d8bb64ea5bcbfe7e9254bf085","#3":"09/3c/d7c0eb42ab93487aa88525ef894d0664","#4":"24/14/094a41413b7e48459e927c9da5aca850","#5":"25/0d/d478b71b96134e4bb3ba1b823f62b2d8","#6":"01/3b/7e6838ae3b5946afb4eea34272b4eef7","#7":"3b/07/17d5de9be4b540cbbd998cba05473c73","#8":"1a/05/376475cc419e4009bc591e3ad3144a8a","#9":"29/37/f1034b6b079d4039b8e122f48131d62b","#10":"3f/2c/0bdb64b6c32a405c8a6ac096dc30973e","#11":"3f/2d/da0ac0d02bd2455e95f2ed54067faa2b","#12":"1d/21/b7cf9ba29c594fc0b3713decdbcfacd2"},
    "vis-vsw3": {"#1":"11/17/f7db4e4321974b678b6d31b898694f32","#2":"14/31/874fb7af8e0449a2b7a63fdfa56e89a7","#3":"02/15/ae611e88af7b45bfb65a522c0e43adb2","#4":"22/0f/d2fa15377d1942c2ab957f0e03b89c2f","#5":"2e/00/0fb6b716f838451dbf22bf6fed02ff16"}
};
const VIS_SERIES = [
    {"vol":"vis-gsa","nombre":"Giant-Size Avengers","anios":"1975","era":"marvel-edad-bronce","rangos":[[4,4]],"verificado":true},
    {"vol":"vis-vsw1","nombre":"Vision and the Scarlet Witch Vol. 1","anios":"1982-1983","era":"marvel-edad-bronce","rangos":[[1,4]],"alias":["Scarlet Witch","Vision and the Scarlet Witch"],"estricto":true,"verificado":true},
    {"vol":"vis-vsw2","nombre":"Vision and the Scarlet Witch Vol. 2","anios":"1985-1986","era":"marvel-edad-bronce","rangos":[[1,12]],"estricto":true,"verificado":true},
    {"vol":"vis-v1","nombre":"The Vision Vol. 1","anios":"1994-1995","era":"marvel-edad-moderna-1","rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"vis-v2","nombre":"The Vision Vol. 2","anios":"2002-2003","era":"marvel-edad-moderna-2","rangos":[[1,4]],"alias":["Avengers Icons: The Vision"],"verificado":true},
    {"vol":"vis-v3","nombre":"The Vision Vol. 3","anios":"2015-2016","era":"marvel-actualidad","rangos":[[1,12]],"estricto":true,"verificado":true},
    {"vol":"vis-vsw3","nombre":"The Vision & the Scarlet Witch (2025)","anios":"2025","era":"marvel-actualidad","rangos":[[1,5]],"estricto":true,"verificado":true}
];
VIS_SERIES.forEach(s => { s.portadas = VIS_PORTADAS[s.vol]; });
const VIS_ENTRADAS = construirEntradasRun(VIS_SERIES, "vision-run-usa");
poblarBotonesVolumenRun("vision-run-usa", VIS_SERIES);
