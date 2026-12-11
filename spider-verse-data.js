// ============================================================
// SPIDER-VERSE (MARVEL) - RUN COMPLETO EN USA (parte C del run de Spider-Man). Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Multiverso arácnido: Spider-Verse 2014/2015/2019, Spider-Geddon, Edge of, Web Warriors, Spider-Punk, Spider-Boy, Spider-Society, Spider-Man India y Noir. Noir e India van en Realidades Alternativas.
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, extras, alias, unico, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado.
// Portadas: ediciones USA de Whakoom (dic. 2026); valor = ruta dentro de https://i1.whakoom.com/large/ (sin .jpg).
// ============================================================
const SPIDER_VERSE_PORTADAS = {
    "sv-noir-1": {"#1":"2b/23/6158a9a5fba048fb9919e1e6b89132ad","#2":"3b/37/7433386be33f4e1bab6eaffd05a8b2b2","#3":"23/27/decb76eaed9d4544abdbe87086e22e4e","#4":"23/17/6afc19dd686c4c378a8d8ba3cea9d012"},
    "sv-noir-ewaf": {"#1":"0b/36/da9ae6dbe95a4ceab7fc0b9c6ab1bdb1","#2":"2e/09/4d5efa5b8b51460b9edcec66b6df1f4f","#3":"0d/00/15e9f95fc17c4320b8dda968636e4a95","#4":"09/16/577596a67f0a4071a3fc91ed2ae2cf97"},
    "sv-india-1": {"#1":"03/24/96a0f18defbb49948bfb9d5e5948ecb1","#2":"37/33/d7ff71a888bd40ab820ad6b68e2ed945","#3":"04/18/948b2565ace84cbaab79828ab8d00027","#4":"27/08/c72f321e24bf47f59993fed3ab94d112"},
    "sv-edge-1": {"#1":"3e/31/c0883089889d4b7b8b32c789b68d90d2","#2":"3e/17/de2cd82d70374cf9b69f4f7d7e34214f","#3":"23/0d/3151cf06ff04430ea3e9656e365c79be","#4":"1d/38/8d2e39c06f614661b518f8f4a5930585","#5":"37/15/bef6acea6bc6441e89af5480993ea236"},
    "sv-v1": {"#1":"27/25/31de790e548445c5962912e07f9e4609","#2":"01/39/a6e599aa4b684c5e800b9b485e719589"},
    "sv-scarlet-spiders": {"#1":"20/3d/e25b62db610b436498ea58eb03cb561a","#2":"2e/03/31e1176244ab41f88d8ac81016cd2189","#3":"14/13/ad34ac44c5ec4cf98cf80a40e9c29bba"},
    "sv-team-up": {"#1":"3f/1a/0dde9fd510d44ad880414a3ecd691157","#2":"3c/30/6f40786ebc0d403f81959b29c6d0d82f","#3":"2d/00/06a4cd0ee9f747b9887395dd9bb47e01"},
    "sv-v2": {"#1":"33/16/a19c1b4cf64b4deba9f36c3f026fe767","#2":"1a/1b/07582dabf4a0462fa87195eecb7f901c","#3":"38/03/c1ec34e1910243bc9625b26d652b1e00","#4":"2a/3b/a39563be8eb14e61b269648629e35f2f","#5":"2c/10/ee8532c149cf4e669a3f0d6d2ea51354"},
    "sv-web-warriors": {"#1":"1b/2b/c84de728408b4843b701bec57f0f3acb","#2":"0e/3a/8ec4365e648f4f49ab60e15404838005","#3":"35/25/994c6e9299b545d2b65f64be834dbf03","#4":"26/0f/4df3732eb242414fb04211f2fe336f30","#5":"19/29/695aa3367eac454bb78054aa02d18c5b","#6":"1e/37/b5cae763a2db4780a5aa2919cf20d7a3","#7":"36/18/78d5fcc8bd484480a736fcd24c85bc0f","#8":"19/2f/a9456e48846d4661b4c87979dc64eeb2","#9":"3c/07/901d4b21889e4de69df2941f243b3b20","#10":"24/01/3a7523998b174b6aa5d3d2879b655a0f","#11":"19/09/3ea0785181b84ff1ba569c6517074a91"},
    "sv-edge-geddon": {"#1":"28/2c/31b9072284b343c180a252b09f577c88","#2":"32/17/7985399748e94dd1828cb88ab8f358c2","#3":"0e/0c/22bc5101635f4f9581ca92a9c1c74517","#4":"22/13/b8495c887a5d4f47b7b98f4e2378f571"},
    "sv-geddon": {"#0":"2c/0c/0d9c9be655da4cfea9dc0562adb0dc5f","#1":"15/2f/10bc4ef61e5e425c9df21856031bf9df","#2":"16/3e/2fc2349199874005bb23bd397a122503","#3":"38/2b/b6ec598ecf7d437e8bc43e55ef2dcc7d","#4":"31/07/6dd7e225c39c40c28322f93a86e91f39","#5":"1a/37/e5ae3a021db947ea95c4226f7f57a5da"},
    "sv-v3": {"#1":"10/22/21f93bf77c9d4e80aacffc36023f1f23","#2":"28/25/bafe5138643f4bd29c0ce39497ec3e65","#3":"05/36/609a614a790b498fb08ee194b504b5f1","#4":"29/1b/d9e16cc6e3824a7bb148c1c8e40e9efb","#5":"3a/35/41c5f7b2de0f447791bbe4e72b423ea0","#6":"16/28/0ad3953e236d42ea93728b7c100b9c0e"},
    "sv-noir-2": {"#1":"04/0f/a0c04a98ad4c4008bb6dc0f1cf3de236","#2":"09/1c/cfd5f17a7c4845918769f277f689c752","#3":"37/15/fda20a8480e344dd85f3fa2fde26c11a","#4":"21/26/63d9b089500b480aa84b06f0e374f35d","#5":"35/10/8ac9633993274115a33b1e35326f1c39"},
    "sv-punk": {"#1":"34/14/9117395b72a640c8a73780d4903d1bf9","#2":"2a/1c/c89603176d1c43488c3a70130d6b282d","#3":"22/0b/f0eb10a4b6794b8782cf3f6089851d96","#4":"25/2c/8f007bc97fe149e982fad8f19607ce7c","#5":"1b/3f/f40c49daaf8445448fb2445f72312d8d"},
    "sv-edge-2": {"#1":"0d/3f/4c37fa7a6a2b4654b83c79e5781a50cf","#2":"38/28/7b280f3894f345dea4660cd4845791bb","#3":"3c/2b/2805605d4b834e24be56eb85fada6946","#4":"3b/13/0f879e0d39c54cf3a5e890630dd007b4","#5":"0a/08/30fff690bbf34343b45f6c67f25772dc"},
    "sv-edge-3": {"#1":"15/0b/2d7a7d76fb6443c8ab0ffa38b08d1455","#2":"2c/2f/3ed3e166db6049a0825ebd0fdc71e62f","#3":"00/05/ccc56662edca4a1e82375412087dddbb","#4":"1f/0e/4a5f1b34ed5647acb59b0215065633f4"},
    "sv-india-2": {"#1":"28/00/2bf1d3505e014eb494992078ef69c21f","#2":"10/0f/8766c31530de45a4b362273cb11f523d","#3":"16/1b/dc495995a1044c09a1e381f71fbc3b9c","#4":"31/09/e6a3917676e9486d8602a5e3aaa03450","#5":"0f/0d/b9764898d57449c08b815f85b1d8d1d0"},
    "sv-boy": {"#1":"3b/2b/b962e172deb64d7ebb74b9c4352d091b","#2":"0b/18/b3c802d3cfd34786844f6f03888f7837","#3":"04/33/d3bdb40f4fb844b18a06b0a2a7ee8878","#4":"26/04/51c0008c755746bc931e6424d31acf13","#5":"13/0b/bd0c0b30e39942dcb567ef5af58344f0","#6":"23/1e/8cbca0dd4b41425791531968539ab473","#7":"34/11/d756321d22d3443e9ad67f0b0d9fa814","#8":"06/28/f2624d5a3e834aeab151901408841f1f","#9":"1a/0c/4fa6c3c0ab0f45a78ccfc2a130430b9c","#10":"2e/2e/9454344999094d70a449103b5baf064a","#11":"09/3e/5b17453f3df148aa86319f5feee16d2c","#12":"16/1c/765ce30a607e4e71b3d079b5fe96f383","#13":"0a/1d/721d27e6c0734858a61d839bfdbcbdee","#14":"16/02/1a7be9a32ef440058292b2b97b781c42","#15":"2e/03/021eddd980e3483d9f79f15b486975b1","#16":"25/27/12d510132dfb[card number redacted]d04d266","#17":"13/03/b89f7356c1f04415af9fadcc3405dc28","#18":"37/1c/1120e1e761e84e6ca4e110d44df20745","#19":"05/0b/e9d1d152fa57422f91d576bb0a998964","#20":"2c/14/3c1f55744ea2459f8a382e7310f70dfd","Annual 2024":"3c/24/18d332eccdd54b1ea07764dd5aee4386"},
    "sv-voices": {"#1":"33/33/16e5b268622a42f29bb3543ba1f5b452"},
    "sv-edge-4": {"#1":"14/22/178460ac4ffb49bbbc829434f50fbaf9","#2":"01/14/16eaaf5adb9641779bb1a47a21538941","#3":"27/0e/82c159f986654b9fb18472769f209109","#4":"2c/11/f757c2b799784f488c4a9415f7e6388e"},
    "sv-punk-arms": {"#1":"28/31/6cc4d518b1dc470c877c73876090593e","#2":"1a/2c/6888894401a44d55923aa2987402fcb7","#3":"30/3c/141720518923410f8f12864a7424c410","#4":"08/16/d74be60ba0a74380bac1a1f406314b79"},
    "sv-society": {"#1":"34/24/097fc1ed8162405688af9c138341b74b","#2":"39/29/85d7b109da8b48c1930834d8091187fb","#3":"02/17/c41b1068b92c4964b7103978068d8631","#4":"19/2b/4a18c9c90a7c487297cdad24fbfea336"},
    "sv-vs-venomverse": {"#1":"0b/12/f2a91528ede746deb456601c3cd49ba5","#2":"0f/3c/afa1485f3f31477080fef98c34218ab3","#3":"29/00/b0ce5822e2d640e9a513154a1b3e5b3d","#4":"2f/22/f6607076185f4b6e98d6675bfadc5a31","#5":"2e/08/8840f3269a4647ad9e53f4883743494f"},
    "sv-noir-3": {"#1":"04/21/197b18b5db184950a99b9b26fbe198ac","#2":"2a/02/30a001861a6f42b6a3069b3665ec5d5e","#3":"3d/3c/a681618220d04d02b9b4e449db86af4c","#4":"19/0f/2fc3b465ef254a0f980b11278f56b317","#5":"32/3d/5470feb31a1943ca89f44db840807ca0"},
    "sv-web-new-blood": {"#1":"16/36/334ba3f95bd24e358e53f55db02a8b62"}
};
const SPIDER_VERSE_SERIES = [
    // Años de Noir (2009) y Eyes Without a Face (2010) según tomos argentinos; Whakoom no los muestra.
    { vol: "sv-noir-1", nombre: "Spider-Man Noir", anios: "2009", era: "marvel-realidades-alternativas", rangos: [[1,4]], verificado: false },
    { vol: "sv-noir-ewaf", nombre: "Spider-Man Noir: Eyes Without a Face", anios: "2009-2010", era: "marvel-realidades-alternativas", rangos: [[1,4]], verificado: true },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "sv-india-1", nombre: "Spider-Man India Vol. 1", anios: "2004-2005", era: "marvel-realidades-alternativas", rangos: [[1,4]], verificado: false },
    { vol: "sv-edge-1", nombre: "Edge of Spider-Verse Vol. 1", anios: "2014", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "sv-v1", nombre: "Spider-Verse Vol. 1", anios: "2014", era: "marvel-actualidad", rangos: [[1,2]], verificado: true },
    { vol: "sv-scarlet-spiders", nombre: "Scarlet Spiders", anios: "2014-2015", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "sv-team-up", nombre: "Spider-Verse Team-Up", anios: "2014-2015", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "sv-v2", nombre: "Spider-Verse Vol. 2", anios: "2015", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "sv-web-warriors", nombre: "Web Warriors", anios: "2015-2016", era: "marvel-actualidad", rangos: [[1,11]], verificado: true },
    { vol: "sv-edge-geddon", nombre: "Edge of Spider-Geddon", anios: "2018", era: "marvel-actualidad", rangos: [[1,4]], verificado: true },
    { vol: "sv-geddon", nombre: "Spider-Geddon", anios: "2018", era: "marvel-actualidad", rangos: [[0,5]], verificado: true },
    { vol: "sv-v3", nombre: "Spider-Verse Vol. 3", anios: "2019-2020", era: "marvel-actualidad", rangos: [[1,6]], verificado: true },
    { vol: "sv-noir-2", nombre: "Spider-Man Noir Vol. 2", anios: "2020", era: "marvel-realidades-alternativas", rangos: [[1,5]], verificado: true },
    { vol: "sv-punk", nombre: "Spider-Punk", anios: "2022", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "sv-edge-2", nombre: "Edge of Spider-Verse Vol. 2", anios: "2022", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "sv-edge-3", nombre: "Edge of Spider-Verse Vol. 3", anios: "2023", era: "marvel-actualidad", rangos: [[1,4]], verificado: true },
    { vol: "sv-india-2", nombre: "Spider-Man India Vol. 2 (2023)", anios: "2023", era: "marvel-realidades-alternativas", rangos: [[1,5]], verificado: true },
    { vol: "sv-boy", nombre: "Spider-Boy", anios: "2023-2025", era: "marvel-actualidad", rangos: [[1,20]], extras: ["Annual 2024"], verificado: true },
    { vol: "sv-voices", nombre: "Marvel Voices: Spider-Verse", anios: "2023", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "sv-edge-4", nombre: "Edge of Spider-Verse Vol. 4", anios: "2024", era: "marvel-actualidad", rangos: [[1,4]], verificado: true },
    { vol: "sv-punk-arms", nombre: "Spider-Punk: Arms Race", anios: "2024", era: "marvel-actualidad", rangos: [[1,4]], verificado: true },
    { vol: "sv-society", nombre: "Spider-Society", anios: "2024-actualidad", era: "marvel-actualidad", rangos: [[1,4]], verificado: true },
    { vol: "sv-vs-venomverse", nombre: "Spider-Verse vs. Venomverse", anios: "2025", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "sv-noir-3", nombre: "Spider-Man Noir Vol. 3", anios: "2025", era: "marvel-realidades-alternativas", rangos: [[1,5]], verificado: true },
    // Año deducido del orden de carga en Whakoom; confirmar.
    { vol: "sv-web-new-blood", nombre: "Web of Spider-Verse: New Blood", anios: "2025", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
];
SPIDER_VERSE_SERIES.forEach(s => { s.portadas = SPIDER_VERSE_PORTADAS[s.vol]; });
const SPIDER_VERSE_ENTRADAS = construirEntradasRun(SPIDER_VERSE_SERIES, "spider-verse-run-usa");
poblarBotonesVolumenRun("spider-verse-run-usa", SPIDER_VERSE_SERIES);
