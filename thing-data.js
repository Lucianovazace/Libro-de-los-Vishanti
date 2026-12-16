// ============================================================
// LA MOLE (THE THING) (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / x-force-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "th-"; constantes: THING_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// ============================================================
const THING_PORTADAS = {
    "th-v1": {"#1":"0f/20/a7e916b14bef4fa6a640d511e9276d31","#2":"20/16/ace54c5eb51b4e6ba47bd56408c12363","#3":"15/3b/2342898be9a14fe4a566551b9cb20d4a","#4":"21/22/579c1bb335bc4ed182e9f19a32ae57c8","#5":"08/0b/76b08b95d5a748c0ac0e870290bc0551","#6":"11/1e/e875206407ec46bba1a0807325b0a9c4","#7":"00/0b/bc96d1dc2cb74bbeb5210b3834f8dda7","#8":"24/07/015e866cd22e43c1b702096925c7bbdd","#9":"35/24/e4edd2a171e0492aaee381a323f8b235","#10":"2f/24/52a3827c19974483aa733cbd6ac8aef0","#11":"24/3d/ad933542d20e4c7794d820beb2efaaf0","#12":"27/2d/c7850eab7d6c4462b7167471ae47e659","#13":"19/3b/eebf562b34514fc5874fe113131c1284","#14":"20/22/6fe2421b09af4760b35b2652d5ac2bb8","#15":"24/1d/8c447be614344e40b6f7cf020d4a5b63","#16":"0f/3a/29ac59bb5b3541a38ef0ef7c739e9594","#17":"33/30/3736c95409bf449aa9146a51c9f76d6c","#18":"0d/34/f90b1e2ceb1e4e2184e010a544dc25a4","#19":"05/34/c92c14a10f9944a9aeba7fb4cd7d8ddd","#20":"21/30/528e53a49f6e4b9c8bd5222e18aae14b","#21":"22/3d/d8862e987cd14245aca8c04b81a98988","#22":"12/0f/75e814db3cce4979b715542612d62d2e","#23":"05/1e/613f60c3c6f44f209ba40f68a6864320","#24":"3c/0d/9104cb89f5af41818add643d99e5ce3b","#25":"19/29/13d49dc1a1984c0ab756494d63befb65","#26":"03/2c/67ac39e5f5cc417daf2d100ad8a7943e","#27":"06/0b/2af3cd63858b46de9303d3dcd96d56a5","#28":"36/14/5066ed5626284193a465415656edfd82","#29":"29/08/b131186d0df444c28dc6f268308e80ad","#30":"3c/35/6ad72664aae04c8db3c4f16c3465b71d","#31":"07/0e/76d5aa42921641a2a7028dea239df8ac","#32":"17/06/2bc2a4c37f554f168c295eff668833e4","#33":"03/09/e80275ab427d4893bf42346b2b07a884","#34":"1b/0e/b1e743024e7c41de88f4819eb3f94bb2","#35":"0a/3e/0f5889e3a4b2465798fd39812d297218","#36":"13/3e/5d12c617838f41829fbd3416b718f931"},
    "th-freak": {"#1":"28/19/a7aec2f6961c4556922253e20c0d0f87","#2":"3d/19/16390d47373b47f4b9d4d62904319eba","#3":"1c/06/b8addd606a7e402a93f8f622159ec79e","#4":"24/2a/30e4f003ccbc4506bced44bb49c9dd62"},
    "th-v2": {"#1":"1b/36/2b2a96a8633e4369b0918be1f2ae25df","#2":"36/15/ae3477ec175b4209a8684b999e96eb98","#3":"3b/0e/6db45194122c44fc86dea804950b6664","#4":"1a/2a/fd69319228e5470982426acaa877358f","#5":"0a/30/35d3cc5828bf42069888e5a071b6e13d","#6":"3c/18/6b7647785357482697c7002c361ec617","#7":"2c/01/69c8dcad3a07459fac2aa406ab20537c","#8":"23/2c/367c17b81d4e4e319b73fe342791b1bf"},
    "th-v3": {"#1":"3a/1c/a84aa53f76ec4d0aa4b9078d9ec2a0d4","#2":"25/2f/41f659bd593142e9bcfa09a9c938b781","#3":"05/10/c2d3a26b53fa46b5913e8dbffb19a49b","#4":"33/04/f4696e5f98284bda8192175e96dfd6c2","#5":"0d/2f/9c476485734146cb9e882eba2013b7c7","#6":"1f/26/3303e749e5304b0ca22389754b8ed6d1"}
};
const THING_SERIES = [
    {"vol":"th-v1","nombre":"The Thing Vol. 1","anios":"1983-1986","era":"marvel-edad-bronce","rangos":[[1,30],[31,36,"marvel-edad-moderna-1"]],"alias":["Thing"],"estricto":true,"verificado":true},
    {"vol":"th-freak","nombre":"The Thing: Freakshow","anios":"2002","era":"marvel-edad-moderna-2","rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"th-v2","nombre":"The Thing Vol. 2","anios":"2005-2006","era":"marvel-edad-moderna-2","rangos":[[1,8]],"estricto":true,"verificado":true},
    {"vol":"th-v3","nombre":"The Thing Vol. 3","anios":"2021-2022","era":"marvel-actualidad","rangos":[[1,6]],"alias":["Thing Vol. 3"],"estricto":true,"verificado":true}
];
THING_SERIES.forEach(s => { s.portadas = THING_PORTADAS[s.vol]; });
const THING_ENTRADAS = construirEntradasRun(THING_SERIES, "thing-run-usa");
poblarBotonesVolumenRun("thing-run-usa", THING_SERIES);
