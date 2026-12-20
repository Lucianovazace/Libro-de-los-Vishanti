// ============================================================
// ANT-MAN (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / shang-chi-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "am-"; constantes: ANT_MAN_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// Scott Lang (y Hank Pym en las miniseries). Orden por año de publicación; años de varias miniseries y one-shots son del editor (verificado:false).
// Ya cargado en eventos-marvel-data.js (no se duplica): Ant-Man Vol. 2 (2015) #1-5. Marvel Premiere #1-2/15/25/29-30 están en otras-series-marvel-data.js y #3-14 en doctor-strange-data.js; aquí solo #47-48 (debut de Scott Lang).
// No hay Ant-Man (2003, Kirkman) ni Tales to Astonish en Whakoom/loaded: pendiente.
// ============================================================
const ANT_MAN_PORTADAS = {
    "am-mp": {"#47":"22/22/b867c4b3b9f24d47a11f68635f719e13","#48":"15/13/d4af872997dd4213b7437bca43a32b1a"},
    "am-irr": {"#1":"18/33/ea48476b08df4f9b86204fb9feb8ffd8","#2":"23/27/c7d48facc69f40feab946477b11f23c5","#3":"26/1f/1a3cdb1cbc66446db8a3d333895f2f02","#4":"24/3f/74eedf5e4d7e463da4a0a8b117d95713","#5":"21/1e/47cd0c1dd03f4bb9b6b3f52ec9f6159f","#6":"27/3c/b77e51fcdbbb4bb68f0dcf9af5aca5fe","#7":"15/28/2f79af2f18e14ba4893d723ec560ae03","#8":"28/26/ab5d9692c6194ac89e462725fb0b5143","#9":"31/26/5acc6611b0234f3da077ecef1c66349c","#10":"3d/11/f26c12fc5f5f4eb9b90182e107e3aa02","#11":"2f/1f/89aaa9cf318d403e8f0fb75190165d55","#12":"08/23/f16370300ce04ceabb67b248dbd3722b"},
    "am-aw1": {"#1":"24/3e/b80a104f44914fac83e678cc762b242d","#2":"33/10/cc1cb1bc6b4048d89b4b3b7d67f9e8cf","#3":"0e/1f/66d2f23859e14c4cb0df2f044fb082c7"},
    "am-ast": {"#1":"23/26/193a3f6320c74c33a75e304f9f198a77","#2":"1d/05/dddcb8f1192e40aa8a0a80c6223066d6","#3":"37/0d/0d27f7f14f7c43569ebf008f49bd01fe","#4":"29/0d/028f4b3c6d8b4572bed9ace384311bcf","#5":"2c/02/90c825f1ed5f43fbb8e28fd8483858e4","#6":"2d/13/7cc31368744f4df6a9287ab0fadc9280","#7":"2c/21/3fb17f8630bf45b7a621fc9e3af45afc","#8":"05/3f/3b5eb12b4c514a48998f61bdf2c3a831","#9":"0a/0c/826421e079d2417e8ad62007f06ba503","#10":"07/39/fe2f5d27f433448193f8d1adfa3ebfcd","#11":"02/26/fa320d93b14d425c89639284920e0be9","#12":"37/21/15c43dd986b74e9abc5c4bb1aeb7e4a9","#13":"1d/08/42da37f9ee8040a9b2cabf07e80d09e6"},
    "am-pre": {"#1":"17/2c/7fea4123c6cf4b6fae83de0a53297eb5","#2":"16/01/cfde367d6363443181c260db820abe35"},
    "am-ld": {"#1":"06/25/cd5d97c5c6c74c35870c4d18bdbdd00b"},
    "am-ann": {"#1":"24/27/57f126802804459aa8d342f6697bf635"},
    "am-aw2": {"#1":"26/09/2f850354ab3543888e4fb903f3ab7a20","#2":"38/2c/73d721c2d92243acb4211e52d4462db4","#3":"3a/26/b77d05c2d9e047dfb6c67cb88af668e6","#4":"34/3d/8edd67e99d9f4d6588e7856a14ef5e25","#5":"02/3a/92eb4ec2d1364b718bbc8085523d36af"},
    "am-awp": {"#1":"3a/1b/a7ffba99fae149b4b2653f6b2169e5f5"},
    "am-awl": {"#1":"2e/11/42e861ff97fd4b15a4254506009b99fd"},
    "am-v3": {"#1":"1b/39/99605cbeeb5048378fef6d7d95e91e1d","#2":"2f/27/cd2cfc89f21d4653842aa86a0e8c45b4","#3":"00/01/06f80c03024d492081d74e4cdad235b9","#4":"0d/2c/c756cacc1cc842f0bb17f23dfd53302a","#5":"07/1c/ab4a2598c01a45389112353a46d49e0c"},
    "am-v4": {"#1":"2e/07/48cb311c480e40ceab83d30af86a7081","#2":"19/21/7c09865d73324728b770b92077b9a65b","#3":"3f/04/78c66ae87c484140bf419d07b0111951","#4":"3d/0f/564e6a8256c04423b4e4d919f4062f3a"}
};
const ANT_MAN_SERIES = [
    {"vol":"am-mp","nombre":"Marvel Premiere Vol. 1","anios":"1979","era":"marvel-edad-bronce","rangos":[[47,48]],"estricto":false,"verificado":true},
    {"vol":"am-irr","nombre":"Irredeemable Ant-Man","anios":"2006-2007","era":"marvel-edad-moderna-2","rangos":[[1,12]],"verificado":false,"estricto":true},
    {"vol":"am-aw1","nombre":"Ant-Man and Wasp","anios":"2010","era":"marvel-actualidad","rangos":[[1,3]],"verificado":false,"estricto":true},
    {"vol":"am-ast","nombre":"The Astonishing Ant-Man","anios":"2015-2016","era":"marvel-actualidad","rangos":[[1,13]],"alias":["Astonishing Ant-Man"],"estricto":true,"verificado":true},
    {"vol":"am-pre","nombre":"Marvel's Ant-Man Prelude","anios":"2015","era":"marvel-actualidad","rangos":[[1,2]],"verificado":false,"estricto":true},
    {"vol":"am-ld","nombre":"Ant-Man: Last Days","anios":"2015","era":"marvel-actualidad","rangos":[],"extras":["#1"],"unico":true,"verificado":false,"estricto":true},
    {"vol":"am-ann","nombre":"Ant-Man Annual","anios":"2015","era":"marvel-actualidad","rangos":[],"extras":["#1"],"verificado":false,"estricto":true},
    {"vol":"am-aw2","nombre":"Ant-Man and the Wasp","anios":"2018","era":"marvel-actualidad","rangos":[[1,5]],"verificado":false,"estricto":true},
    {"vol":"am-awp","nombre":"Ant-Man and the Wasp Prelude","anios":"2018","era":"marvel-actualidad","rangos":[],"extras":["#1"],"unico":true,"verificado":false,"estricto":true},
    {"vol":"am-awl","nombre":"Ant-Man and the Wasp: Living Legends","anios":"2018","era":"marvel-actualidad","rangos":[],"extras":["#1"],"unico":true,"verificado":false,"estricto":true},
    {"vol":"am-v3","nombre":"Ant-Man Vol. 3 (2020)","anios":"2020","era":"marvel-actualidad","rangos":[[1,5]],"alias":["Ant-Man Vol. 3","Ant-Man"],"verificado":false,"estricto":true},
    {"vol":"am-v4","nombre":"Ant-Man Vol. 4 (2022)","anios":"2022","era":"marvel-actualidad","rangos":[[1,4]],"alias":["Ant-Man Vol. 4","Ant-Man"],"verificado":false,"estricto":true}
];
ANT_MAN_SERIES.forEach(s => { s.portadas = ANT_MAN_PORTADAS[s.vol]; });
const ANT_MAN_ENTRADAS = construirEntradasRun(ANT_MAN_SERIES, "ant-man-run-usa");
poblarBotonesVolumenRun("ant-man-run-usa", ANT_MAN_SERIES);
