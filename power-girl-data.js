// ============================================================
// POWER GIRL - RUN COMPLETO EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Orden de publicación (no difiere de la cronología interna en lo cargado).
// No se duplica lo cargado en otros runs: All-Star Comics #58-74, Adventure Comics #461-466, JSA e Infinity Inc.
// (jsa-data.js); Worlds' Finest #0-32 y Convergence: Action Comics (eventos-dc-data.js); Harley Quinn and Power
// Girl (harley-quinn-data.js); Action Comics (superman-data.js); Justice League Europe (justice-league-data.js).
// De otras series solo lo propio de Power Girl que no estaba en ningún run: Secret Origins Vol. 2 #11 (su origen),
// Green Lantern and Power Girl: Circle of Fire, y el Annual y el Futures End de Worlds' Finest.
// NO CARGADO: reimpresiones y tomos (incluido Power Girl Uncovered). "Power Girl: Uprising" y una serie New 52
// propia de Power Girl no aparecen en las fuentes consultadas.
// Existencia y portadas: Whakoom + Wikipedia (dic. 2026).
// ============================================================
const POWER_GIRL_PORTADAS = {
    "pg-showcase": {"#97":"0b/3b/7fef557bd7434b8db4a490f7c9b1aa71","#98":"0e/04/759dd79f13c74745b6c11864d6bdffa8","#99":"18/2c/2c1752ecd111416fba1d25798882c297"},
    "pg-secorig": {"#11":"08/29/1557debd26fc4f1e85b1e488a3f3f64d"},
    "pg-v1": {"#1":"0a/2a/fd79cef2c31243658780f1d3849981a7","#2":"25/15/c80c5a84f30540848ae8b6f648b18c5d","#3":"09/11/13076fcef10445c3a2c1edda32b4bcb2","#4":"03/2a/5cf114e389fc45ec95d9115fe099c89e"},
    "pg-circle": {"#1":"27/12/7decca45042244f3874e7e6bbb281227"},
    "pg-v2": {"#1":"0d/06/bf9957d5f177483da8039e4e86c1adf2","#2":"0b/15/1e8ca8eb7a3b440c9e5698c02f4f7bda","#3":"11/35/f034847f38bd47778b6b1c9a76812bb1","#4":"01/1b/ff11a4d9c45f48b2b2b72192137d1975","#5":"05/07/53e543427cad4d01819acdf78b830379","#6":"3b/20/010d39295b5145c799568d2c70683468","#7":"2f/1f/8cb4951de9814288881125361cb43747","#8":"10/0c/6fa623ae19124acbb0f2f0f407b2b80a","#9":"07/28/231584248e274495815948ca3a59a51f","#10":"16/33/d42949bbd2814d79907b8832c416f334","#11":"3f/25/e5ba032d905a47248fa4aed78bca1a1f","#12":"34/2e/5c072a077c744df5adc5f98940c2b085","#13":"18/08/aa66d0cb1da1490e901955e504aec390","#14":"2a/0d/001baa50ef3147fa9c6cf4e510112c96","#15":"3f/2f/706e0e807b4a4c6684efbf0fbebd2810","#16":"07/2b/f78f66487ada4abf9b74145bac2e60dd","#17":"2a/02/d60e1878ee4c4da18bedcb8be47764ff","#18":"38/33/9ed23acba1c1481bb0d028247ce2955b","#19":"30/3d/3bec862d8a4b4082b328a6c05bcdd31d","#20":"23/36/2cf00829c3024a4f89b1f67fe726fd52","#21":"0c/3e/740947f4e77b4bc99e2991d8bb394812","#22":"1f/3d/0b73ebb7e575438a80529dbfc96bfddd","#23":"26/12/ed3627449caa4676858671eb4e938bcf","#24":"2d/13/a30dc32aab68485297cf95c30313089f","#25":"26/3d/9ad6a0a192884e31963f92deea0da3c9","#26":"35/20/0a501926ee89492c90a88ea081ae0c43","#27":"12/0e/c1f74ee7112e4d25bd63fda039be667c"},
    "pg-wf-annual": {"#1":"07/2e/26e151eade3f458c9ee8a8104ed34798"},
    "pg-wf-fe": {"#1":"3d/18/30eba080577141d29a8f3867bae3ae64"},
    "pg-special": {"#1":"31/14/a7ad91219aa3437386e79de983c3ff6c"},
    "pg-v3": {"#1":"18/13/bdbbb69ab373483ab7787c593e258fe0","#2":"2f/3b/50b83248c7dd48a39847365bd560a84f","#3":"0f/10/629a199ceea04b7db79ab1068f1df3ae","#4":"02/32/df4a579f9b9b411881493ebac1c59dfa","#5":"13/08/132eb833fd014a67805924e004e51e69","#6":"05/28/a2140c4ab9514762ba86ca6080c3ffc0","#7":"08/0a/362a00bc05994aabb75426ccab77fa87","#8":"2d/38/6deb4b44aed74deea06a62c4f7efb3d4","#9":"11/20/344f198e97254ff9a6539dfbf6719b6e","#10":"27/1f/319fcad668624a9d8534c995b9c0dbad","#11":"20/22/b5b3f8384e424b1da12ce8a0fb473362","#12":"1e/1e/e13b7b5b77fb4ea9abce0134f25eadab","#13":"21/07/cda04c13270141f5aa859632741ac859","#14":"35/0d/f1eba0680d594d87872f1498055f6e15","#15":"05/36/40bdde46bc334d35a670dc08d6015810","#16":"2f/07/45ee5c694d4643df879504c921faa9a3","#17":"05/13/4b0308d3321d46b4a50bdeea5a870602","#18":"2b/2c/5fa17c4d00a945c8a2de75d6f5b278d7","#19":"2b/33/46f3146516ab4db5aa1d6e9057c81a15","#20":"01/09/4f0b1735c52444f09f6d4e600e7d9b47"},
};
const POWER_GIRL_SERIES = [
    { vol: "pg-showcase", nombre: "Showcase", anios: "1978", era: "pre-crisis", rangos: [[97, 99]], soloNombre: true, verificado: true },
    { vol: "pg-secorig", nombre: "Secret Origins Vol. 2", anios: "1987", era: "post-crisis", rangos: [[11, 11]], soloNombre: true, verificado: true },
    { vol: "pg-v1", nombre: "Power Girl Vol. 1", anios: "1988", era: "post-crisis", rangos: [[1, 4]], verificado: true },
    { vol: "pg-circle", nombre: "Green Lantern and Power Girl: Circle of Fire", anios: "2000", era: "post-crisis", rangos: [[1, 1]], unico: true, verificado: true },
    { vol: "pg-v2", nombre: "Power Girl Vol. 2", anios: "2009-2011", era: "post-crisis", rangos: [[1, 27]], verificado: true },
    { vol: "pg-wf-annual", nombre: "Worlds' Finest Annual", anios: "2014", era: "nuevos-52", rangos: [[1, 1]], soloNombre: true, verificado: true },
    { vol: "pg-wf-fe", nombre: "Worlds' Finest: Futures End", anios: "2014", era: "nuevos-52", rangos: [[1, 1]], unico: true, verificado: true },
    { vol: "pg-special", nombre: "Power Girl Special", anios: "2023", era: "dawn-of-dc", rangos: [[1, 1]], unico: true, verificado: true },
    { vol: "pg-v3", nombre: "Power Girl Vol. 3", anios: "2023-2025", era: "dawn-of-dc", rangos: [[1, 20]], verificado: true },
];
POWER_GIRL_SERIES.forEach(s => { s.portadas = POWER_GIRL_PORTADAS[s.vol]; });
const POWER_GIRL_ENTRADAS = construirEntradasRun(POWER_GIRL_SERIES, "power-girl-run-usa");
poblarBotonesVolumenRun("power-girl-run-usa", POWER_GIRL_SERIES);
