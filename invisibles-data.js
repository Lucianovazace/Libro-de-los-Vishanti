// ============================================================
// THE INVISIBLES (Grant Morrison, Vertigo/DC) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "inv-"; constantes: INVISIBLES_*, _CLINV.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: The Invisibles tenía 0 menciones (solo "Arthur and the Invisibles", película sin relación).
// Toda la lista de personajes sugerida (The Atom ... Hellblazer) ya tenía run propio (Black Canary vive en birds-of-prey-data.js); se tomó The Invisibles (Vertigo).
// Numeración, fechas y portadas = Comic Vine (volúmenes 5247, 5956 y 7289). Vol. 1 #1-25 (sept. 1994 - oct. 1996), Vol. 2 #1-22 (feb. 1997 - feb. 1999),
//   Vol. 3 #1-12 (abr. 1999 - jun. 2000; la serie cuenta hacia atrás: #12 salió primero y #1 último, por eso los números van en orden descendente).
// Sin cargar: tomos (Say You Want a Revolution, Apocalipstick, Entropy in the U.K., Bloody Hell in America, Counting to None, Kissing Mister Quimper, The Invisible Kingdom, Deluxe Editions, Omnibus).
// ============================================================
const _CLINV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _invMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLINV + p.slice(i + 1).replace(/^\//, ""); }); return o; };
const INVISIBLES_PORTADAS = {
    "inv-v1": _invMapa("1,6/67663/4404800-01.jpg;2,6/67663/4404801-02.jpg;3,6/67663/4404803-03.jpg;4,6/67663/4404805-04.jpg;5,6/67663/4404806-05.jpg;6,6/67663/4404807-06.jpg;7,6/67663/4404810-07.jpg;8,6/67663/4404811-08.jpg;9,6/67663/4404812-09.jpg;10,6/67663/4404813-10.jpg;11,6/67663/4404814-11.jpg;12,6/67663/4404815-12.jpg;13,6/67663/4404816-13.jpg;14,6/67663/4404817-14.jpg;15,6/67663/4404818-15.jpg;16,6/67663/4404819-16.jpg;17,6/67663/4404820-17.jpg;18,6/67663/4404821-18.jpg;19,6/67663/4404822-19.jpg;20,6/67663/4404823-20.jpg;21,6/67663/4404824-21.jpg;22,6/67663/4404825-22.jpg;23,6/67663/4404826-23.jpg;24,6/67663/4404827-24.jpg;25,6/67663/4404829-25.jpg"),
    "inv-v2": _invMapa("1,6/67663/4404838-01.jpg;2,6/67663/4404839-02.jpg;3,6/67663/4404840-03.jpg;4,6/67663/4404841-04.jpg;5,6/67663/4404842-05.jpg;6,6/67663/4404843-06.jpg;7,6/67663/4404844-07.jpg;8,6/67663/4404845-08.jpg;9,6/67663/4404846-09.jpg;10,6/67663/4404847-10.jpg;11,6/67663/4404848-11.jpg;12,6/67663/4404849-12.jpg;13,6/67663/4404850-13.jpg;14,6/67663/4404851-14.jpg;15,6/67663/4404852-15.jpg;16,6/67663/4404853-16.jpg;17,6/67663/4404854-17.jpg;18,6/67663/4404855-18.jpg;19,6/67663/4404856-19.jpg;20,6/67663/4404857-20.jpg;21,6/67663/4404858-21.jpg;22,6/67663/4404859-22.jpg"),
    "inv-v3": _invMapa("1,6/67663/4404861-01.jpg;2,6/67663/4404862-02.jpg;3,6/67663/4404863-03.jpg;4,6/67663/4404864-04.jpg;5,6/67663/4404865-05.jpg;6,6/67663/4404866-06.jpg;7,6/67663/4404868-07.jpg;8,6/67663/4404870-08.jpg;9,6/67663/4404872-09.jpg;10,6/67663/4404873-10.jpg;11,6/67663/4404874-11.jpg;12,6/67663/4404875-12.jpg")
};
const INVISIBLES_PC = "post-crisis";
const INVISIBLES_SERIES = [
    { vol: "inv-v1", nombre: "The Invisibles", anios: "1994-1996", era: INVISIBLES_PC, rangos: [[1, 25]], soloNombre: true, estricto: true, verificado: true },
    { vol: "inv-v2", nombre: "The Invisibles Vol. 2", anios: "1997-1999", era: INVISIBLES_PC, rangos: [[1, 22]], soloNombre: true, estricto: true, verificado: true },
    { vol: "inv-v3", nombre: "The Invisibles Vol. 3", anios: "1999-2000", era: INVISIBLES_PC, numeros: ["12", "11", "10", "9", "8", "7", "6", "5", "4", "3", "2", "1"], soloNombre: true, estricto: true, verificado: true }
];
INVISIBLES_SERIES.forEach(s => { s.portadas = INVISIBLES_PORTADAS[s.vol]; });
const INVISIBLES_ENTRADAS = construirEntradasRun(INVISIBLES_SERIES, "invisibles-run-usa");
poblarBotonesVolumenRun("invisibles-run-usa", INVISIBLES_SERIES);
