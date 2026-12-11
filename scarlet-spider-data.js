// ============================================================
// SCARLET SPIDER (MARVEL) - RUN COMPLETO EN USA (parte C del run de Spider-Man). Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Ben Reilly / Kaine: minis de 1995, Scarlet Spider (2011-13), Ben Reilly: Scarlet Spider (2017-18) y Ben Reilly: Spider-Man (2024). Scarlet Spiders (2014) está en Spider-Verse.
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, extras, alias, unico, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado.
// Portadas: ediciones USA de Whakoom (dic. 2026); valor = ruta dentro de https://i1.whakoom.com/large/ (sin .jpg).
// ============================================================
const SCARLET_SPIDER_PORTADAS = {
    "ss-v1": {"#1":"35/04/805c30e4589d4ede9d24a38c436fc335","#2":"29/19/5c2235508f2944d28cf5298f360045d7"},
    "ss-web-of": {"#1":"25/0d/1ef2624aec98432986f9105e1e77cd05","#2":"26/24/be690c0aa2504efbbd7d04273d6fb7de","#3":"09/1a/0422169a58014ec4ae3390a656ca044c","#4":"26/3f/924720fc4e7749c9a4c2917c01c697ba"},
    "ss-amazing": {"#1":"0f/3d/38dbcf9746df4d83bccbd552208906f9","#2":"21/33/23e6f9abaaf34b2180521708afd1f7a6"},
    "ss-spectacular": {"#1":"2a/03/92b5901cd9e340d5bdd370a6258b8163","#2":"3d/32/d5435e7cc996483c8d7adb862031a53f"},
    "ss-unlimited": {"#1":"32/18/6a70f209a81f477a919aa8fd4cc8255c"},
    "ss-v2": {"#1":"0f/1e/39fa6753644448b99e8ee247f242070f","#2":"13/1b/3a699263711646aca74d9875b3610999","#3":"35/06/6fed556b6ff44623b6ac5affc1941811","#4":"28/33/b842777e2518400899291995ed58b103","#5":"03/17/2c0ee3de0c0e446895590d917b0d3d22","#6":"2f/27/c521fdd08c0748a280172a075b643214","#7":"30/05/848253b22f9c4c679b0c2a8ea2032a74","#8":"26/35/ed8f85bd5bad42ba977923bac88ab1c0","#9":"15/38/6f46c439317f4c89a504838976f57c25","#10":"14/0c/5025a1de936540998298707fb375d5a6","#11":"18/22/d99a4e4cace743a6a1d5d855486d7305","#12":"3b/19/09f320dd4bff460eb5032b193585a8e9","#12.1":"1d/14/0c223751cdc34355a1967c16dd7051f1","#13":"2c/30/255af74535f141088d29d58002226cf4","#14":"37/1c/df6320ea6dc2433d956a978de8ca01cb","#15":"0b/2b/29634831455c4c61b944bfdc7cc4b582","#16":"36/3f/f3d13d38c26f470582c7c135cf37fca5","#17":"38/10/5fc2692ffc99408586b470f3580f5680","#18":"31/1b/ae3963bdba9f4f6ebb95c4bb26a793cb","#19":"11/1a/87d7f607a7b34ca2b5d251ac8de33ad6","#20":"20/2b/c3d63fd50f8f4343a7d0b5a54e398e16","#21":"30/34/82f5cd8513684881ab4efaa6b905150d","#22":"3a/3e/4a1badc1a08e419484c4743e0df5ab1e","#23":"04/28/81ed8aedb2394572a0a1180b52d22b83","#24":"3f/23/c98d7489dfd3458b9a2292e09f75fd52","#25":"12/08/369e30fa3eaa4dc6aef985bfdaf6a5c8"},
    "ss-ben-reilly": {"#1":"22/38/b3b08588520b453184ef8ba308e648ff","#2":"23/22/cb6809b645254136a7b9859aee725dd8","#3":"36/3b/eddb815ad3ef4c18a2af22e6b3810175","#4":"33/27/a1be7c87c3254163ac4defdacdf71565","#5":"20/21/977072b3b4b84c3083e1f6fc86e28161","#6":"3b/28/90044c2c95854a6db7681b2e5c1a26cc","#7":"18/2d/a3450a5a31a44591a08eb4d196656b23","#8":"18/04/3309514f373c473cbddfe0655d43e9a3","#9":"03/01/d3cfd08f2f874490a569094d0b7749e7","#10":"04/39/7fd57120124646c2946eb7df36d59225","#11":"15/35/dc6e86879ff7479fb703bb5522dea567","#12":"35/19/7e2d34ba131746f3aee8984ec2ec5eef","#13":"0e/32/28be4809f27e4fca96feb97ca39a2259","#14":"28/30/9b58d351f9a64ad2adf51d75facaece1","#15":"1a/28/dd8ea9bfa93f4312b170afc837c71888","#16":"14/38/abdd407485db425092bb857e99395e29","#17":"2f/31/9c24af0539844fbcbc262466951abd70","#18":"11/23/24562091855643c38379e5c06ae5fd60","#19":"17/0d/347bd055d15f4cc3b24060dacd3d1179","#20":"2d/0f/f06a374842d747679ab3a336bb5f8ab0","#21":"3d/23/bde3812d38b9470da4660521512bc9a2","#22":"09/32/ed1d5e1b094b4df3a7a554c011161830","#23":"2f/05/9aca8b634ec74bec9e8da68fe3d1c2f6","#24":"23/11/708d5d59c84a48dfa13d60266f00c8a9","#25":"28/3c/4dd414c924564d9e91981bd0c15bd2ce"},
    "ss-ben-reilly-sm": {"#1":"2b/18/fe177fccba9c415b8073a3dab2c4ffe9","#2":"26/0f/ecf2c00e92254c888c15d70b3ff98368","#3":"35/03/31190ad8e2294303ae43d52524592edf","#4":"10/25/f5901b15c161411fbe053693575d360c","#5":"2d/21/95d582933d984b7ab9c0e247422c2b7f"}
};
const SCARLET_SPIDER_SERIES = [
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ss-v1", nombre: "Scarlet Spider Vol. 1 (1995)", anios: "1995", era: "marvel-edad-moderna-1", rangos: [[1,2]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ss-web-of", nombre: "Web of Scarlet Spider", anios: "1995-1996", era: "marvel-edad-moderna-1", rangos: [[1,4]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ss-amazing", nombre: "The Amazing Scarlet Spider", anios: "1995", era: "marvel-edad-moderna-1", rangos: [[1,2]], verificado: false },
    { vol: "ss-spectacular", nombre: "The Spectacular Scarlet Spider", anios: "1995", era: "marvel-edad-moderna-1", rangos: [[1,2]], verificado: true },
    { vol: "ss-unlimited", nombre: "Scarlet Spider Unlimited", anios: "1995", era: "marvel-edad-moderna-1", rangos: [[1,1]], unico: true, verificado: true },
    // Whakoom: (Vol. 2 2012-2014) #1-25 más #12.1; las fechas de los tomos hablan de 2011-13: confirmar.
    { vol: "ss-v2", nombre: "Scarlet Spider Vol. 2", anios: "2012-2014", era: "marvel-actualidad", rangos: [[1,25]], extras: ["#12.1"], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ss-ben-reilly", nombre: "Ben Reilly: The Scarlet Spider", anios: "2017-2018", era: "marvel-actualidad", rangos: [[1,25]], verificado: false },
    // Año deducido del orden de carga en Whakoom; confirmar.
    { vol: "ss-ben-reilly-sm", nombre: "Ben Reilly: Spider-Man", anios: "2024", era: "marvel-actualidad", rangos: [[1,5]], verificado: false },
];
SCARLET_SPIDER_SERIES.forEach(s => { s.portadas = SCARLET_SPIDER_PORTADAS[s.vol]; });
const SCARLET_SPIDER_ENTRADAS = construirEntradasRun(SCARLET_SPIDER_SERIES, "scarlet-spider-run-usa");
poblarBotonesVolumenRun("scarlet-spider-run-usa", SCARLET_SPIDER_SERIES);
