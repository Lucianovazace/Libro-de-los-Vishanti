// ============================================================
// HAWKEYE (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / shang-chi-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "ha-"; constantes: HAWKEYE_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// Orden por año de publicación. Old Man Hawkeye (2018) transcurre en la Tierra-807128 (cinco años antes de Old Man Logan): se deja por fecha de publicación.
// Ya cargados en otros archivos (no se duplican): Hawkeye: Kate Bishop #1-5 (otras-series-marvel-data.js), Hawkeye vs. Deadpool (deadpool-data.js), Ultimate Comics Hawkeye (eventos-marvel-data.js).
// Black Widow & Hawkeye (2024) va en black-widow-data.js. Hawkeye Vol. 4 Annual #1 (2013) va como extra de Vol. 4.
// ============================================================
const HAWKEYE_PORTADAS = {
    "ha-v1": {"#1":"17/0d/65c9f9690f2a4195ada72f963a36bcb3","#2":"2b/2d/9fa33764d03a460297a7e4e403b73898","#3":"17/28/a88afed743ea48c1934e79c41af7e234","#4":"34/1d/aac84040f3f54ce6b38d6ff613b6ce01"},
    "ha-v2": {"#1":"03/2c/028f89e85a1b486595631e9371266cb6","#2":"06/2a/1d3f26c2fec5407a8a1f81ec82a7288c","#3":"15/39/66480b212a5f4ca5b3ae94ef7412069e","#4":"0a/0d/728af2f173e149639572a4e6edbd1964"},
    "ha-v3": {"#1":"0f/2e/14d318e1584b42bc92daaa54851f25c1","#2":"01/34/7881f5efd6db48d4bf1724ca6768e6c7","#3":"25/0b/067fbaec61ac411ebe329e3c904225eb","#4":"05/3d/2fa7d88ca3db44aa9f80eff9f959d389","#5":"16/07/6717b1209cce4272a8ad0cdcdc51295b","#6":"35/26/145b1fd7f9c74262b298a514e477357e","#7":"31/2a/27a081e03aa845909e62367faccbea08","#8":"0a/1b/6010dad9c5834f718114ec8762e2c512"},
    "ha-dr": {"#1":"39/19/0bc5e000ee094d198af27a75a7fa4fdd","#2":"1c/1a/3e637151defe4a16a363848f8e58ce19","#3":"39/05/e6a4e273f0894a599f5986d5f04f8045","#4":"04/28/0ea911a23c834bf6abb56d2e5432e7cc","#5":"38/21/2398b1c4d04149a1b51a5b81200d45ce"},
    "ha-mock": {"#1":"39/13/45dc2bea360d4faeace4795f91fecf74","#2":"0d/28/557e617ef0214c77922a36b3d9d5a98e","#3":"13/3e/1e5d145b0294433380a8ee3e664c4a8f","#4":"12/0b/2b8d99c0d08e43aa822d9c937679b2f7","#5":"2e/27/b4397db7ff1c46a99d4d6313ad8cc700","#6":"25/24/df50e267f6014e04bc3f3b8c6a452852"},
    "ha-bs": {"#1":"3a/09/f77d3b501f4b44b78fa570aeb1476058","#2":"09/0a/d70aa74154f445f0a056ff79c5155fd2","#3":"3d/25/4b73d11fce384d28bab763596a681e35","#4":"21/0a/975114b0eaf44787a48e9b37c89b8bef"},
    "ha-v4": {"#1":"21/3c/8ea2fff9def64dd0a90eeb0725530d18","#2":"01/15/e7fadc9d04d448119e878a847160ff6b","#3":"10/0f/f38a296b30314b63ba0eaeca30f0ad09","#4":"0b/34/869b231db166474eb5e54fda891c0ece","#5":"00/1e/eb3d122452334593b3d8e0a46d47b776","#6":"2e/3d/c1872bcf83b4405788003c0670717aaf","#7":"17/30/fa5f0c138f7549b59408f24fdae015b6","#8":"16/3e/7127f7fbb81d439ea78320f02088b40e","#9":"0f/00/a3f173339d7f487aa927ed873c6bccc7","#10":"3b/24/686d0164a682437c85d96c56a304e565","#11":"01/39/4799a3fc0bdc42ebb69a324ee74bcc34","#12":"22/34/0b031e3dad9c4df0b69749ebc5e82f1b","#13":"01/03/e248b89d9195449391ec09f9619118c6","#14":"1c/14/84e028baa59e42489bb3b09edd39aaca","#15":"1c/25/c0c185a64bc1432a91127a5228160cd4","#16":"2b/00/d340c7c12b4b472fbf38db426b64f4ea","#17":"29/1e/4cc81c2b8b474baf8ac62ca5aeea7d7b","#18":"14/2c/e476563d50e14172b233d105f3088544","#19":"26/2b/6ef201d946d549378a7e3bb66026e1a2","#20":"16/33/603f35b17f364110a7cfba5923ebd06c","#21":"23/18/e262cd1ecc0d47e38b3ecb00e3502411","#22":"07/1f/58e893426df14952875377948bf04835","Annual #1":"0a/20/92e02bfd58aa4e098ad7117d77a2ad9f"},
    "ha-an1": {"#1":"11/0f/7e09ebf7275d4191b4bf68770ea62579","#2":"23/34/c91a3ebc42474739a9896504a06cc4e1","#3":"0f/0e/12728109dd25497984eed0faf1811a81","#4":"0a/0c/8e2d832ed0d94b9fb2f9739b1149be67","#5":"1b/1a/d1273d07acc64592b85708b50fced2b5"},
    "ha-an2": {"#1":"1b/19/ceecece5100c4d599b5fb8f93cf47a09","#2":"35/2b/35cfc3e71bda493bada935b2d8655bd6","#3":"19/37/3b0aaae2e7454a46aff67abdfbf03143","#4":"29/0c/c1e6a4c238e44f35a3177193e1898bc1","#5":"28/3e/bc7b5759a9f04c98af7565eaf139b67f","#6":"30/2c/c5bfe61482d24f85a69e47dc17bcbbd0"},
    "ha-v5": {"#1":"20/16/17f1230301f64eaea32d12f16eae2fad","#2":"3b/09/ccbe596ccd2f4d9080aa609d46db543d","#3":"24/05/458601610043443a9b6fa2ef8db4713d","#4":"20/0b/158c6274b1fa486fa8377ce20b595b7d","#5":"08/3c/deba7e3688564b7d9ad394d71b8a4a9d","#6":"3b/05/543baf583fe5407dbe8181984eb35419","#7":"16/15/097aea22caf54c93b06a38088bf6ea1e","#8":"0a/25/16e4c4d906274ada94654e90a93ffbed","#9":"09/20/aeb31003501c499ea1638e6d22309726","#10":"30/0a/8338de2c79794f97a3842eb89288282c","#11":"1d/18/ab5a67e550134f79b56762e08b09ab71","#12":"1b/2b/4b53d82ede264287b19a97724fc47b5b","#13":"15/0d/165b59d702984232a1a9fa296701415c","#14":"37/37/870ba6c603cc45f9be05f677b4c0c7bc","#15":"26/22/07d69f580cac4dd39a331e332b7b7ca1","#16":"0f/1f/3e94a0addda24f228587489aa376d8d5"},
    "ha-gen": {"#1":"02/17/776bcd45efc145c8b0950ed5bb1c5c9f"},
    "ha-oldman": {"#1":"34/1b/b7a393cc6ab643019bdf9ffe22c1cac4","#2":"27/18/81d6b08218fc43ed8ff995580ef94962","#3":"3c/3c/dfaa51d0b4a34332b3b7026c53d38dc7","#4":"2c/2a/eddebf0321844d7383cc2eec836ce039","#5":"0d/22/310295e6631144fdafa2ce9f31dde641","#6":"3a/2f/a36320b74a554c69b2b9204402971d6f","#7":"19/16/58c15f9ae2134c1d8d37d0031618c108","#8":"23/06/281f72b492ee4a12a6adf75d3a0dea62","#9":"24/02/a8cc6a77628d4341a3aa3e5116c52351","#10":"3e/25/41cb4acfb9814517bc743bc679f439cb","#11":"20/35/26c6f1feb5574e0c889eae8dbd47e87a","#12":"1c/1d/b7cb67ff419640199b038cca9e3c84be"},
    "ha-ff": {"#1":"0b/26/728de6939ddc4efdb48ccc6197689338","#2":"03/38/40e7a2ff8dc840fabaef493778bcfd9a","#3":"0a/1f/b3a77000ed0948778d76eda0fcd73d01","#4":"12/23/366c2788a0f2446bad80fe53a110f588","#5":"3d/2d/1eaae4f68d1b424b9693b944d31f262a","#6":"17/34/4e53e137067a458f9109856451103834"},
    "ha-wl": {"#1":"12/06/36fde1922e9a457e932313a5f3c99d61"}
};
const HAWKEYE_SERIES = [
    {"vol":"ha-v1","nombre":"Hawkeye Vol. 1","anios":"1983","era":"marvel-edad-bronce","rangos":[[1,4]],"alias":["Hawkeye"],"estricto":true,"verificado":true},
    {"vol":"ha-v2","nombre":"Hawkeye Vol. 2","anios":"1994","era":"marvel-edad-moderna-1","rangos":[[1,4]],"alias":["Hawkeye"],"estricto":true,"verificado":true},
    {"vol":"ha-v3","nombre":"Hawkeye Vol. 3","anios":"2003-2004","era":"marvel-edad-moderna-2","rangos":[[1,8]],"alias":["Hawkeye"],"estricto":true,"verificado":true},
    {"vol":"ha-dr","nombre":"Dark Reign: Hawkeye","anios":"2009-2010","era":"marvel-edad-moderna-2","rangos":[[1,5]],"verificado":false,"estricto":true},
    {"vol":"ha-mock","nombre":"Hawkeye & Mockingbird","anios":"2010-2011","era":"marvel-actualidad","rangos":[[1,6]],"alias":["Hawkeye and Mockingbird"],"estricto":true,"verificado":true},
    {"vol":"ha-bs","nombre":"Hawkeye: Blindspot","anios":"2011","era":"marvel-actualidad","rangos":[[1,4]],"alias":["Hawkeye: Blind Spot"],"estricto":true,"verificado":true},
    {"vol":"ha-v4","nombre":"Hawkeye Vol. 4","anios":"2012-2015","era":"marvel-actualidad","rangos":[[1,22]],"extras":["Annual #1"],"alias":["Hawkeye"],"estricto":true,"verificado":true},
    {"vol":"ha-an1","nombre":"All-New Hawkeye Vol. 1","anios":"2015","era":"marvel-actualidad","rangos":[[1,5]],"alias":["All-New Hawkeye"],"estricto":true,"verificado":true},
    {"vol":"ha-an2","nombre":"All-New Hawkeye Vol. 2","anios":"2015-2016","era":"marvel-actualidad","rangos":[[1,6]],"alias":["All-New Hawkeye"],"estricto":true,"verificado":true},
    {"vol":"ha-v5","nombre":"Hawkeye Vol. 5","anios":"2016-2018","era":"marvel-actualidad","rangos":[[1,16]],"alias":["Hawkeye"],"verificado":false,"estricto":true},
    {"vol":"ha-gen","nombre":"Generations: Hawkeye & Hawkeye","anios":"2017","era":"marvel-actualidad","rangos":[],"extras":["#1"],"unico":true,"alias":["Generations: The Archers: Hawkeye & Hawkeye"],"estricto":true,"verificado":true},
    {"vol":"ha-oldman","nombre":"Old Man Hawkeye","anios":"2018-2019","era":"marvel-actualidad","rangos":[[1,12]],"estricto":true,"verificado":true},
    {"vol":"ha-ff","nombre":"Hawkeye: Freefall","anios":"2020","era":"marvel-actualidad","rangos":[[1,6]],"estricto":true,"verificado":true},
    {"vol":"ha-wl","nombre":"Wastelanders: Hawkeye","anios":"2021","era":"marvel-actualidad","rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true}
];
HAWKEYE_SERIES.forEach(s => { s.portadas = HAWKEYE_PORTADAS[s.vol]; });
const HAWKEYE_ENTRADAS = construirEntradasRun(HAWKEYE_SERIES, "hawkeye-run-usa");
poblarBotonesVolumenRun("hawkeye-run-usa", HAWKEYE_SERIES);
