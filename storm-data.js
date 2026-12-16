// ============================================================
// STORM (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / x-force-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "st-"; constantes: STORM_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// ============================================================
const STORM_PORTADAS = {
    "st-v1": {"#1":"2b/22/c241f484f76f4bf7a58921187832ca87","#2":"27/13/6886db9b182842da9e927713a5712289","#3":"20/1b/980be8184b3340359e0c9c673b2f8a1b","#4":"1d/3f/6fe85c559d29411190c6cb26cf100947"},
    "st-v2": {"#1":"10/05/5f3ce718e576459d9728da35069a99cd","#2":"36/08/dd3fa8e4d2814d718b5b233130b4fe24","#3":"01/0e/76840950fc7b4a4c8c731bf17abf8894","#4":"1d/27/ca72a07915934561903ab7c042483b5b","#5":"18/15/6c2ebfada25d4c438af791a780c4e327","#6":"2f/00/390c65f9ae1a4b828fd330ade3f545b5"},
    "st-v3": {"#1":"32/05/2e0dc58337d74666924786fb0a188dea","#2":"1f/29/1620d65783e745c9930f3bc53878e4f8","#3":"00/35/25873e84360747d79070f3d337bc32e9","#4":"18/12/14d50180f6454c22a382edc37932068a","#5":"1a/22/6842e484d2d64bb18fae7cfafb74d721","#6":"1c/1a/61036a7ac5f7466796d14f49b426381e","#7":"30/15/7231948857ca4123a915ea7697a32428","#8":"10/21/ec0c46021f134223bd9d6563ce07ae07","#9":"36/0d/d27776e949a64431be2a4792e31db0f3","#10":"01/2d/bfa29c830a95441097efff0453aa53c6","#11":"31/12/9bec0b2715414dcfba0c7ade55702bf6"},
    "st-v4": {"#1":"23/30/fdcb68975045462a8fdaf20c6cf2f692","#2":"04/14/5f0d3af7a56a4220b1f35cad6eadf52d","#3":"37/1a/a46956fb9fa44946a3888050581d3a54","#4":"21/2f/32a554450414434688c88501b9c1008a","#5":"17/29/9a498241e7a74e75aec81103199d0c38"},
    "st-v5": {"#1":"37/07/49a5befbb418441593d622c42a46b3bd","#2":"13/2f/50946dde3e05456198b6adc6d9689779","#3":"20/3c/30b7f2ae85414248a367cc6c8311abb9","#4":"07/16/99487ad870584c4f8f9ac75b18e250cd","#5":"21/26/66bf9824e3b740a4af566576d0605e6a","#6":"31/3e/da2e0540263b498287493a3699b4b4fd","#7":"2c/0c/1f787b18ec6f47eda841acec9ebb77cb","#8":"36/37/685eb417f7714b48a230584a22383848","#9":"14/1f/1064816212ab444b89a94cded9b31e80","#10":"14/1b/e3a905f9dcb04daabf5afe6c5db6e222","#11":"2f/0c/8fa55af23ac64c20b676adb4ab24f63d","#12":"1c/00/97fb944d284b446fbfcb7eb7d8ec9832"}
};
const STORM_SERIES = [
    {"vol":"st-v1","nombre":"Storm Vol. 1","anios":"1996","era":"marvel-edad-moderna-1","rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"st-v2","nombre":"Storm Vol. 2","anios":"2006","era":"marvel-edad-moderna-2","rangos":[[1,6]],"estricto":true,"verificado":true},
    {"vol":"st-v3","nombre":"Storm Vol. 3","anios":"2014-2015","era":"marvel-actualidad","rangos":[[1,11]],"estricto":true,"verificado":true},
    {"vol":"st-v4","nombre":"Storm Vol. 4","anios":"2023","era":"marvel-actualidad","rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"st-v5","nombre":"Storm Vol. 5","anios":"2024-2025","era":"marvel-actualidad","rangos":[[1,12]],"estricto":true,"verificado":true}
];
STORM_SERIES.forEach(s => { s.portadas = STORM_PORTADAS[s.vol]; });
const STORM_ENTRADAS = construirEntradasRun(STORM_SERIES, "storm-run-usa");
poblarBotonesVolumenRun("storm-run-usa", STORM_SERIES);
