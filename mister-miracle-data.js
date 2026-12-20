// ============================================================
// MISTER MIRACLE (Scott Free; DC) - RUN EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Antes de cargar se chequeó título por título contra listaMedia y todos los *-data.js: ya estaban en eventos-dc-data.js
// "Mister Miracle Vol. 4" #1-12 (2017-19, Tom King/Mitch Gerads; en Whakoom es "Vol. 4 2017") y "Mister Miracle #1 Director's Cut".
// Por eso la serie de 2017 NO se vuelve a cargar acá y la de Seven Soldiers (2005) va como "Seven Soldiers: Mister Miracle"
// (el nombre "Mister Miracle Vol. 4" ya es la clave de la serie 2017; no se puede renombrar ni duplicar).
// Cargado (Whakoom: existencia, numeración y portadas), orden de publicación:
//   Mister Miracle Vol. 1 (1971-78, Jack Kirby #1-18; #19-25 de otros autores) #1-25; Mister Miracle Special (1987, Evanier/Rude);
//   Mister Miracle Vol. 2 (1989-91) #1-28; Mister Miracle Vol. 3 (1996) #1-7; Seven Soldiers: Mister Miracle (2005-06) #1-4;
//   Mister Miracle: The Great Escape (2022, novela gráfica YA de Varian Johnson y Daniel Isles; Whakoom 623679).
// NO CARGADO / pendientes: Vol. 3 #8 (el pedido lo daba por existente pero Whakoom lista solo 7 números); Annual de Vol. 2 (no figura en Whakoom);
//   tomos (Jack Kirby's Mister Miracle, Mister Miracle by Jack Kirby, Deluxe Edition, DC Compact Comics, Mister Miracle HC/TPB 2017-19) y apariciones en Justice League International.
// Alias: Vol. 1-3 usan el alias por defecto ("Mister Miracle", desambiguado por año). Special, Seven Soldiers y Great Escape van soloNombre.
// Eras: Vol. 1 pre-crisis; Special, Vol. 2, Vol. 3 y Seven Soldiers post-crisis; The Great Escape infinite-frontier.
// Fuentes: Whakoom (portadas y numeración), Wikipedia (Mister Miracle) y Comic Vine, dic. 2026.
// ============================================================
const MISTER_MIRACLE_PORTADAS = {
    "mm-v1": {"#1":"31/0e/27395b3c3f3542b6862b8bcd7279f5fd","#2":"03/3d/48a610c345b04bb8a64650077b7fa4e2","#3":"16/1a/b99946a8201b4867b0acf6af84de3396","#4":"0a/02/1008242a4ee34ac9b7f83f2a46e010d0","#5":"3a/3a/154f20e476514d57b5b5d380931f88a2","#6":"37/28/24fdb738df4d4d86a94cbf5f87c7bf1e","#7":"15/02/c0d4e4dcc5364d2eab00a4fd951b7c93","#8":"06/2d/6fb77c1551dd49969bebe0d836bba0c6","#9":"3b/24/f75620d00def4e3c8e5d263d373d9a64","#10":"29/28/2ce0757dd69846a5a76cd98b5dbc0e2a","#11":"08/07/8f8011fbfb864c29a161ac63bf9b3f13","#12":"1e/1b/ae26ba3eb23f44f987af779c864620e8","#13":"01/35/7c1586f32e6d460f98e56a61c0d33e29","#14":"08/21/16fd84455eba421eb663a68ed6c7520e","#15":"07/24/fd20a7474d824891bde2e8602d498195","#16":"37/2f/e11fb4eb800f4334a8c57a5dbfd0d44a","#17":"31/2e/f7266f44bf54407d9c36d920657b127d","#18":"3b/1c/1560b1bdd04649ba9993d35ea5fc526d","#19":"3b/13/bc3e81e4efdc4f18bbc1168180935036","#20":"37/31/355f5f882005414f8e3da7452f08445e","#21":"27/23/7b79130d85af40dd803a67def95c52d0","#22":"0e/07/5428ed31962145f0b663ef165eb5f463","#23":"29/1a/a87aa8000ee94f459ba9ca2443d08d3a","#24":"2b/2e/dca15679dcfc4f0d8bc4c1fa8f5669b3","#25":"3f/2a/54f1730f89234cc3abb9f392cc9697ff"},
    "mm-special": {"#1":"30/0e/a747db4197de4f4fb9c702728bd97587"},
    "mm-v2": {"#1":"3a/3b/d585401e3fe0472eb711ffb1e38685bf","#2":"2a/02/415f8d8a2ec448d98f84f403023b30ab","#3":"00/2b/81c8ef73bccd433bb145ccf634bf09b7","#4":"14/0b/1636c7be2e3244d69871e10632094063","#5":"16/2c/5e94b462d8204b16a62b2324cdc0cc35","#6":"38/30/d789b055c40c489bab3d92d65909ead0","#7":"3a/11/69e31e9623204bdbbc52a58b81d5c90b","#8":"37/1e/80af664348e84d85815c38f3fc638441","#9":"3f/15/0f3467fca9fe42d0a993e5f1c2820dea","#10":"08/02/d46ed869f30a43f5bc67ed9d23f52095","#11":"2e/05/69c852f87afc466897c980920bb2ae26","#12":"37/33/570cf83079914896bce78f75c27973b0","#13":"1c/2b/4299c53c2ba64b6f925a9029e9587ed6","#14":"17/09/3ccf142d78284941b253edab3b0c5937","#15":"2a/2e/22f0cd06a24a4426932bdc028da7c713","#16":"39/0b/1166c355df014e538aac1dd468dea4e8","#17":"0e/30/1140a2a9b63a401692a0136215e96b32","#18":"28/18/22fce9758c2849e795da33f44e603657","#19":"12/37/c03a555c99794a118e47d385f624c95c","#20":"12/0b/51e02ab8a95544f88c57b7a9984a2308","#21":"2c/30/6a0c9974014549898bc6bb196358d776","#22":"1d/0a/ef30cfcddcf0412f9497c6bd99d70d2c","#23":"1f/29/043c1f5710a047009c172afdba051ccb","#24":"27/3a/53c627561f324ea8a5fd546c3f03ff24","#25":"02/06/1d7759d2d9764cab9507d941e789c28c","#26":"35/1a/648a9863835c44daa678fc7227c87dc7","#27":"1a/1b/65e839625b4846d28322b3912ce844d0","#28":"1c/0f/e9d885e14b8e4afa882c0194ba134e5b"},
    "mm-v3": {"#1":"29/33/86b803169bda4a55b5d23013964b1b98","#2":"26/0c/7c4e0bcf58c54ce6a7f1c951d3da54a4","#3":"2e/0f/68cbe1b6267949f985cfd5518e7e0dbc","#4":"11/25/26dad142195e44f5bb077fb2e72342cd","#5":"05/04/b552b52109024d22a9e8882505524c2f","#6":"15/14/7da0530cb0f04128a0101659a2c2a869","#7":"3f/2c/3a5b573be2814424a22d5af805ca5d9f"},
    "mm-seven": {"#1":"02/13/a369a2d4f5df4673a6acd6a233e6c698","#2":"18/14/411726feb53f4f21b9d8a8c2a8a1ec73","#3":"24/21/3b24f1b0e32c4062a8da6a32671774bc","#4":"04/2c/915cad6f23d943b885c6976dddce3613"},
    "mm-escape": {"#1":"0f/13/d3eb0718d6d84a75b33075409e0a14f6"}
};
const MISTER_MIRACLE_SERIES = [
    { vol: "mm-v1", nombre: "Mister Miracle Vol. 1", anios: "1971-1978", era: "pre-crisis", rangos: [[1, 25]], citas: { "Mister Miracle #6 (2009, con material de 1972)": ["Mister Miracle Vol. 1 #6"] }, verificado: true },
    { vol: "mm-special", nombre: "Mister Miracle Special", anios: "1987", era: "post-crisis", extras: ["#1"], unico: true, soloNombre: true, verificado: true },
    { vol: "mm-v2", nombre: "Mister Miracle Vol. 2", anios: "1989-1991", era: "post-crisis", rangos: [[1, 28]], verificado: true },
    { vol: "mm-v3", nombre: "Mister Miracle Vol. 3", anios: "1996", era: "post-crisis", rangos: [[1, 7]], verificado: true },
    { vol: "mm-seven", nombre: "Seven Soldiers: Mister Miracle", anios: "2005-2006", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, verificado: true },
    { vol: "mm-escape", nombre: "Mister Miracle: The Great Escape", anios: "2022", era: "infinite-frontier", extras: ["#1"], unico: true, soloNombre: true, verificado: true },
];
MISTER_MIRACLE_SERIES.forEach(s => { s.portadas = MISTER_MIRACLE_PORTADAS[s.vol]; });
const MISTER_MIRACLE_ENTRADAS = construirEntradasRun(MISTER_MIRACLE_SERIES, "mister-miracle-run-usa");
poblarBotonesVolumenRun("mister-miracle-run-usa", MISTER_MIRACLE_SERIES);
