// ============================================================
// X-MEN (MARVEL) - RUN COMPLETO EN USA. Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Una tarjeta por número de las series principales de los X-Men (sin series de personajes con cartilla propia).
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, numeros, extras, alias, unico, estricto, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado.
// Portadas: ediciones USA de Whakoom (dic. 2026); valor = ruta dentro de https://i1.whakoom.com/large/ (sin .jpg).
//   Por ahora solo hay portada del primer número de cada serie (y de los anuales de Uncanny/X-Men Vol. 2); el resto hereda la del primero. Pendiente: portada número a número.
// REGLA DE CRONOLOGÍA: orden por año de publicación original (series completas ordenadas por año de inicio, sin reordenar números dentro de una serie).
//   Notas de cronología interna: X-Men Forever (2009-11) es una continuación alternativa de la etapa Claremont/Lee (tras X-Men Vol. 2 #3 y Uncanny #279): va en Realidades Alternativas.
//   Generation X transcurre junto a los X-Men de los 90; "X-Men: The End" es un futuro alternativo (Book One-Three).
// Numeración de volúmenes (la de Marvel Database, que es la que usan los "Contiene" de RECOPILA_MARVEL):
//   The X-Men Vol. 1 #1-141 (1963-81) y Uncanny X-Men Vol. 1 #142-544 (1981-2011); X-Men Vol. 2 #1-113 (1991-2001), New X-Men #114-156 (2001-04),
//   X-Men Vol. 2 #157-207 (2004-08; la bibliografía lo llama "Vol. 3" pero Marvel mantiene la numeración corrida) y X-Men Legacy Vol. 1 #208-275 (2008-12).
//   X-Men Vol. 3 = 2010-13 (Gischler), Vol. 4 = 2013-15 (Wood), Vol. 5 = 2019-21 (Hickman), Vol. 6 = 2021-24, Vol. 7 = 2024- (From the Ashes).
//   Uncanny Vol. 2 = 2011-12, Vol. 3 = 2013-15, Vol. 4 = 2016-17, Vol. 5 = 2018-19, Vol. 6 = 2024-. Astonishing: Vol. 1 = 2004-13 (Whakoom: Vol. 3), Vol. 2 = 2017-19 (Whakoom: Vol. 4).
// Omitido: reimpresiones (The X-Men #67-93 son reimpresiones de la etapa original; los Marvel Tales), series de personajes (Wolverine, Cyclops, Jean Grey...),
//   X-Factor, New Mutants, X-Force, Excalibur, Marauders, Fallen Angels, Hellions, Wolverine and the X-Men, X-Men Legacy Vol. 2-3, Immortal X-Men, Avengers vs. X-Men (ya es evento). Ver claude/run-usa-x-men.md.
// Cortes de era (fecha de publicación según Whakoom): The X-Men #1-66 y Annual #1 = Plata; #94 en adelante = Bronce hasta Uncanny #200 (dic. 1985);
//   Uncanny #201 (ene. 1986) a #375 = Moderna I; #376 (ene. 2000) a #519 = Moderna II; #520 (ene. 2010) en adelante = Actualidad.
//   X-Men Vol. 2: #1-95 Moderna I; #96 (ene. 2000) a Legacy #231 Moderna II; Legacy #232 (ene. 2010) en adelante Actualidad.
// ============================================================
const _xa = (a, b, e) => Array.from({ length: b - a + 1 }, (_, i) => ["Annual #" + (a + i), e]);
const _XP = "marvel-edad-plata", _XB = "marvel-edad-bronce", _X1 = "marvel-edad-moderna-1", _X2 = "marvel-edad-moderna-2", _XA = "marvel-actualidad", _XR = "marvel-realidades-alternativas";
const XMEN_PORTADAS = {
    "xm-v1": {"#1":"00/2e/7ade95cd8507483b92b6bb187149c8fb","#94":"35/32/2919d279dd7f473e81c3aa96fa7b9ed7","Annual #1":"33/0a/61e5a1f4ed3d4968bda0c3d4c8e24d5b","Annual #2":"16/05/1b532b6599974ab681e8e0d6871480ec"},
    "xm-gs": {"#1":"28/2d/6f8df13ca1c4445d9fe68a824b5a6174","#2":"3a/19/9fd53f415c9a4966a5ade97b0a850ea0"},
    "xm-uxm": {"#142":"12/13/ae3b0f99531d4ca0bf1c2cbd566b24f4","#-1":"25/21/9ad7f3e25dee49b2a9fda4328b8eb9ee","#534.1":"36/0c/3f129327d999445f9c729e3a010bcb6e",
        "Annual #3":"1b/35/9282769ff0684dd7897c8d14ba65e576","Annual #4":"3a/37/24a8dbb9f30049e49d4ffe7fde569a61","Annual #5":"0f/12/f33d17ccbaaa47f5833d3f60e0d58cca","Annual #6":"12/39/d09dbc5661be45429a701bf7d199edc9","Annual #7":"0b/0d/696c7a8171494caab3dd53c232a9b977","Annual #8":"27/05/e4c1ca8b47424abdaf03a6021b98744b","Annual #9":"19/13/3e3b2eeb8f6146e5a440b166ac9d07d5","Annual #10":"34/3f/4c4c7d4a89e345aa808b491fd47afbf1","Annual #11":"13/33/3118dfe5914d41458aea6914dab76a8f","Annual #12":"20/02/67e6eb0582164bd7a87594ee1aeb71c8","Annual #13":"01/0a/c19b0f0db1d24f08910d179df5003973","Annual #14":"1f/15/d741fa10e9ec4ef298fa98256503671e","Annual #15":"1e/0f/76739e18f0fe447aafea18112155874f","Annual #16":"36/23/dc2efa1bf62d4f09b1dff39872867dc3","Annual #17":"3e/29/92c7b275628b4fd19bd6b20bcc7f8332","Annual #18":"34/23/a5d4b951be9c4c0d9f916b3e62a470fd","Annual #19":"08/29/22d64bb8f93e4e3e96662588d44c353c","Annual #20":"11/1f/69e513b654a643b2906741c588e6c8d4","Annual #21":"28/2e/0d744bd773894c309959e88560123071","Annual #22":"01/31/019bb59318044d0dada8f6520cd2d2e8","Annual #23":"13/2a/fdf3b42c515143bab8bebb04922ba800","Annual #24":"21/16/249d0c83f96f437583cff1f6faac6245","Annual 2001":"04/00/2d9ecc14d353418fbdf2889e6e67baae","Annual #26":"04/23/8fe0e7edbf2c49f983081770608ce09f","Annual #27":"1d/22/2fb6b61de65e47d184240b2c885be33f","Annual #28":"13/09/cc2bdfd509bc4106aa7aeb1eb55b1157"},
    "xm-v2": {"#1":"1f/22/e57dfd36e7a04dfaa41cec1b8fc39c74","#-1":"29/1e/1cf836b4e9844c77bbfb4eec869e2ba3","Annual #1":"10/1b/4a1b6155fc0142c2b5938f8f864a6957","Annual #2":"0a/3b/e7782dadc86d4ff88cc1997a35d1a268","Annual #3":"3f/13/fb97e1e4570849758263b45872bb8019","Annual 1995":"2b/0b/c510a8f897d642b3b043c65beddcbf48","Annual 1996":"16/04/e8cdf8473ec04f35ae7076bc01307c71","Annual 1997":"1c/2e/1ffe18931a134a4999c3d36f9bcc7f48","Annual 1998":"14/2a/3753cf6a94704a8dbafa9319fae199b4","Annual 1999":"34/27/683e22f7df4043658fd46e6d5eefc676","Annual 2000":"2a/05/916299be9ead4ed697fee3951a230942"},
    "xm-gx": {"#1":"05/1a/95ae928765ad4fb79a092097acfab9d8","#-1":"1d/32/0f5ecc35b0664693882443f19eb7bb4d"},
    "xm-prime95": {"#1":"31/35/4bab1094d26a48689446ea6b009bf427"},
    "xm-nxm": {"#114":"11/2b/9e01ac5383eb4594be5c07541429c085"},
    "xm-v2b": {"#157":"2e/23/c58ad0ca5e8445faae33d500e65a5ef4","Annual 2007":"17/16/abdb39eccbc145e6bf4732f95b4c0d37"},
    "xm-ast1": {"#1":"16/3c/4a28be0cad034f4b8d84adc931f37605"},
    "xm-end1": {"#1":"2c/36/65f8138ee6204dbf9b846659d1218f0a"},
    "xm-endsong": {"#1":"33/05/60eabde4dc16461f99c979bbdd49efd1"},
    "xm-end3": {"#1":"23/28/450fa107cdb3404293233a70a9df3864"},
    "xm-mc": {"#1":"1c/10/1cb6a75e9fad478cb8f61c1e68936957"},
    "xm-legacy": {"#208":"3e/38/506b889b452f421d9bf6f117b304a8cd"},
    "xm-forever": {"#1":"19/15/ed4d761d57f54a23a8cd7dc1ca89968c","Annual #1":"3d/0f/f671f5c0ceab4974826ba8d3b51e2fc2"},
    "xm-mw": {"#1":"2c/1c/b3da859be64349898d8fdd601d053310"},
    "xm-v3": {"#1":"13/15/e06681e88b3d4508bae89c37c9130ad3"},
    "xm-scprep": {"#1":"1d/07/b40aefa2cd8849c2acd1ccf5f107e543"},
    "xm-sc": {"#1":"1c/3d/20a54b75aac14b72b97ab3121d7b0acc"},
    "xm-forever2": {"#1":"29/35/484eb6197021469fb9ac6c856d0ad4a2"},
    "xm-uxm2": {"#1":"3c/15/cf616d5dbc0f4a279bd6e6ada46732c1"},
    "xm-prelude": {"#1":"20/00/8f1efa503ff54f149ac0625e795d7733"},
    "xm-schism": {"#1":"2a/0a/c405239375984f19b12f96d976c8bc59"},
    "xm-regen": {"#1":"18/24/0946afc31bd143eeb91f6c7c907eac9c"},
    "xm-anxm1": {"#1":"36/36/a7be7219d1d149e1843bc0025ad353bf","Annual #1":"30/1e/d580e4157aab43e184de5874fe48125a"},
    "xm-uxm3": {"#1":"2e/19/ad9b6f487e9941838004c72212350e6a"},
    "xm-v4": {"#1":"25/35/7f4dea422c4d431b91d6f9f768b8a92d"},
    "xm-amx2": {"#1":"3c/1a/56fdd30d1ca147ec8da6e601033056a8"},
    "xm-extra": {"#1":"2b/16/2e4b276a492149aeb48f51895092670f"},
    "xm-anxm2": {"#1":"3c/26/4cc7c5015bf7465d866fa4dc6e800595"},
    "xm-uxm4": {"#1":"05/2e/a9c817460b094ea49c13359fb77fc4b2"},
    "xm-ast2": {"#1":"30/18/e99d441726c84f7ba3f88999a80c1a12"},
    "xm-gold": {"#1":"25/1d/a20dc50396554633b9a678ee069fe227"},
    "xm-blue": {"#1":"35/0a/50260d910c6d4af8a7e40a1459878a5c"},
    "xm-prime17": {"#1":"2d/2f/f395e5de1f174f95bfdb63d4b3978f34"},
    "xm-gx2": {"#1":"03/12/dfc649b811414f8a894ea7025b3cf1e9","#85":"23/3e/e6c7055b795d4ef384162812def000b5"},
    "xm-uxm5": {"#1":"09/23/d45b8141fc414036b9197dc6fbf1a164"},
    "xm-red": {"#1":"3e/20/69d0a9fd119d433098f53a67ea53e04a","Annual #1":"24/3c/6048117446e54e319860ad74ed1bd277"},
    "xm-hox": {"#1":"0d/1d/b9083ab5bf634cb38d0f7e7b3d13639c"},
    "xm-pox": {"#1":"0d/20/f8098a14a23f4e36bed0029432e0d169"},
    "xm-v5": {"#1":"2f/25/44d45c13ead646998936f50d5b912c43"},
    "xm-v6": {"#1":"27/01/977a247e6dce495c9895db5466936db2"},
    "xm-red2": {"#1":"0c/16/33f3d95293ee49ed8acf6bc8c8b4dde2"},
    "xm-fall": {"#1":"27/3d/17f2b64f0a794213bf946988bcbef63d"},
    "xm-mag": {"#1":"1f/21/7b6bfb6773ad4e448163c89bf86b5cdd"},
    "xm-rise": {"#1":"0f/1f/2919c78085534e598b18e270da6d45d8"},
    "xm-v7": {"#1":"1e/04/02825925f1b642fb91c8c5475f8330b2"},
    "xm-uxm6": {"#1":"37/3e/6c0f32f7a8004b0c9fbcc80b4c208f69"},
    "xm-exc": {"#1":"27/13/9fb3d24faaf742feacf54eebb2141643"},
};
const XMEN_SERIES = [
    // The X-Men #1-66 (1963-70) y #94-141 (1975-81). #67-93 son reimpresiones (omitidas). Annual #1 (jul. 1970) y #2 (1971).
    { vol: "xm-v1", nombre: "The X-Men Vol. 1", anios: "1963-1981", era: _XB, rangos: [[1, 66, _XP], [94, 141]], extras: [["Annual #1", _XP], ["Annual #2", _XB]], alias: ["X-Men Vol. 1", "X-Men"], verificado: true },
    // Giant-Size X-Men: Whakoom solo lista #1-4; #1 es el de la nueva formación (1975); #2-5 se cargan por pedido (se cree que son reimpresiones), sin confirmar.
    { vol: "xm-gs", nombre: "Giant-Size X-Men", anios: "1975-1976", era: _XB, rangos: [[1, 5]], alias: ["Giant Size X-Men", "Giant-Size X-Men Vol. 1"], estricto: true, verificado: false },
    // Uncanny X-Men #142-544 (1981-2011). #-1 (jul. 1997), #534.1 y Annual #3-28 (Whakoom: #25 figura como "2001").
    { vol: "xm-uxm", nombre: "Uncanny X-Men Vol. 1", anios: "1981-2011", era: _XB, rangos: [[142, 200, _XB], [201, 375, _X1], [376, 519, _X2], [520, 544, _XA]],
      extras: [["#-1", _X1], ["#534.1", _XA]].concat(_xa(3, 9, _XB), _xa(10, 23, _X1), [["Annual #24", _X2], ["Annual 2001", _X2], ["Annual #26", _X2], ["Annual #27", _X2], ["Annual #28", _XA]]),
      alias: ["The Uncanny X-Men", "Uncanny X-Men Vol. 1"], verificado: true },
    // X-Men Vol. 2 #1-113 (1991-2001). #1 tiene cinco portadas (Whakoom #1A-#1E: se carga como #1). #1/2 (1998, promocional), #-1 (jul. 1997).
    { vol: "xm-v2", nombre: "X-Men Vol. 2", anios: "1991-2001", era: _X1, rangos: [[1, 95, _X1], [96, 113, _X2]],
      extras: [["#-1", _X1], ["#1/2", _X1]].concat(_xa(1, 3, _X1), [["Annual 1995", _X1], ["Annual 1996", _X1], ["Annual 1997", _X1], ["Annual 1998", _X1], ["Annual 1999", _X1], ["Annual 2000", _X2]]),
      verificado: false },
    // Generation X #1-75 (1994-2001). El corte de era (#59, ene. 2000) es aproximado: las fechas de Whakoom son irregulares.
    { vol: "xm-gx", nombre: "Generation X", anios: "1994-2001", era: _X1, rangos: [[1, 58, _X1], [59, 75, _X2]], extras: [["#-1", _X1], ["#1/2", _X1]], estricto: true, verificado: false },
    // X-Men Prime (jul. 1995): one-shot que abre la saga Era de Apocalipsis / vuelta al universo normal.
    { vol: "xm-prime95", nombre: "X-Men Prime (1995)", anios: "1995", era: _X1, rangos: [[1, 1]], unico: true, alias: ["X-Men Prime"], verificado: false },
    // New X-Men #114-156 (2001-04, Morrison; continúa la numeración de X-Men Vol. 2).
    { vol: "xm-nxm", nombre: "New X-Men", anios: "2001-2004", era: _X2, rangos: [[114, 156]], alias: ["New X-Men Vol. 1"], estricto: true, verificado: true },
    // X-Men Vol. 2 #157-207 (2004-08). Annual 2007 (Whakoom: "X-Men Annual Vol 2 #2007"), sin confirmar.
    { vol: "xm-v2b", nombre: "X-Men Vol. 2", anios: "2004-2008", era: _X2, rangos: [[157, 207]], extras: ["Annual 2007"], alias: ["X-Men Vol. 2"], verificado: false },
    // Astonishing X-Men Vol. 1 #1-68 (2004-13, Whedon/Cassaday, Ellis, Gischler...). Corte 2010: #34 (30/06/2010).
    { vol: "xm-ast1", nombre: "Astonishing X-Men Vol. 1", anios: "2004-2013", era: _X2, rangos: [[1, 33, _X2], [34, 68, _XA]], alias: ["Astonishing X-Men", "Astonishing X-Men Vol. 3"], estricto: true, verificado: true },
    // X-Men: The End (futuro alternativo, 2004-06): Book One #1-6, Book Two #1-6 y Book Three #1-6. Book Two sin ficha propia consultada en Whakoom.
    { vol: "xm-end1", nombre: "X-Men: The End Book One - Dreamers & Demons", anios: "2004-2005", era: _X2, rangos: [[1, 6]], alias: ["X-Men: The End Book One", "X-Men The End Book One"], verificado: true },
    { vol: "xm-endsong", nombre: "X-Men: Phoenix - Endsong", anios: "2005", era: _X2, rangos: [[1, 5]], alias: ["X-Men: Phoenix Endsong", "Phoenix Endsong", "X-Men: Phoenix: Endsong"], verificado: true },
    { vol: "xm-end2", nombre: "X-Men: The End Book Two - Heroes & Martyrs", anios: "2005", era: _X2, rangos: [[1, 6]], alias: ["X-Men: The End Book Two", "X-Men The End Book Two"], verificado: false },
    { vol: "xm-end3", nombre: "X-Men: The End Book Three - Men & X-Men", anios: "2006", era: _X2, rangos: [[1, 6]], alias: ["X-Men: The End Book Three", "X-Men The End Book Three"], verificado: true },
    // Messiah Complex (dic. 2007): one-shot + los episodios dentro de X-Men Vol. 2 #205-207, Legacy #208-... (ya cargados) y las otras series (no incluidas).
    { vol: "xm-mc", nombre: "X-Men: Messiah Complex", anios: "2007", era: _X2, rangos: [[1, 1]], unico: true, alias: ["X-Men Messiah Complex", "Messiah Complex"], verificado: true },
    // X-Men Legacy Vol. 1 #208-275 (2008-12; Whakoom lo une con X-Men Vol. 2 y New X-Men). Corte 2010: #232.
    { vol: "xm-legacy", nombre: "X-Men Legacy Vol. 1", anios: "2008-2012", era: _X2, rangos: [[208, 231, _X2], [232, 275, _XA]], extras: [["#260.1", _XA]], alias: ["X-Men Legacy", "X-Men: Legacy", "X-Men: Legacy Vol. 1"], estricto: true, verificado: true },
    // X-Men Forever (2009-10, Claremont/Grummett): continuación alternativa de la etapa Claremont/Lee. Realidades Alternativas.
    { vol: "xm-forever", nombre: "X-Men Forever", anios: "2009-2010", era: _XR, rangos: [[1, 24]], extras: ["Annual #1"], alias: ["X-Men Forever Vol. 1"], verificado: true },
    // X-Force/Cable: Messiah War (may. 2009): one-shot; el resto del evento está en X-Force y Cable (cartillas aparte).
    { vol: "xm-mw", nombre: "X-Force/Cable: Messiah War", anios: "2009", era: _X2, rangos: [[1, 1]], unico: true, alias: ["Messiah War"], verificado: false },
    // X-Men Vol. 3 (2010-13, Gischler/Gillen...): #1-41. Whakoom solo tiene la edición de portadas variantes (confirma #41); decimales (.1) no cargados.
    { vol: "xm-v3", nombre: "X-Men Vol. 3", anios: "2010-2013", era: _XA, rangos: [[1, 41]], alias: ["X-Men Vol. 2010"], verificado: false },
    { vol: "xm-scprep", nombre: "X-Men: Second Coming - Prepare", anios: "2010", era: _XA, rangos: [[1, 1]], unico: true, alias: ["X-Men: Second Coming Prepare", "Second Coming: Prepare"], verificado: false },
    { vol: "xm-sc", nombre: "X-Men: Second Coming", anios: "2010", era: _XA, rangos: [[1, 2]], alias: ["Second Coming"], verificado: true },
    // X-Men Forever 2 (2010-11): segunda serie de Claremont en la misma continuidad alternativa.
    { vol: "xm-forever2", nombre: "X-Men Forever 2", anios: "2010-2011", era: _XR, rangos: [[1, 16]], verificado: true },
    // Uncanny X-Men Vol. 2 (2011-12, Gillen) #1-20; Whakoom solo tiene portadas variantes (confirma #20); decimales no cargados.
    { vol: "xm-uxm2", nombre: "Uncanny X-Men Vol. 2", anios: "2011-2012", era: _XA, rangos: [[1, 20]], alias: ["Uncanny X-Men Vol. 2011"], verificado: false },
    { vol: "xm-prelude", nombre: "X-Men: Prelude to Schism", anios: "2011", era: _XA, rangos: [[1, 4]], verificado: true },
    { vol: "xm-schism", nombre: "X-Men: Schism", anios: "2011", era: _XA, rangos: [[1, 5]], alias: ["Schism"], verificado: true },
    { vol: "xm-regen", nombre: "X-Men: Regenesis", anios: "2011", era: _XA, rangos: [[1, 1]], unico: true, verificado: true },
    // All-New X-Men Vol. 1 (2012-15, Bendis) #1-41 y Annual #1 (dic. 2014).
    { vol: "xm-anxm1", nombre: "All-New X-Men Vol. 1", anios: "2012-2015", era: _XA, rangos: [[1, 41]], extras: ["Annual #1"], alias: ["All-New X-Men", "All New X-Men"], verificado: true },
    // Uncanny X-Men Vol. 3 (2013-15, Bendis) #1-35; #600 (2015, numeración histórica) sin confirmar.
    { vol: "xm-uxm3", nombre: "Uncanny X-Men Vol. 3", anios: "2013-2015", era: _XA, rangos: [[1, 35]], extras: ["Legacy #600"], alias: ["Uncanny X-Men Vol. 2013"], verificado: false },
    { vol: "xm-v4", nombre: "X-Men Vol. 4", anios: "2013-2015", era: _XA, rangos: [[1, 26]], alias: ["X-Men Vol. 2013"], verificado: true },
    { vol: "xm-amx2", nombre: "Amazing X-Men Vol. 2", anios: "2013-2015", era: _XA, rangos: [[1, 19]], alias: ["Amazing X-Men"], estricto: true, verificado: true },
    { vol: "xm-extra", nombre: "Extraordinary X-Men", anios: "2015-2017", era: _XA, rangos: [[1, 20]], verificado: true },
    { vol: "xm-anxm2", nombre: "All-New X-Men Vol. 2", anios: "2015-2017", era: _XA, rangos: [[1, 19]], alias: ["All-New X-Men Vol. 2015"], verificado: true },
    { vol: "xm-uxm4", nombre: "Uncanny X-Men Vol. 4", anios: "2016-2017", era: _XA, rangos: [[1, 19]], alias: ["Uncanny X-Men Vol. 2016"], verificado: true },
    { vol: "xm-ast2", nombre: "Astonishing X-Men Vol. 2", anios: "2017-2018", era: _XA, rangos: [[1, 17]], alias: ["Astonishing X-Men", "Astonishing X-Men Vol. 4"], estricto: true, verificado: true },
    { vol: "xm-gold", nombre: "X-Men Gold", anios: "2017-2018", era: _XA, rangos: [[1, 36]], alias: ["X-Men: Gold"], estricto: true, verificado: true },
    { vol: "xm-blue", nombre: "X-Men Blue", anios: "2017-2018", era: _XA, rangos: [[1, 36]], alias: ["X-Men: Blue"], estricto: true, verificado: true },
    { vol: "xm-prime17", nombre: "X-Men Prime (2017)", anios: "2017", era: _XA, rangos: [[1, 1]], unico: true, alias: ["X-Men Prime"], verificado: true },
    // Generation X Vol. 2 (2017-18): Whakoom lista #1-9 y #85-87 (numeración histórica), sin confirmar.
    { vol: "xm-gx2", nombre: "Generation X Vol. 2", anios: "2017-2018", era: _XA, rangos: [[1, 9], [85, 87]], alias: ["Generation X Vol. 2017"], estricto: true, verificado: false },
    { vol: "xm-uxm5", nombre: "Uncanny X-Men Vol. 5", anios: "2018-2019", era: _XA, rangos: [[1, 22]], alias: ["Uncanny X-Men Vol. 2018"], verificado: true },
    { vol: "xm-red", nombre: "X-Men Red Vol. 1", anios: "2018-2019", era: _XA, rangos: [[1, 11]], extras: ["Annual #1"], alias: ["X-Men Red"], verificado: true },
    // Dawn of X: solo las series de X-Men principales (House of X / Powers of X y X-Men Vol. 5). Marauders, Excalibur, New Mutants, X-Force, Fallen Angels y Hellions: cartillas aparte.
    { vol: "xm-hox", nombre: "House of X", anios: "2019", era: _XA, rangos: [[1, 6]], verificado: true },
    { vol: "xm-pox", nombre: "Powers of X", anios: "2019", era: _XA, rangos: [[1, 6]], verificado: true },
    { vol: "xm-v5", nombre: "X-Men Vol. 5", anios: "2019-2021", era: _XA, rangos: [[1, 21]], alias: ["X-Men Vol. 2019"], verificado: true },
    { vol: "xm-v6", nombre: "X-Men Vol. 6", anios: "2021-2024", era: _XA, rangos: [[1, 35]], alias: ["X-Men Vol. 2021"], verificado: true },
    { vol: "xm-red2", nombre: "X-Men Red Vol. 2", anios: "2022-2023", era: _XA, rangos: [[1, 18]], alias: ["X-Men Red"], verificado: true },
    // Fall of X / Resurrection of Magneto (2024), cierre de la etapa Krakoa.
    { vol: "xm-fall", nombre: "Fall of the House of X", anios: "2024", era: _XA, rangos: [[1, 5]], verificado: true },
    { vol: "xm-mag", nombre: "Resurrection of Magneto", anios: "2024", era: _XA, rangos: [[1, 4]], verificado: true },
    { vol: "xm-rise", nombre: "Rise of the Powers of X", anios: "2024", era: _XA, rangos: [[1, 5]], verificado: true },
    // X-Men Vol. 7 (2024-, From the Ashes, Jed MacKay): Whakoom lista #1-46 (dic. 2026), sin cotejar con el calendario.
    { vol: "xm-v7", nombre: "X-Men Vol. 7", anios: "2024-actualidad", era: _XA, rangos: [[1, 46]], alias: ["X-Men Vol. 2024"], verificado: false },
    { vol: "xm-uxm6", nombre: "Uncanny X-Men Vol. 6", anios: "2024-actualidad", era: _XA, rangos: [[1, 42]], alias: ["The Uncanny X-Men Vol. 6", "Uncanny X-Men Vol. 2024"], verificado: false },
    { vol: "xm-exc", nombre: "Exceptional X-Men", anios: "2024-2025", era: _XA, rangos: [[1, 13]], verificado: false },
];
XMEN_SERIES.forEach(s => { s.portadas = XMEN_PORTADAS[s.vol]; });
const XMEN_ENTRADAS = construirEntradasRun(XMEN_SERIES, "x-men-run-usa");
poblarBotonesVolumenRun("x-men-run-usa", XMEN_SERIES);
