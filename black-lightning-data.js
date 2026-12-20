// ============================================================
// BLACK LIGHTNING (Jefferson Pierce) - RUN EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Antes de cargar se chequeó título por título contra listaMedia y todos los *-data.js: no había nada de la serie propia de Black Lightning cargado.
// Cargado (Whakoom, existencia, numeración y portadas), orden de publicación:
//   Black Lightning Vol. 1 (1977-78, Tony Isabella / Trevor von Eeden) #1-11; Black Lightning Vol. 2 (1995-96, Tony Isabella) #1-13;
//   Black Lightning: Year One (2009, Jen Van Meter) #1-6; Black Lightning: Cold Dead Hands (2017-18, Tony Isabella) #1-6;
//   Black Lightning / Hong Kong Phooey Special (2018, one-shot); Black Lightning Vol. 3 (2024-25, "The Standard") #1-5.
// NO CARGADO: tomos (Brick City Blues, Year One TPB, Cold Dead Hands TPB, The Standard), variant covers, Outsiders (otro run), primeras apariciones y
//   apariciones en Batman and the Outsiders / Justice League / DC Universe Presents #3 (2011) (Black Lightning and Blue Devil).
// Alias: Vol. 1-3 usan el alias por defecto; el resto va soloNombre. "Black Lightning #1 (1983-84)" de un Contiene no matchea Vol. 1 (el filtro por año lo descarta).
// Fuentes: Whakoom (portadas y numeración), Wikipedia (Black Lightning (comics)), dic. 2026.
// ============================================================
const BLACK_LIGHTNING_PORTADAS = {
    "bl-v1": {"#1":"01/32/6cdd7ea9eda34b4284aa6b732e389088","#2":"2a/2b/08ed571bd10146e088ddca906ea1ab9a","#3":"02/00/c9f4bb45d1c6494389923d42bd7323f7","#4":"1d/28/344b48ce8ce14d0299d0312548d67deb","#5":"1b/12/2d311d764d6f440496ad2228a96dffbb","#6":"32/05/39b2dfdce59a471cbe3686b4af42e7fc","#7":"2b/36/6012e55658de482aa5742812090732b5","#8":"22/3c/1c2fa1211edc432f8ba41010a602ea6a","#9":"2c/31/1c0e8bea85e14d63b05b5af12b83a546","#10":"12/03/ebb3e2aeaa394f319d394ef0f2c71852","#11":"00/1f/7e07491144e3440da0d0c434beeb3c7d"},
    "bl-v2": {"#1":"33/12/4bc061f6af48406e9894177f835e4593","#2":"08/31/ee812a92cda246eeb1d889d934c3bf77","#3":"3e/33/201113f8228f4fc587c0f30afcf4b3d6","#4":"3f/38/c419f6244f07437fad27a0623b909126","#5":"3e/3e/d36eff94ee5b47f09c98d3ee19b6ef28","#6":"31/04/23a5c57b27294d91b0164edf26a5e6d4","#7":"1b/28/2357cc160c6540cbb62e2331c75681b7","#8":"2f/3d/811f35a382e44caaa17183654ca2ff46","#9":"0d/0d/ac4f4dc7e77b4a21a8290b67b548771e","#10":"2f/39/0d7a8377710540678b0bf88cb94f7fa5","#11":"02/02/12cd44eb789e45f588cfd8ffff9324c9","#12":"25/3f/657fbd0ba9b2438ea4bb82d63d2b1647","#13":"15/27/dad823a57a5e472994a0d614019eb396"},
    "bl-yearone": {"#1":"0c/00/2e11ab375f864f07a41ac8ee9c8a5850","#2":"12/10/5db509173d7348558273450d38f96a39","#3":"34/24/48fdffd5a93749c0a69d6de637c855a9","#4":"28/1e/3c1e493f7bd143679d92a3501c46dc87","#5":"2b/0b/9c077ce06c1a46c0b02bf96f3878786f","#6":"17/28/fac0305d31bc47abb75f44b55948181b"},
    "bl-cdh": {"#1":"3b/2d/ddab3dfb78e446ba81db85582960e84c","#2":"21/2c/bb11c05d07a7452b91c1e584173183db","#3":"31/09/fa6fdfda033943b38da1cacc4b2ee911","#4":"32/30/059cefc0085e4f65b6297215796e73e1","#5":"15/25/2213a0cd5bb34c5cb46f52ef5e0426ad","#6":"0b/1a/b91e63e4e25942b280a9d08f1bf3e7c3"},
    "bl-hkp": {"#1":"1c/05/bae4875741334757b051a9ea81953034"},
    "bl-v3": {"#1":"36/0e/2915b2d5de65428297f9281e455b4154","#2":"37/13/396b3cca4c2f41cbba75e2b0426c8cb9","#3":"15/06/07935b2e61904067aa077efdc99342fc","#4":"23/31/956db5fd30394557a4b405676aa33242","#5":"2f/38/dab3d1e838854b5ea6ed98a04d61fdb5"}
};
const BLACK_LIGHTNING_SERIES = [
    { vol: "bl-v1", nombre: "Black Lightning Vol. 1", anios: "1977-1978", era: "pre-crisis", rangos: [[1, 11]], citas: { "Black Lightning #1 (1983-84, con material de 1977)": ["Black Lightning Vol. 1 #1"] }, verificado: true },
    { vol: "bl-v2", nombre: "Black Lightning Vol. 2", anios: "1995-1996", era: "post-crisis", rangos: [[1, 13]], verificado: true },
    { vol: "bl-yearone", nombre: "Black Lightning: Year One", anios: "2009", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "bl-cdh", nombre: "Black Lightning: Cold Dead Hands", anios: "2017-2018", era: "renacimiento", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "bl-hkp", nombre: "Black Lightning / Hong Kong Phooey Special", anios: "2018", era: "renacimiento", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "bl-v3", nombre: "Black Lightning Vol. 3", anios: "2024-2025", era: "dawn-of-dc", rangos: [[1, 5]], verificado: true },
];
BLACK_LIGHTNING_SERIES.forEach(s => { s.portadas = BLACK_LIGHTNING_PORTADAS[s.vol]; });
const BLACK_LIGHTNING_ENTRADAS = construirEntradasRun(BLACK_LIGHTNING_SERIES, "black-lightning-run-usa");
poblarBotonesVolumenRun("black-lightning-run-usa", BLACK_LIGHTNING_SERIES);
