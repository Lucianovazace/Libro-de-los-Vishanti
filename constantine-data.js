// ============================================================
// JOHN CONSTANTINE / HELLBLAZER - RUN EN USA (complemento). Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// NO SE DUPLICA lo ya cargado en otros runs: Hellblazer Vol. 1 #1-300 + Annual #1 (1989), Hellblazer Special #1, Pandemonium, Bad Blood #1-4,
// Vertigo Secret Files: Hellblazer, The Horrorist, Vertigo Jam, Vertigo: Winter's Edge y Constantine (2013-15) #1-23 (eventos-dc-data.js);
// The Sandman Universe Presents: Hellblazer, John Constantine, Hellblazer #1-12 (2019-20) y Dead in America #1-11 (2024) (sandman-data.js);
// Swamp Thing #37 y siguientes con su aparición (swamp-thing-data.js); The Sandman Presents: Love Street (sandman-data.js).
// Acá va lo propio de Constantine que no estaba en ningún run. Orden de publicación (no difiere de la cronología interna).
// NO CARGADO: reimpresiones (Millennium Edition, Vertigo Resurrected: Hellblazer, Special Editions, Constantine DVD Issue), tomos y omnibus
// (Rare Cuts, Rise + Fall HC, etc.), novelas gráficas juveniles (The Mystery of the Meanest Teacher, Distorted Illusions) y cuentos cortos dentro de antologías.
// Sin confirmar: Constantine (2013) Annual (no existe en Whakoom/Wikipedia); ninguna serie Hellblazer de 2025-26 en las fuentes (dic. 2026).
// Fuentes: Wikipedia (List of Hellblazer comics) y Whakoom (existencia, numeración y portadas), dic. 2026.
// ============================================================
const CONSTANTINE_PORTADAS = {
    "cn-hbbom": {"#1": "2a/2a/969cb3c87f8446daa0a69438352f1727","#2": "0f/22/3146bf0ef60c450f85b5c27e1d1cf771"},
    "cn-heartland": {"#1": "3a/08/b9eea37db9754f5d8a4e7f6757c33094"},
    "cn-trench": {"#1": "05/23/48ea8d10c64a45c2b2a06018e9ae33cf","#2": "16/31/f7051f7a370d46fda62527310151fbcf","#3": "0a/15/979a2223136b45a5bab7c6408b80871b","#4": "2c/21/7a78dff3854449b5b026834c0be819aa"},
    "cn-lady": {"#1": "08/27/6e75ae933876466cbb73112d774cd10c","#2": "09/32/e8164b3704b744eb8bc51a389693fde7","#3": "19/1e/c92cc1bdd43448d29aaf380dbffaf8d9","#4": "3e/16/1bdd55ce77334da29709c839a44290a7"},
    "cn-movie": {"#1": "35/0b/b32d3e4aedbf4112b662c8e951ac41fc"},
    "cn-engines": {"#1": "3e/01/7f13e51716ac462ebb682a9df7c7302e"},
    "cn-papa": {"#1": "06/00/a309a405dbcb434ea1a0ad35d38be991","#2": "38/39/f7fe280a70c9456d956f6290812fde8f","#3": "3b/3f/d04b7dad74e948e7b1a7e8dea6f8aace","#4": "1e/11/c8db200c76bd4662aefed6b290e2e42d","#5": "1b/08/a317caa52a544921b63b86fe5655154a"},
    "cn-chas": {"#1": "18/0f/ee139a7572b744c4918c2a3649027357","#2": "3e/2e/4864dd0af8074af69dd7d777d86d14ea","#3": "2c/26/c308c8d080f24cbfb8bd6f4d3f7c5fac","#4": "38/13/65a4e652bca346558fbfb9d14c3573ee","#5": "14/3f/2b1343f665ee4e7993edbc74176995e8"},
    "cn-dark": {"#1": "2d/17/48d7c5b2914e4d1d874f14448a961ed0"},
    "cn-city": {"#1": "0c/0d/4bdbc6b6e58f4a7ab2b69de2a5360c9e","#2": "1e/38/5e3db9e7742e4427883aacbc0c9f4ffd","#3": "22/1d/1ff0896c962944e59211da13e73513f9","#4": "3e/21/339254f05f274d44a45f6d6f1c1b0ab4","#5": "05/25/7d15edade4ec434a9cb15aeee4efc186"},
    "cn-annual": {"#1": "07/11/8b65b2dc972f42f5b0b873a8ee1441b0"},
    "cn-fe": {"#1": "35/03/90ffd3fa348d42fea1bdae158dfdc406"},
    "cn-cth": {"#1": "34/2a/f2f3946206884c34b229532866463848","#2": "2b/1e/1b8e2ae7fd8241ccb681a800f64d176d","#3": "1c/3d/5ebc3acb5c6b41f7b422649f29d17a9f","#4": "2b/1d/a907859862404d24a5377304388f246d","#5": "15/09/23c12a20b30f4a41b42e1c5d0cd206ee","#6": "20/10/036608802f6b4adea94b18e0bc9d39f7","#7": "10/1a/4ed6fad4821d47498eff4e68934b984e","#8": "25/1b/06e86c4473b84cd1a47b62ab1ea0a96b","#9": "22/18/dc9b4a16bcd641ceb670ecb842006b3b","#10": "1a/00/b12f853945c946b6992ff0dc85fd239b","#11": "3e/06/ac57486d5aeb4267a55b6a043798d6d1","#12": "15/0f/95e9f404e3be40c3b6a3e52cb548c803","#13": "27/16/29a2c99dcd994e3fb7205c700ceebe3f"},
    "cn-reb": {"#1": "37/0d/564d732a42d54433a9af3df9a24747c7"},
    "cn-hb16": {"#1": "14/27/d3823db718ea48cb8ba094ea9557a07f","#2": "36/3c/873f5a04311b4fcbb06683ddc75a5321","#3": "37/2d/aada26767afa4683b81fea91c6b832bd","#4": "3b/35/988206ee27ca4424af7249d1bf3c3918","#5": "3c/07/17afeee2ca5a41f6b426b7e59e9edca3","#6": "31/29/eb8d62190cbf4c5a9d7cfa08302f3bf1","#7": "01/22/76afb65d61e1412d9c1f6e93dfcf3e18","#8": "2e/09/f32c1082eea54355b902f269c72170cd","#9": "0e/06/5e4ada828ea9427a98cffd35c910420d","#10": "0a/11/fd8449fc3ee24aedb20397c67ecc8bab","#11": "03/0f/ab6f99e22961418682b8fad689a5a91d","#12": "15/04/19909aece22e4f7b8424e1dc4ab9fe69","#13": "3d/32/fb3e0358bdb34799af2c2a7e60944d13","#14": "37/23/cb0be1a81a4b4a3aa5139257d227b8a4","#15": "0e/03/dcd090f3e1c9409f80563e8d464c734e","#16": "1c/1b/282647e642d3498881ad7dc23b39829f","#17": "36/08/bcce315b2ca4406bbd177b0a17ea74c6","#18": "36/2f/3ed79f6856004699a97dcadc3c4bb6bb","#19": "00/2b/f54ef25a9134400f8d0b518dfed72d08","#20": "07/04/51b44524cdd041e387c5ece846e6b337","#21": "01/07/5a62a88f277447368bc439c7c1ae29fd","#22": "29/2a/6f01c73708604edfbb009ac7feae8054","#23": "1b/0b/7677619f777545f78a6409a4f2b01680","#24": "2c/01/b645d0fefd9b4dbd8f89c57844a14cb1"},
    "cn-hween": {"#1": "32/3a/a59d400c140c45ec9450c8a9cffeeed9"},
    "cn-rf": {"#1": "14/3e/b72e9f88a4e046f2ab1642fca1ff06cd","#2": "0f/28/751458fad5f64c229f583f7a10202232","#3": "3f/15/bc0bbf478d4b47cba20573d6964f6f2c"}
};
const CONSTANTINE_SERIES = [
    { vol: "cn-hbbom", nombre: "Hellblazer/The Books of Magic", anios: "1997-1998", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, alias: ["Hellblazer/Books of Magic"], verificado: true },
    { vol: "cn-heartland", nombre: "Heartland (Hellblazer)", anios: "1997", era: "post-crisis", rangos: [[1, 1]], unico: true, alias: ["Heartland"], verificado: true },
    { vol: "cn-trench", nombre: "The Trenchcoat Brigade", anios: "1999", era: "post-crisis", rangos: [[1, 4]], verificado: true },
    { vol: "cn-lady", nombre: "Hellblazer Special: Lady Constantine", anios: "2003", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, alias: ["Lady Constantine", "Hellblazer: Lady Constantine"], verificado: true },
    { vol: "cn-movie", nombre: "Constantine: The Official Movie Adaptation", anios: "2005", era: "post-crisis", rangos: [[1, 1]], unico: true, verificado: true },
    { vol: "cn-engines", nombre: "Hellblazer: All His Engines", anios: "2005", era: "post-crisis", rangos: [[1, 1]], unico: true, alias: ["All His Engines", "John Constantine, Hellblazer: All His Engines"], verificado: true },
    { vol: "cn-papa", nombre: "Hellblazer Special: Papa Midnite", anios: "2005", era: "post-crisis", rangos: [[1, 5]], soloNombre: true, alias: ["Papa Midnite", "Hellblazer: Papa Midnite"], verificado: true },
    { vol: "cn-chas", nombre: "Hellblazer Presents: Chas - The Knowledge", anios: "2008-2009", era: "post-crisis", rangos: [[1, 5]], soloNombre: true, alias: ["Chas: The Knowledge", "Chas - The Knowledge", "Hellblazer Special: Chas - The Knowledge"], verificado: true },
    { vol: "cn-dark", nombre: "Hellblazer: Dark Entries", anios: "2009", era: "post-crisis", rangos: [[1, 1]], unico: true, alias: ["Dark Entries"], verificado: true },
    { vol: "cn-city", nombre: "Hellblazer: City of Demons", anios: "2010-2011", era: "post-crisis", rangos: [[1, 5]], soloNombre: true, alias: ["City of Demons", "John Constantine/Hellblazer: City of Demons"], verificado: true },
    { vol: "cn-annual", nombre: "Hellblazer Annual 2011", anios: "2012", era: "nuevos-52", rangos: [[1, 1]], soloNombre: true, unico: true, verificado: true },
    { vol: "cn-fe", nombre: "Constantine: Futures End", anios: "2014", era: "nuevos-52", rangos: [[1, 1]], unico: true, alias: ["Futures End: Constantine"], verificado: true },
    { vol: "cn-cth", nombre: "Constantine: The Hellblazer", anios: "2015-2016", era: "nuevos-52", rangos: [[1, 13]], verificado: true },
    { vol: "cn-reb", nombre: "The Hellblazer: Rebirth", anios: "2016", era: "renacimiento", rangos: [[1, 1]], soloNombre: true, unico: true, verificado: true },
    { vol: "cn-hb16", nombre: "The Hellblazer", anios: "2016-2018", era: "renacimiento", rangos: [[1, 24]], soloNombre: true, verificado: true },
    { vol: "cn-hween", nombre: "John Constantine, Hellblazer: Halloween ComicFest", anios: "2018", era: "renacimiento", rangos: [[1, 1]], soloNombre: true, unico: true, verificado: true },
    { vol: "cn-rf", nombre: "Hellblazer: Rise and Fall", anios: "2020-2021", era: "infinite-frontier", rangos: [[1, 3]], verificado: true },
];
CONSTANTINE_SERIES.forEach(s => { s.portadas = CONSTANTINE_PORTADAS[s.vol]; });
const CONSTANTINE_ENTRADAS = construirEntradasRun(CONSTANTINE_SERIES, "constantine-run-usa");
poblarBotonesVolumenRun("constantine-run-usa", CONSTANTINE_SERIES);
