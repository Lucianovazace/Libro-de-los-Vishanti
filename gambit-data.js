// ============================================================
// GAMBIT (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / shang-chi-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "ga-"; constantes: GAMBIT_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// Numeración de volúmenes = Whakoom y RECOPILA_MARVEL (Vol. 1 miniserie 1993, Vol. 2 miniserie 1997, Vol. 3 serie 1999-2001, Vol. 4 2004-05, Vol. 5 2012-13, Vol. 6 2022 ya cargado). Los años de Vol. 1-3 y Annual son del editor (verificado:false).
// Ya cargado en otros archivos (no se duplica): Gambit Vol. 6 #1-5 (otras-series-marvel-data.js), Gambit and the X-Ternals (eventos-marvel-data.js), Wolverine/Gambit: Victims (wolverine-data.js), Deadpool v Gambit (deadpool-data.js). Rogue & Gambit va en rogue-data.js.
// Gambit Vol. 3 incluye el #0.5 (Wizard) como extra. Whakoom tiene además un "Gambit" de 2 números (id 593391) sin identificar: no se cargó.
// ============================================================
const GAMBIT_PORTADAS = {
    "ga-v1": {"#1":"3f/3c/2acd2097857c49aabd8b376ee3bd24f1","#2":"1f/24/dc289a950803447fa66dbd9a3a5534b2","#3":"29/2f/9c084cb5c9dd46c6938a4da64a4363b8","#4":"2c/02/d3c5c22e15c04f4686871daab5d0e34a"},
    "ga-v2": {"#1":"11/26/be44aaac128b41f1a90692f0009db001","#2":"13/0d/4dc6d1d78c884d6a82b8b71fee448530","#3":"0b/20/1801875048124d318232fb48b1513d14","#4":"08/34/91e3b40b26994c67a9874b6cf49878c5"},
    "ga-v3": {"#1":"08/3c/474d1bd8f593493187c8835fb4eeef5b","#2":"10/2f/404b7ab7ea3e4ebe87fe72e3448d7ce3","#3":"10/1e/05fe5f309ed84ea5b5b06b7f1e24c5fa","#4":"0c/12/9aa26ec68aa84ea292df45b49b880c83","#5":"25/11/8c982eb0de53412d882656eb4f80e530","#6":"01/2e/9f31853735954cafb53a71e5245ce0ff","#7":"10/0a/4bec07877cff45a7b1075872e2eede76","#8":"3f/35/6c8b3f0466924988b1f35ef45ab47884","#9":"06/29/8b4a5f5152dd4a6b955a633a987c76e3","#10":"2d/08/74dca5e7c243426f984e0851771bd64e","#11":"28/37/f5609dc44070444d99a1b810a3b03c41","#12":"0f/2d/b9827f8c494c479794871315bb2085d6","#13":"2b/3c/66cab6dc87b64a948aebc21e59ca63be","#14":"16/02/3cfbf4c49bdc4778a232b6545bbda9fe","#15":"06/2d/b80bbb341ab7433e996ff4a0019ad995","#16":"2d/3e/e465f937ef224d8a81ef89ef9e5860c4","#17":"11/09/5c9a2a0312a4476299da1a36c3835da3","#18":"1a/1d/def3763aaf2f43499cfea590a71d24cb","#19":"2f/3c/4d19495ec2d343e19ee64469ceb3464d","#20":"38/20/1102f2bc6d8c4ac5891cca545b6e3e1c","#21":"3e/2a/e962a25b6e0a4e5c95034112406c3943","#22":"14/3a/d99ea3fb51294a42a044616e9d176cb6","#23":"31/2c/6d7c14d6d8c44285bb989fcc5cb0a620","#24":"38/2d/2130918da91b49698b640ca96fe9b072","#25":"0e/01/53ca85f280e141419997c2071af29cb1","#0.5":"08/01/623a390c3d8e44c7a3349fd621a2be60"},
    "ga-ann": {"#1":"33/21/d79870f13de6471694e2f977f91a33b7","#2":"3e/09/ae520bee3b2445689d138e9f4031a71d"},
    "ga-v4": {"#1":"19/2f/b385a486f0d947ca9ff887ed0226cab1","#2":"32/24/4a1d39a93aca43eeb45a507ce389c391","#3":"24/37/eb23289d5b5144cfbdb6449f6b2f84cd","#4":"30/13/ffd2aff36c634113a3f8e4be692dd4ca","#5":"25/15/3615a273d9e04eac9b634e3844c0ae08","#6":"00/25/47194f32f79f4ec2ac82d86f2f239c71","#7":"35/3c/e9a36f4e5ef94801b97cdd147ceb6c1b","#8":"22/23/84fef4c36acc4a5f98f5921ea874e010","#9":"36/32/8ca7ecc3676b46c5a22cb09ca7691db9","#10":"0d/25/c82e6a71788d4dcaa999c14febfa2d6f","#11":"26/17/6482b88965234957a4a3a0382876b724","#12":"28/16/1df921fa8ca8496e8678e285df4311fe"},
    "ga-xo": {"#1":"2e/2d/8fef6f71431a468087245f60ec78bea6"},
    "ga-v5": {"#1":"31/05/f88769af96aa4922b4a02c7945988f40","#2":"09/0f/ed369cf20922440c87809edba357dc92","#3":"13/3f/ed111a40327c4f8eb24440b16f748d6b","#4":"3a/28/78b8af772a304480acfb787149f06864","#5":"2e/2b/0227a5e3731d4a32a79c204a15ed2d5a","#6":"21/29/8d08650e7fed48a9a1cebb8629582351","#7":"30/02/b17fc0f6dfb24db38e2b5bfb52cbd0c7","#8":"25/0a/ec2762d7c9614f18aad697c0bc225415","#9":"2b/00/67e73f052ab14662b477ec52083edd61","#10":"00/20/5287aa20e0fd4697b31f2a60747a8d65","#11":"34/0d/58e75f63a3c847d59bf63b1ca0a12fde","#12":"3c/32/b7215028d19b40e5bf7f6c3d22f5d5d2","#13":"20/22/e4c24e8678424133a87ca5d3d39654bb","#14":"03/33/ca1dd6e38e764681afc961556db9349f","#15":"2a/34/9e67038600264b2d82471b5d8c64061e","#16":"21/35/f2c25676ba094d5f81a27a51139717cb","#17":"05/0f/10329dd31a524f1da7e2ae079be1e1f0"}
};
const GAMBIT_SERIES = [
    {"vol":"ga-v1","nombre":"Gambit Vol. 1 (1993)","anios":"1993","era":"marvel-edad-moderna-1","rangos":[[1,4]],"alias":["Gambit Vol. 1","Gambit"],"verificado":false,"estricto":true},
    {"vol":"ga-v2","nombre":"Gambit Vol. 2 (1997)","anios":"1997","era":"marvel-edad-moderna-1","rangos":[[1,4]],"alias":["Gambit Vol. 2","Gambit"],"verificado":false,"estricto":true},
    {"vol":"ga-v3","nombre":"Gambit Vol. 3","anios":"1999-2001","era":"marvel-edad-moderna-1","rangos":[[1,25]],"extras":["#0.5"],"alias":["Gambit"],"verificado":false,"estricto":true},
    {"vol":"ga-ann","nombre":"Gambit Annual","anios":"2000-2001","era":"marvel-edad-moderna-2","rangos":[[1,2]],"verificado":false,"estricto":true},
    {"vol":"ga-v4","nombre":"Gambit Vol. 4","anios":"2004-2005","era":"marvel-edad-moderna-2","rangos":[[1,12]],"alias":["Gambit"],"verificado":false,"estricto":true},
    {"vol":"ga-xo","nombre":"X-Men Origins: Gambit","anios":"2009","era":"marvel-edad-moderna-2","rangos":[],"extras":["#1"],"unico":true,"verificado":false,"estricto":true},
    {"vol":"ga-v5","nombre":"Gambit Vol. 5","anios":"2012-2013","era":"marvel-actualidad","rangos":[[1,17]],"alias":["Gambit"],"verificado":false,"estricto":true}
];
GAMBIT_SERIES.forEach(s => { s.portadas = GAMBIT_PORTADAS[s.vol]; });
const GAMBIT_ENTRADAS = construirEntradasRun(GAMBIT_SERIES, "gambit-run-usa");
poblarBotonesVolumenRun("gambit-run-usa", GAMBIT_SERIES);
