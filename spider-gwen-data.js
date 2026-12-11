// ============================================================
// SPIDER-GWEN / GHOST-SPIDER (MARVEL) - RUN COMPLETO EN USA (parte C del run de Spider-Man). Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Spider-Gwen (Tierra-65), Ghost-Spider y sus miniseries. Vol. 1, Vol. 2 y Annual van en Realidades Alternativas (Tierra-65); el resto en Actualidad.
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, extras, alias, unico, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado.
// Portadas: ediciones USA de Whakoom (dic. 2026); valor = ruta dentro de https://i1.whakoom.com/large/ (sin .jpg).
// ============================================================
const SPIDER_GWEN_PORTADAS = {
    "gwen-v1": {"#1":"21/22/cbb08bafb2604a7d99dbfd4e4f996b2e","#2":"17/2f/a9a15abf023548d68b96c6b97f5ed2a3","#3":"0e/21/f9c1e85664914fa2beb3e3ef88973493","#4":"12/18/bbfb24f24e5a4c4ca2bd947768ec1716","#5":"16/01/f7dea144c7994f3891203b77f3a6b50f"},
    "gwen-v2": {"#0":"38/29/441cf6e1ec5a473b8d430f19847e64ed","#1":"16/0d/5a3da3efc23b4a90a5e426b2caa83a3f","#2":"35/16/98cbf22a0fa0485685c502d99f4a2994","#3":"1b/20/e77488a26d0c4d94895637dcec84b77b","#4":"24/1e/1349b45725c042999aa1ee99ecbb48cb","#5":"1a/1f/9cf5f07c422e4ef294c6c63a9554df06","#6":"33/2e/98df8bee4b994dd483680c5915446f54","#7":"23/29/4317c62aab8d46d3a329414237e439ea","#8":"03/22/558b42ce811f4c85a2d6f6c5ac097fe2","#9":"07/0e/be8b95e10ac044019d062c9acd1272ce","#10":"0a/34/0a816ce9e1ca4a698a4a6d49656e06fe","#11":"28/1b/f8c3e5697fd947e3ba89a66e4abad6ba","#12":"0a/2e/970984ebfff54cde905ebec5f5232da1","#13":"33/33/f3c29dbbe32d481990d527889fae4284","#14":"03/21/7921af6212d54638a36df337d510e2ab","#15":"34/23/74ff94199ceb4bc6a4cf787b9ed53841","#16":"29/28/14d00d5f4b044d03986bca314aeb6124","#17":"28/23/f31d0e890fd149b8870d535cb842e8c3","#18":"0f/1a/c807bf5b0ef34ff78c2e75f688d275ee","#19":"04/36/777a3aa3569c40d5a9841da0737181b8","#20":"07/3a/ae4e759f4089454a9dc9a9e61049588e","#21":"24/07/f2b17187241746db81221d7dc80c8798","#22":"09/36/5556337c7cd54e79ad56e91fa48d12b9","#23":"3a/15/8f1e428ef6d047a7b7cdfedfb0ead158","#24":"17/06/a2f3eb4826494552a02bb80980ece9cf","#25":"3b/02/80badc37dfd74e709b96c7e50addd9f0","#26":"15/0b/d4e6f134c01e4ed3a1db25bb29b9d544","#27":"34/3f/84d0e2c3d5a4463e9f51c9451b995f56","#28":"1b/0b/aef84419a40f4b4d914fa46bae230b8e","#29":"33/0c/539c0f50333d457189dca97cac2a6e64","#30":"38/07/de46d1a4e81b42329b7344ce88ddd8e2","#31":"19/2e/c610e91d322f429d92a3a025e92731bf","#32":"36/05/38f58e48df5447baab1e518ca74274c3","#33":"1b/10/623c761cd16645a892a34bc55e6ede3c","#34":"2d/00/7c12cf4a0a2c43f6bc07399f03d2abe9","Annual #1":"1e/1f/a16ca171b825441f8d68d409695f502e"},
    "gwen-gs-2018": {"#1":"26/07/d72b5cf5e30e4be5b8bcf18cd7293b22","#2":"3b/2b/278f08ba1cbe434888e5891256c4deb5","#3":"03/05/a511f279ec6d414797de2f4c343c296c","#4":"31/03/430da069499e459598f7ab59611d0e22","#5":"1b/14/e1f8bdb942fd46d688177236ac2ec2eb","#6":"26/22/bcf996a968cb4098ad6fcdc012d6c32f","#7":"0f/19/c35de71970844c4eb4183633fe168021","#8":"21/30/2be4cd8f328a48d09ee50e65cb356819","#9":"1b/1f/a885cbbdb85141af9754fa8e4753b7a9","#10":"04/13/e079c739387b421f8ff814ca08143a37"},
    "gwen-gs-2019": {"#1":"28/3d/1773f1fc30094f9b90ab966856dca76f","#2":"05/27/70c5d6b382804a40b717318c9d6a940a","#3":"14/17/fc48fcafb8f34e26ad5265ae10224510","#4":"00/0c/0d69be4b7783435aa52ec7977bc86753","#5":"3b/18/01d1ef3a47f1427285c38573340f7e75","#6":"22/23/01afc35891814cc9824fbd9a116c85b7","#7":"27/06/a60401ec94cd407b89c76d054de29374","#8":"0e/21/daaa35a890f34383a3d2c02a289a2d42","#9":"2d/06/6e47f41754304534b3ecdff8a29b9bf0","#10":"2a/28/938cd208cd004f60ae9f9fb7538cae84","Annual 2019":"10/0a/c93829447efc4e6b9ae002c2aed28b87"},
    "gwen-gwen-stacy": {"#1":"2e/08/bdc7d7942cf1468a809dfeff942b00b3","#2":"34/0f/7f171b36b92b4e369ed09a722f6fe308"},
    "gwen-gwenverse": {"#1":"3f/15/cea45fc8ae174993aff0c2a7cf06204f","#2":"06/16/930501000ebf4256988db9b58c575089","#3":"30/17/68e1decbde304b69a54cdac34785cff8","#4":"39/0f/6010c5361de34c65a5c590267805fd01","#5":"30/1d/fc124060ff584806833e6613f9abea15"},
    "gwen-shadow-clones": {"#1":"19/33/b66eb88894f943899d17eacfeba872d2","#2":"29/0a/d35d73b5d05542c9a8d57b02315472b0","#3":"38/26/c51c88fd497048fabe3b72eed5eb8939","#4":"3e/37/c170d24e43024497bfc13dc0e799f9a2","#5":"02/10/4e2da69a69ff440fb739119fa7ec2c2c"},
    "gwen-annual-2023": {"#1":"38/07/d9fb7226f500452c9bc4944155ee307b"},
    "gwen-smash": {"#1":"39/1b/cb5537f559624925bd3335fa8897d681","#2":"14/1c/81c8d46c1c3b404d94146813748b83fc","#3":"0f/39/a41160ab88b041ffa1e979f35e02fb42","#4":"1c/2e/18bff5ae68de478e9b7aa8e04d606a37"},
    "gwen-giant-size": {"#1":"0d/03/b507f72e450448cb935743de8bc0ffbe"},
    "gwen-gs-2024": {"#1":"1c/25/d02c04865f4f430c8f3196bfd93b31ff","#2":"01/0e/95b01f7c7fe54808bb933e918bced8c5","#3":"0c/2a/fb29fdaa6bf74b15a64fb75fce718211"}
};
const SPIDER_GWEN_SERIES = [
    { vol: "gwen-v1", nombre: "Spider-Gwen Vol. 1", anios: "2014-2015", era: "marvel-realidades-alternativas", rangos: [[1,5]], alias: ["Spider-Gwen Vol. 2014"], verificado: true },
    // Vol. 2: #0-34 más Annual #1 (2016).
    { vol: "gwen-v2", nombre: "Spider-Gwen Vol. 2", anios: "2015-2018", era: "marvel-realidades-alternativas", rangos: [[0,34]], extras: ["Annual #1"], alias: ["Spider-Gwen Vol. 2015"], verificado: true },
    { vol: "gwen-gs-2018", nombre: "Spider-Gwen: Ghost-Spider", anios: "2018-2019", era: "marvel-actualidad", rangos: [[1,10]], verificado: true },
    { vol: "gwen-gs-2019", nombre: "Ghost-Spider", anios: "2019-2020", era: "marvel-actualidad", rangos: [[1,10]], extras: ["Annual 2019"], verificado: true },
    // Año deducido del orden de carga en Whakoom; confirmar.
    { vol: "gwen-gwen-stacy", nombre: "Gwen Stacy", anios: "2020", era: "marvel-actualidad", rangos: [[1,2]], verificado: false },
    { vol: "gwen-gwenverse", nombre: "Spider-Gwen: Gwenverse", anios: "2022", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "gwen-shadow-clones", nombre: "Spider-Gwen: Shadow Clones", anios: "2023", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "gwen-annual-2023", nombre: "Spider-Gwen Annual (2023)", anios: "2023", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "gwen-smash", nombre: "Spider-Gwen: Smash", anios: "2023-2024", era: "marvel-actualidad", rangos: [[1,4]], verificado: true },
    { vol: "gwen-giant-size", nombre: "Giant-Size Spider-Gwen", anios: "2024", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    // Whakoom lista solo #1-3 (serie con más números): ampliar.
    { vol: "gwen-gs-2024", nombre: "Spider-Gwen: The Ghost-Spider", anios: "2024-2025", era: "marvel-actualidad", rangos: [[1,3]], verificado: false },
];
SPIDER_GWEN_SERIES.forEach(s => { s.portadas = SPIDER_GWEN_PORTADAS[s.vol]; });
const SPIDER_GWEN_ENTRADAS = construirEntradasRun(SPIDER_GWEN_SERIES, "spider-gwen-run-usa");
poblarBotonesVolumenRun("spider-gwen-run-usa", SPIDER_GWEN_SERIES);
