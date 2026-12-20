// ============================================================
// THE QUESTION (Vic Sage / Renee Montoya) - RUN EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// NO SE DUPLICA lo ya cargado en eventos-dc-data.js: The Question Vol. 1 (1987-90) #1-36 + Annual #1-2 (edc-question), Convergence: The Question #1-2,
// Final Crisis: Revelations #1-5 (Renee Montoya) y 52. Batman: Urban Legends (Question/Batman, #14) está en batman-data.js.
// Este run carga solo el complemento confirmado en Whakoom (existencia, numeración y portadas), cotejado con Wikipedia (Question (character)), dic. 2026:
//   The Question Quarterly #1-5 (1990-92), Azrael Plus The Question (1996, one-shot), The Question Returns (1996, one-shot),
//   The Question (2005, miniserie de Rick Veitch, #1-6), Crime Bible: The Five Lessons of Blood #1-5 (2007-08, Renee Montoya),
//   The Question: The Deaths of Vic Sage #1-4 (2019-20, Black Label, Jeff Lemire) y Batman/Green Arrow/The Question: Arcadia #1-4 (2025-26).
// Orden de publicación (la cronología interna no difiere).
// NO CARGADO: no existen en Whakoom/Wikipedia/dcuguide "The Question Special", "Huntress/Question" ni "Question/Batman" como títulos propios;
// las historias de Renee Montoya en Detective Comics #854-863 (Rucka) son backups de otra serie (tomos: Pipeline / Five Books of Blood, no se cargan);
// Mysterious Suspense #1 (Charlton, 1968) no figura como edición DC. Tomos (Zen and Violence, Pipeline, Omnibus, DC Finest) no se cargan.
// Alias: "Crime Bible: Five Lessons of Blood" (cita de DC Colección Héroes y Villanos #18). El resto va soloNombre para no volver ambiguo el alias "The Question"
// que ya resuelve a The Question Vol. 1 (eventos-dc-data.js) en los Contiene de los tomos de Ovni.
// ============================================================
const QUESTION_PORTADAS = {
    "q-quarterly": {"#1":"24/32/6fe32942ad7241dc804c06626adf2b6b","#2":"05/2d/d375d88a0ca64088b8d03d9584e050f9","#3":"0c/21/31c15beb8ab848e79b45ae239de5cd54","#4":"3e/00/c640a16b4c6d4307bf30f41d7dcf96b4","#5":"07/20/3b326ad1e63c41f19830708bde056ce6"},
    "q-azrael": {"#1":"07/03/05fb02149cb947b5afc20e9e34edc751"},
    "q-returns": {"#1":"24/05/1d4959d87cdc4661bf7be39a8f55c6a0"},
    "q-2005": {"#1":"3d/2f/d0f6b71029fc4c5d840bf39961a061ec","#2":"12/3d/bb08c2d7b1b4416aa346d1239423684d","#3":"24/2e/8bd0d7110cdd4ecfaf57205178906071","#4":"20/0e/0893dbb7a7134d1b970dec0c0b4e9bc6","#5":"28/3e/6f7639aa51b3469cacd9cbce1fc2f7ee","#6":"04/03/43380f11ff4a4ec1987267db7e4534ed"},
    "q-crime-bible": {"#1":"18/12/05db7f93b06c406d8060c7d7e3d9bbd4","#2":"28/22/0e4babaee8ac456b99527d4db369eb68","#3":"07/34/add67d1ae62747e09c7964a585cf9098","#4":"00/2e/8a4b1b26ae984e329803fa8e48264fa2","#5":"0b/33/abac6fc10eb44410a2314ed01d94e2c4"},
    "q-deaths": {"#1":"0f/31/2c3e94073fcf4ea48fdbb6cd2aff7574","#2":"30/24/59477672d08b4c3fa06594a999afa02b","#3":"0a/33/4b25a90f44c24d25a774e387739466b2","#4":"0d/05/13bd8377feba4f52be410a3328c497c8"},
    "q-arcadia": {"#1":"33/3f/f697df9fc8164bc5a69ee722abbe32fe","#2":"37/3d/59870b7edee24b3fb976cfd18f6994a5","#3":"19/03/9953334565b3455db393151e35ebaf02","#4":"25/39/5bca0d16bf3840a0b6d3a8f9ac94498e"}
};
const QUESTION_SERIES = [
    { vol: "q-quarterly", nombre: "The Question Quarterly", anios: "1990-1992", era: "post-crisis", rangos: [[1, 5]], soloNombre: true, verificado: true },
    { vol: "q-azrael", nombre: "Azrael Plus The Question", anios: "1996", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "q-returns", nombre: "The Question Returns", anios: "1996", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "q-2005", nombre: "The Question (2005)", anios: "2005", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "q-crime-bible", nombre: "Crime Bible: The Five Lessons of Blood", anios: "2007-2008", era: "post-crisis", rangos: [[1, 5]], alias: ["Crime Bible: Five Lessons of Blood"], verificado: true },
    { vol: "q-deaths", nombre: "The Question: The Deaths of Vic Sage", anios: "2019-2020", era: "renacimiento", rangos: [[1, 4]], soloNombre: true, verificado: true },
    { vol: "q-arcadia", nombre: "Batman/Green Arrow/The Question: Arcadia", anios: "2025-2026", era: "dawn-of-dc", rangos: [[1, 4]], soloNombre: true, verificado: true },
];
QUESTION_SERIES.forEach(s => { s.portadas = QUESTION_PORTADAS[s.vol]; });
const QUESTION_ENTRADAS = construirEntradasRun(QUESTION_SERIES, "question-run-usa");
poblarBotonesVolumenRun("question-run-usa", QUESTION_SERIES);
