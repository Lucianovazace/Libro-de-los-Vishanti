// ============================================================
// BLACK ADAM (TETH-ADAM) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "ba-"; constantes: BLACKADAM_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: ya estaban "Black Adam: Endless Winter Special" y
// "Knight Terrors: Black Adam" (eventos-dc-data.js) y "Black Adam: The Justice Society Files - Doctor Fate" (doctor-fate-data.js); no se repiten.
// Cargado (numeración y portadas = Comic Vine, volúmenes 19003, 122206, 143747, 143963), orden de publicación:
//   Black Adam: The Dark Age (2007-08) #1-6; Black Adam: Year of the Villain (2019) #1; Black Adam (2022-23) #1-12;
//   Black Adam: The Justice Society Files (2022) #1-3 (Hawkman, Cyclone, Atom Smasher; el #4 es Doctor Fate y ya está cargado en doctor-fate-data.js).
// Era: 2007-08 = post-crisis; 2019 = renacimiento; 2022-23 = infinite-frontier.
// Sin cargar: tomos (The Dark Age TPB 2008, Black Adam/JSA: Black Reign, Rise and Fall of an Empire, Theogony, The Justice Society Files TPB, Black Adam and Isis),
//   ediciones extranjeras (Panini), y apariciones en 52, JSA, The Power of Shazam!, Countdown, etc. (quedan en esos runs).
// Alias: no se usan; todas las series van soloNombre.
// ============================================================
const _CLBA = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _baMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLBA + p.slice(i + 1); }); return o; };
const BLACKADAM_PORTADAS = {
    "ba-da": _baMapa("1,0/787/166801-19003-112973-2-black-adam-the-dark.jpg;2,0/787/192950-19003-114440-1-black-adam-the-dark.jpg;3,0/40/206580-19003-115392-1-black-adam-the-dark.jpg;4,0/40/232011-19003-117961-1-black-adam-the-dark.jpg;5,0/40/258359-19003-120184-1-black-adam-the-dark.jpg;6,0/40/295354-19003-122223-1-black-adam-the-dark.jpg"),
    "ba-yv": _baMapa("1,6/67663/7116646-01.jpg"),
    "ba-22": _baMapa("1,6/67663/8590321-6324907951-21005.jpg;2,11144/111442876/8583455-bdbdshb.jpg;3,11/110017/8622021-wwww.jpg;4,11/110017/8658433-wwww.jpg;5,11144/111442876/8687136-large-8277999.jpg;6,11144/111442876/8719544-a0fd8d98265459e770be3865971a8af42a57.jpg;7,11144/111442876/8786635-black-adam-7.jpg;8,11144/111442876/8831784-black-adam-8.jpg;9,11/110017/8871699-wwww.jpg;10,11/110017/8909131-wwww.jpg;11,11/110017/8944077-wwww.jpg;12,11/110017/8987450-wwww.jpg"),
    "ba-jsf": _baMapa("1,11144/111442876/8562089-black-adam-jsf-hawkman-1.jpg;2,11144/111442876/8601439-black-adam-jsf-cyclone-1.jpg;3,11144/111442876/8646069-black-adam-the-justice-society-files-atom-smasher-1-1.jpg")
};
const BLACKADAM_SERIES = [
    { vol: "ba-da", nombre: "Black Adam: The Dark Age", anios: "2007-2008", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "ba-yv", nombre: "Black Adam: Year of the Villain", anios: "2019", era: "renacimiento", rangos: [[1, 1]], soloNombre: true, verificado: true },
    { vol: "ba-22", nombre: "Black Adam (2022)", anios: "2022-2023", era: "infinite-frontier", rangos: [[1, 12]], soloNombre: true, verificado: true },
    { vol: "ba-jsf", nombre: "Black Adam: The Justice Society Files", anios: "2022", era: "infinite-frontier", rangos: [[1, 3]], soloNombre: true, verificado: true }
];
BLACKADAM_SERIES.forEach(s => { s.portadas = BLACKADAM_PORTADAS[s.vol]; });
const BLACKADAM_ENTRADAS = construirEntradasRun(BLACKADAM_SERIES, "black-adam-run-usa");
poblarBotonesVolumenRun("black-adam-run-usa", BLACKADAM_SERIES);
