// ============================================================
// THE DEMON (ETRIGAN) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "dm-"; constantes: DEMON_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Etrigan / The Demon no tenía ninguna serie cargada
// (solo el actor de voz, una lista de personajes y los tomos de Demon Knights de Nuevos 52, que no se tocan).
// Cargado (numeración y portadas = Comic Vine, volúmenes 2548, 3784, 4358, 18553, 26744, 106283, 177363), orden de publicación:
//   The Demon (1972-74) #1-16 (Jack Kirby); The Demon (1987) #1-4 (Matt Wagner); The Demon (1990-95) #0-58 (Alan Grant y Val Semeiks);
//   The Demon Annual #1-2 (1992-93); Demon: Driven Out (2003-04) #1-6; The Demon: Hell Is Earth (2018) #1-6; The Demon (2026) #1.
// Era: 1972-74 = pre-crisis; 1987-2004 = post-crisis; 2018 = renacimiento; 2026 = dawn-of-dc.
// verificado:false: The Demon (2026) (miniserie de 3 números; solo está publicado el #1, CV lista #2 y #3 para ene. y feb. 2027) y The Demon Annual (CV solo lista 2 de los anuales).
// Sin cargar: tomos (DC Finest: The Demon: Birth of the Demon, Hell Is Earth TPB 2018, DC Comics Presents: The Demon Driven Out 2014, Demon Knights ya está en Nuevos 52),
//   The Demon (2026) #2-3 (todavía sin publicar), apariciones en otras series (Batman, Hellblazer, Justice League Dark, etc.).
// Alias: no se usan; todas las series van soloNombre.
// ============================================================
const _CLDM = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _dmMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLDM + p.slice(i + 1); }); return o; };
const DEMON_PORTADAS = {
    "dm-72": _dmMapa("1,6/67663/6868542-01.jpg;2,0/4/11297-2548-12533-1-demon-the.jpg;3,0/4/11367-2548-12619-1-demon-the.jpg;4,0/4/11435-2548-12705-1-demon-the.jpg;5,8/84205/3885404-11507-2548-12797-1-demon-the.jpg;6,0/4/11578-2548-12883-1-demon-the.jpg;7,0/4/11648-2548-12970-1-demon-the.jpg;8,8/84205/3885384-11725-2548-13067-1-demon-the.jpg;9,8/84205/3885392-11854-2548-13239-1-demon-the.jpg;10,0/4/11933-2548-13341-1-demon-the.jpg;11,0/4/12015-2548-13443-1-demon-the.jpg;12,0/4/12085-2548-13533-1-demon-the.jpg;13,0/4/12184-2548-13652-1-demon-the.jpg;14,0/4/12272-2548-13753-1-demon-the.jpg;15,0/4/12355-2548-13850-1-demon-the.jpg;16,8/84205/3885379-12426-2548-13947-1-demon-the.jpg"),
    "dm-87": _dmMapa("1,0/4/24841-3784-27630-1-demon-the.jpg;2,0/4/24939-3784-27737-1-demon-the.jpg;3,0/4/25041-3784-27847-1-demon-the.jpg;4,0/4/25141-3784-27955-1-demon-the.jpg"),
    "dm-90": _dmMapa("0,0/4/35561-4358-39712-1-demon-the.jpg;1,0/4/29685-4358-32996-1-demon-the.jpg;2,0/4/29790-4358-33113-1-demon-the.jpg;3,0/4/29896-4358-33234-1-demon-the.jpg;4,0/4/29999-4358-33349-1-demon-the.jpg;5,0/4/30097-4358-33461-1-demon-the.jpg;6,0/4/30189-4358-33566-1-demon-the.jpg;7,0/4/30393-4358-33809-1-demon-the.jpg;8,0/4/30480-4358-33912-1-demon-the.jpg;9,0/4/51979-4358-69771-1-demon-the.jpg;10,0/4/51980-4358-69772-1-demon-the.jpg;11,0/4/51981-4358-69773-1-demon-the.jpg;12,0/4/51982-4358-69774-1-demon-the.jpg;13,0/3125/119742-4358-109338-1-demon-the.jpg;14,0/4/51983-4358-69775-1-demon-the.jpg;15,0/3125/119743-4358-109339-1-demon-the.jpg;16,0/4/51984-4358-69776-1-demon-the.jpg;17,0/4/51985-4358-69777-1-demon-the.jpg;18,0/4/51986-4358-69778-1-demon-the.jpg;19,0/4/51987-4358-69779-1-demon-the.jpg;20,0/4/51988-4358-69780-1-demon-the.jpg;21,0/4/51989-4358-69781-1-demon-the.jpg;22,0/4/51990-4358-69782-1-demon-the.jpg;23,0/4/51991-4358-69783-1-demon-the.jpg;24,0/4/51992-4358-69784-1-demon-the.jpg;25,0/4/51993-4358-69785-1-demon-the.jpg;26,0/4/51994-4358-69786-1-demon-the.jpg;27,0/4/51995-4358-69787-1-demon-the.jpg;28,0/4/51996-4358-69788-1-demon-the.jpg;29,0/4/51997-4358-69789-1-demon-the.jpg;30,0/4/51998-4358-69790-1-demon-the.jpg;31,0/4/51999-4358-69791-1-demon-the.jpg;32,0/4/52000-4358-69792-1-demon-the.jpg;33,0/4/52001-4358-69793-1-demon-the.jpg;34,0/4/52002-4358-69794-1-demon-the.jpg;35,0/4/52003-4358-69795-1-demon-the.jpg;36,0/4/52004-4358-69796-1-demon-the.jpg;37,0/4/52005-4358-69797-1-demon-the.jpg;38,0/4/52006-4358-69798-1-demon-the.jpg;39,0/4/52007-4358-69799-1-demon-the.jpg;40,3/31666/2357868-cover.jpg;41,3/31666/2358905-cover.jpg;42,3/31666/2360617-cover.jpg;43,3/31666/2360644-cover.jpg;44,3/31666/2360743-cover.jpg;45,3/31666/2360744-cover.jpg;46,3/31666/2366065-cover.jpg;47,3/31666/2366087-cover.jpg;48,3/31666/2366105-cover.jpg;49,3/31666/2366126-cover.jpg;50,3/31666/2366149-cover.jpg;51,6/67663/2757148-51.jpg;52,6/67663/2757149-52.jpg;53,6/67663/2757150-53.jpg;54,6/67663/2757151-54.jpg;55,6/67663/2757152-55.jpg;56,6/67663/2757153-56.jpg;57,6/67663/2757155-57.jpg;58,6/67663/2757154-58.jpg"),
    "dm-an": _dmMapa("1,0/3125/118497-18553-109257-1-demon-annual.jpg;2,3/31666/1119971-d_cover.jpg"),
    "dm-do": _dmMapa("1,0/9116/840673-1.jpg;2,0/9116/840672-2.jpg;3,0/9116/840662-3.jpg;4,0/9116/840660-4.jpg;5,0/9116/840644-5.jpg;6,0/9116/840641-6.jpg"),
    "dm-he": _dmMapa("1,6/67663/6152992-01.jpg;2,6/67663/6204702-02.jpg;3,6/67663/6245415-03.jpg;4,6/67663/6303569-04.jpg;5,6/67663/6352529-05.jpg;6,6/67663/6397178-06.jpg"),
    "dm-26": _dmMapa("1,11161/111615891/10206113-cover.jpg")
};
const DEMON_SERIES = [
    { vol: "dm-72", nombre: "The Demon (1972)", anios: "1972-1974", era: "pre-crisis", rangos: [[1, 16]], soloNombre: true, verificado: true },
    { vol: "dm-87", nombre: "The Demon (1987)", anios: "1987", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, verificado: true },
    { vol: "dm-90", nombre: "The Demon (1990)", anios: "1990-1995", era: "post-crisis", rangos: [[0, 58]], soloNombre: true, verificado: true },
    { vol: "dm-an", nombre: "The Demon Annual", anios: "1992-1993", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, verificado: false },
    { vol: "dm-do", nombre: "Demon: Driven Out", anios: "2003-2004", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "dm-he", nombre: "The Demon: Hell Is Earth", anios: "2018", era: "renacimiento", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "dm-26", nombre: "The Demon (2026)", anios: "2026", era: "dawn-of-dc", rangos: [[1, 1]], soloNombre: true, verificado: false }
];
DEMON_SERIES.forEach(s => { s.portadas = DEMON_PORTADAS[s.vol]; });
const DEMON_ENTRADAS = construirEntradasRun(DEMON_SERIES, "demon-run-usa");
poblarBotonesVolumenRun("demon-run-usa", DEMON_SERIES);
