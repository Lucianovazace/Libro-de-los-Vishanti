// ============================================================
// CÍCLOPE / CYCLOPS (MARVEL) - RUN COMPLETO EN USA. Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Una tarjeta por número de las series con Cíclope como protagonista, en orden de publicación.
// Formato y sincronización: ver x-force-data.js (series con vol, nombre, anios, era, rangos, alias, unico, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "cy-"; constantes: _CY*/_cy*/CYCLOPS_*.
// CRITERIO: (a) series y one-shots propios (Cyclops 2001 = "Marvel Icons: Cyclops", 2011, 2014, 2026), (b) minis donde es protagonista o coprotagonista
//   (Cyclops and Phoenix, The Search for Cyclops), (c) orígenes propios, (d) arcos propios en antologías sin run (Marvel Comics Presents #17-24).
//   "Marvel Icons: Cyclops" y "X-Men Origins: Cyclops" se movieron acá desde otras-series-marvel-data.js (mismos títulos, mismo progreso).
// Ya cargado en otras cartillas (NO se duplica): X-Men: Phoenix - Endsong, Astonishing/All-New X-Men (x-men-data.js), Phoenix Resurrection (eventos-marvel-data.js).
// Omitido: X-Men: Phoenix - Warsong (protagonizan Emma Frost y las Cuckoos), X-Factor (serie de equipo), Cyclops: Retribution y demás reimpresiones.
// Fuentes: Wikipedia "List of X-Men limited series and one-shots" y ediciones USA de Whakoom (16/12/2026).
// ============================================================
const _CY1 = "marvel-edad-moderna-1", _CY2 = "marvel-edad-moderna-2", _CYA = "marvel-actualidad";
const _cy = (vol, nombre, anios, era, desde, hasta, alias) => ({ vol, nombre, anios, era, rangos: [[desde, hasta]], alias: alias || [], verificado: true });
const _cy1 = (vol, nombre, anios, era, alias) => ({ vol, nombre, anios, era, rangos: [[1, 1]], unico: true, alias: alias || [], verificado: true });
// Portadas de Whakoom (ediciones USA 367329, 342269, 504221, 407126, 381733, 378810, 522735, 654553, 381250, 685400). Ruta dentro de https://i1.whakoom.com/large/ (sin .jpg).
const CYCLOPS_PORTADAS = {
    "cy-mcp": {"#17":"2c/23/bb058186415e4dbb8134ab1d7440a32d","#18":"18/3a/33e2d55803bd4633a95bfad376f9ddd9","#19":"1d/06/578e6d3617eb4e40a24dfca2bf9f93dc","#20":"3a/37/b9bee539ca8a4613ab977917394cd432","#21":"27/19/8a440cfcd9cd4ed58310d1f13142a2bd","#22":"16/3d/c08dba06cfbe49b7957a161e75c1eb03","#23":"1f/3c/d0938f56a5894cc8ae6214bd8c0e574a","#24":"2c/28/c63c869e883a4790a9efbf0d2b8bce6c"},
    "cy-adv": {"#1":"0d/04/17e1069afb5d42c1855269b9e232d696","#2":"17/0a/fccc5ff7074a4a72bb2f31f557bc3dea","#3":"11/21/71feaac89f05486da23dd2a33f4dda4b","#4":"12/30/ab5affb16ba6478d84bf78642de2efed"},
    "cy-further": {"#1":"37/21/6263deef922a4200bfef9049f1e8c83c","#2":"1e/1f/43b8772fc6a54baea7ab3f1353d57544","#3":"2d/2e/35d0c6f4510b4b939f5d096f1a963e03","#4":"25/1a/d4e30ef11a774dfb9af151778fa1d5c1"},
    "cy-origins96": {"#1":"33/32/2a4dad1fabb345db8cab1c9a396a67bf"},
    "cy-search": {"#1":"33/37/10c4b7a70de74ceb8c0aff2d17c89479","#2":"08/38/57c481a2a7d74719b54efd2213e09ccf","#3":"31/36/5da33948c8b144cf8c9537131db4068f","#4":"3d/21/d1fa178ad3ab464caf53f9c03d8ffd14"},
    "cy-icons": {"#1":"37/30/8bcfc7d1ca9f4f299d0c5cb917f4e55c","#2":"06/2a/08d399abe2f6429f84c3bb812d767382","#3":"06/23/785d110b29b2494bbd6c9a795e40c69a","#4":"2e/3e/de8211e98329403db640a814639ddfeb"},
    "cy-xorigins": {"#1":"06/1f/34c5b5ee24bd4aa99bcef1932caa76b9"},
    "cy-v2": {"#1":"33/0f/ac2f338698c149f08a5ac30628ce8cea"},
    "cy-v3": {"#1":"35/02/dd71f5fa1e704d4caabae99e542f607f","#2":"0d/23/d3aa514556424407aed51abc401277bb","#3":"1c/1d/1656f14c613949acb0130bfbe9b47f2c","#4":"2c/00/0800e04caacc438fb30daac638daa6c1","#5":"0a/3f/48eb8fce792d486fbb26acdedba3f305","#6":"1b/34/313f4e8bfa3448d1b33463c1e256f456","#7":"3c/38/8dba170fa8d041fc83cd01bf70918012","#8":"0a/21/c787c8c9bc88470abf0caea29c9c8ae6","#9":"3d/37/a7adc9dd40f8414b9fcf47d194f897e8","#10":"22/1a/668dec46656e4c8ea0625c5d534aee29","#11":"04/1a/28c5b4d7a7da47b99d5823c0b7c97322","#12":"19/39/3f0f506ba7fc411db2aede720b134e12"},
    "cy-v4": {"#1":"2c/3e/e61f8182d41b4c2c8243c52dbd9e9548","#2":"1e/0c/3231c5a1a7e640c59e8be197ea521881","#3":"18/08/fa4e33d0481f47d3bd1af955c15689af","#4":"16/3b/211532ad03ee44e0ac0a1003e91a006c","#5":"0a/11/de0ddcb7f8f14e699b527d9ec42df926"},
};
const CYCLOPS_SERIES = [
    // Marvel Comics Presents #17-24 (1989): serial de Cíclope (Harras / Lim)
    _cy("cy-mcp", "Marvel Comics Presents", "1989", _CY1, 17, 24, ["Marvel Comics Presents"]),
    _cy("cy-adv", "The Adventures of Cyclops and Phoenix", "1994", _CY1, 1, 4, ["Adventures of Cyclops and Phoenix"]),
    _cy("cy-further", "The Further Adventures of Cyclops and Phoenix", "1996", _CY1, 1, 4, ["Further Adventures of Cyclops and Phoenix", "The Further Adventures of Cyclops & Phoenix"]),
    // Uncanny Origins #1: "Cyclops: The First X-Man"
    _cy("cy-origins96", "Uncanny Origins", "1996", _CY1, 1, 1, ["Uncanny Origins"]),
    _cy("cy-search", "X-Men: The Search for Cyclops", "2000-2001", _CY2, 1, 4, ["The Search for Cyclops"]),
    _cy("cy-icons", "Marvel Icons: Cyclops", "2001", _CY2, 1, 4, ["Marvel Icons: Cyclops"]),
    _cy1("cy-xorigins", "X-Men Origins: Cyclops", "2010", _CYA),
    _cy1("cy-v2", "Cyclops Vol. 2 (2011)", "2011", _CYA, ["Cyclops Vol. 2"]),
    _cy("cy-v3", "Cyclops Vol. 3 (2014)", "2014-2015", _CYA, 1, 12, ["Cyclops Vol. 3", "Cyclops"]),
    _cy("cy-v4", "Cyclops Vol. 4 (2026)", "2026", _CYA, 1, 5, ["Cyclops Vol. 4", "Cyclops"]),
];
CYCLOPS_SERIES.forEach(s => { s.portadas = CYCLOPS_PORTADAS[s.vol]; });
const CYCLOPS_ENTRADAS = construirEntradasRun(CYCLOPS_SERIES, "cyclops-run-usa");
poblarBotonesVolumenRun("cyclops-run-usa", CYCLOPS_SERIES);
