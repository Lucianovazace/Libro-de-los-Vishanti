// ============================================================
// ANIMAL MAN (Buddy Baker) - RUN EN USA (complemento). Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// YA CARGADO EN eventos-dc-data.js (NO se repite, con portadas Whakoom): Animal Man Vol. 1 (1988-95, Morrison/Milligan) #1-89 + Annual #1 (1993, The Children's Crusade),
// Animal Man Vol. 2 (Nuevos 52, 2011-14, Lemire) #0-29 + Annual #1 y #2, y Secret Origins Vol. 2 #39 (Animal Man: The Myth of the Creation).
// Cargado acá (complemento confirmado en Whakoom, existencia, numeración y portadas), orden de publicación:
//   Strange Adventures Vol. 1 #180 y #184 (1965-66; primera aparición de Buddy Baker y su regreso) y The Last Days of Animal Man #1-6 (2009).
// NO CARGADO: no existe una serie Animal Man 2023 / Vol. 3 ni un Animal Man: Rebirth ni Anthology (búsquedas en Whakoom sin resultados; tampoco en Wikipedia).
// Tomos (Omnibus, Animal Man by Grant Morrison, Lemire Omnibus, compendios), Strange Adventures #190 y otras apariciones (Justice League Dark, Aquaman, Doom Patrol) no se cargan.
// Alias: soloNombre (no hay tomo del Contiene que cite estas series).
// Fuentes: Whakoom (portadas y numeración), Wikipedia (Animal Man (comics)), dic. 2026.
// ============================================================
const ANIMAL_MAN_PORTADAS = {
    "am-strange": {"#180":"31/3b/b6f5fc5638664dafbf299827c7e039ba","#184":"06/06/0ca70d20bcbb4064b12104c376ae3ef7"},
    "am-lastdays": {"#1":"3f/3c/09951b267518499e999bdc5c73263cf9","#2":"24/18/ac9310dfaed347d39dcee54a6944a74c","#3":"16/14/c20b8b2934ab41d1b59c343b2cf1c318","#4":"34/0b/2c3f825b5a7f42b787d3194e670a2879","#5":"2f/21/f7f8c53adee44783a56c1661fa15e788","#6":"13/2a/8f45dd4f8e94484295359ff7db708f05"}
};
const ANIMAL_MAN_SERIES = [
    { vol: "am-strange", nombre: "Strange Adventures (Animal Man)", anios: "1965-1966", era: "pre-crisis", numeros: [180, 184], soloNombre: true, verificado: true },
    { vol: "am-lastdays", nombre: "The Last Days of Animal Man", anios: "2009", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
];
ANIMAL_MAN_SERIES.forEach(s => { s.portadas = ANIMAL_MAN_PORTADAS[s.vol]; });
const ANIMAL_MAN_ENTRADAS = construirEntradasRun(ANIMAL_MAN_SERIES, "animal-man-run-usa");
poblarBotonesVolumenRun("animal-man-run-usa", ANIMAL_MAN_SERIES);
