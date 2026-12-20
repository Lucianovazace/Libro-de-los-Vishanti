// ============================================================
// METAMORPHO (Rex Mason) - RUN EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Antes de cargar se chequeó título por título contra listaMedia y todos los *-data.js: no había nada de Metamorpho cargado.
// Cargado (Whakoom, existencia, numeración y portadas), orden de publicación:
//   The Brave and the Bold (Metamorpho) #57-58 (1965, primeras apariciones); Metamorpho Vol. 1 (1965-68) #1-17; 1st Issue Special #3 (1975);
//   Metamorpho Vol. 2 (1993, miniserie) #1-4; Metamorpho: Year One (2007-08) #1-6; Metamorpho: The Element Man (2024-25) #1-6.
// NO CARGADO / DIFERENCIAS CON EL PEDIDO: Year One tiene 6 números en Whakoom ("Treasure Quest" I-VI), no 8. The Element Man (Dawn of DC) es la serie de 6 números 2024-25.
// Brave and the Bold #64-68: Batman team-ups ya cargados en batman-data.js (#64, #67-68 como "The Brave and the Bold (Batman team-ups)"); los demás no se pudieron confirmar
// contra Wikipedia (no accesible) y no se cargaron. Outsiders no se tocó. Tomos (Showcase Presents, DC Finest) no se cargan.
// Alias: Vol. 1 y 2 usan alias por defecto ("Metamorpho", desambiguado por año); el resto va soloNombre.
// Fuentes: Whakoom (portadas y numeración, dic. 2026).
// ============================================================
const METAMORPHO_PORTADAS = {
    "mm-bb": {"#57":"20/08/466a064464e449ac98685d6a65a23f21","#58":"07/0b/51b1431ada604108ab092c2a0c6ddde4"},
    "mm-v1": {"#1":"13/00/26d080946a1d4926be38347f66158cd7","#2":"27/17/df23ced418ef45c493f068b91f2c9f7f","#3":"1e/2c/29b06d95ccf2420baed78ff7ba5977ad","#4":"2e/18/e22f995934924320a12c002fa4e5d936","#5":"2d/29/093661932fac4f448eaabfe6b2fcfaa4","#6":"2e/39/995422edef6643b4a4221130eb859cbd","#7":"3f/36/3989f6486a454778b0f02033c6431e67","#8":"20/34/0cee59929a3c453db2f1f4134d10eb08","#9":"21/19/7ea426d490f04edf90a34686a9314df3","#10":"07/33/effe5f40801343318fd3e816296c5f33","#11":"2e/25/f2bdf4e1b32948328aabb9fde6e6ef92","#12":"33/24/85ca6b7b11434828b3157af79a7db8b2","#13":"04/1c/26d182fac2ce42928b8e478b2c6bfd95","#14":"0a/10/bc700e96f096474cb4887037a6d34c6d","#15":"3f/0d/408708791f0245eab54fd91173eb0757","#16":"07/2f/7bb4ae8e66644a9ba8b22fd232cfd037","#17":"25/36/e1946c95e2d64c8181f511a5909f197a"},
    "mm-1st": {"#3":"3d/19/e61392e78def4d518cc5411fd940db89"},
    "mm-v2": {"#1":"24/17/8a0a5904907a4f9abc56b287b2656483","#2":"04/20/bdda7c95269e4c28b4de7eed33842e3a","#3":"3d/10/11303d66fc11478d8d03de4655ff25d3","#4":"37/1b/697399f318fc425a878b9c181b76d8a9"},
    "mm-yo": {"#1":"09/31/7a56a43c6b3f4eaa98d6b953bcfca455","#2":"27/14/9ef36f1144ab445697c1e69d50f2c7b4","#3":"2d/0a/9d69d16c42f64270b2d15e368dab8b68","#4":"25/3c/9f8a6a326c13402aa37297f1c37f089d","#5":"15/14/9f287b44abb74f1b8f0b65ba534d46ef","#6":"00/01/cc33cc1e215b462493aa3ca9982d46a1"},
    "mm-em": {"#1":"24/1b/454db90c8d214b5aae2a37acf8efffe0","#2":"39/06/364c619bbcde43d88be24b839b984d32","#3":"2a/13/a87e487d21cc42d79465dc7d30522d5f","#4":"25/0b/0e5b3d87fceb44a4adbc2a3edac6c1a5","#5":"10/33/69fda88164de4791906ba316a6f85ee8","#6":"18/29/06ffa3c5fcff4c81904853ef43c525e5"}
};
const METAMORPHO_SERIES = [
    { vol: "mm-bb", nombre: "The Brave and the Bold (Metamorpho)", anios: "1965", era: "pre-crisis", numeros: [57, 58], soloNombre: true, verificado: true },
    { vol: "mm-v1", nombre: "Metamorpho Vol. 1", anios: "1965-1968", era: "pre-crisis", rangos: [[1, 17]], verificado: true },
    { vol: "mm-1st", nombre: "1st Issue Special (Metamorpho)", anios: "1975", era: "pre-crisis", numeros: [3], soloNombre: true, verificado: true },
    { vol: "mm-v2", nombre: "Metamorpho Vol. 2", anios: "1993", era: "post-crisis", rangos: [[1, 4]], verificado: true },
    { vol: "mm-yo", nombre: "Metamorpho: Year One", anios: "2007-2008", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "mm-em", nombre: "Metamorpho: The Element Man", anios: "2024-2025", era: "dawn-of-dc", rangos: [[1, 6]], soloNombre: true, verificado: true },
];
METAMORPHO_SERIES.forEach(s => { s.portadas = METAMORPHO_PORTADAS[s.vol]; });
const METAMORPHO_ENTRADAS = construirEntradasRun(METAMORPHO_SERIES, "metamorpho-run-usa");
poblarBotonesVolumenRun("metamorpho-run-usa", METAMORPHO_SERIES);
