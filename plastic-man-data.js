// ============================================================
// PLASTIC MAN (Eel O'Brian, DC) - RUN EN USA (complemento). Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Antes de cargar se chequeó título por título contra listaMedia y todos los *-data.js: ya estaba cargado Plastic Man Vol. 4 (2003-06, #1-20, eventos-dc-data.js, edc-plastic4,
// incluye la historia "Rubber Bandits" del #2) y NO se duplica. Convergence: Plastic Man and the Freedom Fighters no estaba.
// Cargado (Whakoom: existencia, numeración y portadas): Plastic Man Vol. 2 (1966-77, #1-20; Whakoom numera corrido: #1-10 de 1966-68 y #11-20 de 1976-77, no hay Vol. 1 de DC),
// Plastic Man Vol. 3 (1988-89, #1-4), Plastic Man Special (1999), Plastic Man 80 Page Giant (2004), Green Lantern/Plastic Man: Weapons of Mass Deception (2011),
// Convergence: Plastic Man and the Freedom Fighters (2015, #1-2), Plastic Man Vol. 5 (2018-19, #1-6) y Plastic Man No More! (2024-25, #1-4).
// Orden de publicación (la cronología interna de Plastic Man no difiere).
// NO CARGADO: Police Comics y Plastic Man (Quality, 1941-56): editorial Quality, Whakoom solo tiene la revista y el facsímil; "Rubberbandits" no es serie propia (es historia de Vol. 4 #2);
// "Plastic Man/Elongated Man" y una serie Dawn of DC propia no existen en Whakoom; DC Special #15 (All Plastic Man) y otros cameos son de series ajenas; tomos (Rubber Banded, DC Finest, Archive Editions) y variantes.
// Alias: Vol. 2 usa "Plastic Man" (Contiene que citen "Plastic Man #N"; la desambiguación con Vol. 4 la hace el año del Contiene). El resto va soloNombre.
// Fuentes: Whakoom (portadas y numeración), comicbookreadingorders.com y dcuguide.com (fechas), dic. 2026.
// ============================================================
const PLASTIC_MAN_PORTADAS = {
    "pm-v2": {"#1":"2d/22/7fca8a3daffd472486aa5c71002a0e6c","#2":"0e/2a/648b9803c16146c7a1d2608ed1fb227c","#3":"10/27/1473f459141a4b87aebb039e28d9ebd4","#4":"2c/0c/d1fd4cbf941d4e0fb338e3c3cd8ab363","#5":"07/01/03c7a4496d194e2e9e1f7b877986f9f0","#6":"22/05/4b01706dc49e4cddb3290fcf43e4bf17","#7":"04/3c/91f982aa6e7a4442b42a5bc1d973e4c1","#8":"0d/25/9f8e2488bd3a436a82f6ff10d08d0aba","#9":"3a/0b/60ed4bac74e54cab873f0e8a6efa9be1","#10":"3a/13/6ca6f8f77ef1420992b117423be04dc1","#11":"09/24/d349938533aa40d0984e16e6261e1fc1","#12":"23/0a/faec3030342d4702844eb441a711d190","#13":"19/23/5b570860442442c8b889b932896e1029","#14":"23/36/d134a02b8cbc471da292797968abf0a0","#15":"1d/16/8179f3a9cc244d5c85c072019e67c174","#16":"37/3d/77fad27781f943b2829a239fe42a6a0f","#17":"19/01/f63939c9fd724658b3101a6073c9c4de","#18":"26/01/ed3542f493ff40a397ae00d08f2dc973","#19":"0b/04/53917fa7e5bd4863b8d53b2fb67bd31d","#20":"3d/39/8485a577648643ee91df9e1084cd279e"},
    "pm-v3": {"#1":"16/2f/9e6d44a8e36b42a18b862734a2353a7e","#2":"3b/2c/286999bdcaf04048babfc63eefd95ce1","#3":"08/12/cbceca1e567a4a079de028f7d31c4f0e","#4":"08/09/b102e2c8043b4761a8884eed424dbde8"},
    "pm-special": {"#1":"20/1c/c51951a3a8a843d185e53ace108c54c2"},
    "pm-giant": {"#1":"21/1c/28589cd9382d4370b86078ac7a8552ed"},
    "pm-glpm": {"#1":"16/09/c9eb23e84a9148ae8cfb71dcbb34d954"},
    "pm-conv": {"#1":"0c/13/66aadccf216f4dc2a42684c54ee0490f","#2":"2f/29/d022b38aa7804a5db83ab459e098d5e0"},
    "pm-v5": {"#1":"16/19/5be8f57e5e794f98ab9008e10d5de9eb","#2":"04/05/f3a642b28c9b4a0fb59927750153aa39","#3":"1f/1a/a6ae2e8a20514633a80cd3a671734ea9","#4":"0b/3d/51537be6c1564563b3acb583f4cd56e5","#5":"1a/1a/e1f21e3121d34b37aba52fbb5997c2c2","#6":"2c/03/031d65d8359f4e099a6e70a4e29ad310"},
    "pm-nomore": {"#1":"17/22/90f3c801523a4de1b831771b5df3b6f2","#2":"01/26/3c28413a0b144ddebf5297ac9e9695d5","#3":"33/3f/cf090d7fdea94604913af6c59adeac1d","#4":"22/12/c48c3f5d046b4c97bcb751de0a34b739"}
};
const PLASTIC_MAN_SERIES = [
    { vol: "pm-v2", nombre: "Plastic Man Vol. 2", anios: "1966-1977", era: "pre-crisis", rangos: [[1, 20]], alias: ["Plastic Man"], verificado: true },
    { vol: "pm-v3", nombre: "Plastic Man Vol. 3", anios: "1988-1989", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, verificado: true },
    { vol: "pm-special", nombre: "Plastic Man Special", anios: "1999", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "pm-giant", nombre: "Plastic Man 80 Page Giant", anios: "2004", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Plastic Man 80-Page Giant"], verificado: true },
    { vol: "pm-glpm", nombre: "Green Lantern/Plastic Man: Weapons of Mass Deception", anios: "2011", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Green Lantern/Plastic Man", "Green Lantern / Plastic Man: Weapons of Mass Deception"], verificado: true },
    { vol: "pm-conv", nombre: "Convergence: Plastic Man and the Freedom Fighters", anios: "2015", era: "nuevos-52", rangos: [[1, 2]], soloNombre: true, verificado: true },
    { vol: "pm-v5", nombre: "Plastic Man Vol. 5", anios: "2018-2019", era: "renacimiento", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "pm-nomore", nombre: "Plastic Man No More!", anios: "2024-2025", era: "dawn-of-dc", rangos: [[1, 4]], soloNombre: true, verificado: true },
];
PLASTIC_MAN_SERIES.forEach(s => { s.portadas = PLASTIC_MAN_PORTADAS[s.vol]; });
const PLASTIC_MAN_ENTRADAS = construirEntradasRun(PLASTIC_MAN_SERIES, "plastic-man-run-usa");
poblarBotonesVolumenRun("plastic-man-run-usa", PLASTIC_MAN_SERIES);
