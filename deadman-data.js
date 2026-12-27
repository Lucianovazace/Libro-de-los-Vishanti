// ============================================================
// DEADMAN (BOSTON BRAND) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "dead-"; constantes: DEADMAN_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Deadman no tenía ninguna serie propia cargada
// (solo Flashpoint: Deadman and the Flying Graysons en eventos-dc-data.js y Lobo/Deadman en lobo-data.js, que no se tocan).
// Cargado (numeración y portadas = Comic Vine, volúmenes 1328, 3105, 3443, 3598, 4178, 4732, 27328, 9398, 9397, 18118, 40402, 94617, 105743, 172456), orden de publicación:
//   Strange Adventures #205-216 (1967-69, Neal Adams); Adventure Comics #459-460 (1978); Deadman (1985) #1-7; Deadman (1986) #1-4;
//   Deadman: Love After Death (1989-90) #1-2; Deadman: Exorcism (1992-93) #1-2; Batman/Deadman: Death and Glory (1997); Deadman: Dead Again (2001) #1-5;
//   Deadman (2002) #1-9; Deadman (2006-07) #1-13; Deadman (2011-14, Neal Adams, Book One a Five) #1-5; Deadman: Dark Mansion of Forbidden Love (2016) #1-3;
//   Deadman (2018) #1-6; The Deadman (2026) #1-5.
// Era: 1967-1985 = pre-crisis; 1986-2007 = post-crisis; 2011-14 = nuevos-52; 2016-18 = renacimiento; 2026 = dawn-of-dc.
// verificado:false: Adventure Comics (Deadman) (Deadman también está en #461-466, que ya cargó jsa-data.js como "Adventure Comics (JSA)": no se repiten),
//   The Deadman (2026) (miniserie de 6; #6 con fecha ene. 2027, no cargado) y Deadman (1985)/(1986) (no confirmé si son reimpresiones o material nuevo).
// Sin cargar: tomos (DC Finest: Deadman, Deadman Walking, Dark Mansion TPB 2017, Deadman TPB 2018), The Deadman (2026) #6, Brave and the Bold #79 y #86
//   (ya están en batman-data.js), apariciones en otras series (Aquaman, Blackest Night, Brightest Day, Action Comics Weekly, etc.).
// Alias: no se usan; todas las series van soloNombre.
// ============================================================
const _CLDMN = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _dmnMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLDMN + p.slice(i + 1); }); return o; };
const DEADMAN_PORTADAS = {
    "dead-sa": _dmnMapa("205,0/4/8747-1328-9658-1-strange-adventures.jpg;206,0/4/8817-1328-9734-1-strange-adventures.jpg;207,0/4/8874-1328-9797-1-strange-adventures.jpg;208,0/4/8933-1328-9864-1-strange-adventures.jpg;209,0/4/8982-1328-9923-1-strange-adventures.jpg;210,3/35249/717094-strange210.jpg;211,3/35249/717095-strange211.jpg;212,3/35249/717096-strange212.jpg;213,1/15776/10109161-strange_adventures_213.jpg;214,3/35249/717098-strange214.jpg;215,3/35249/717099-strange215.jpg;216,0/4/9025-1328-9974-1-strange-adventures.jpg"),
    "dead-ac": _dmnMapa("459,0/9541/321217-3105-124382-1-adventure-comics.jpg;460,8/84205/2900036-adventure460.jpg"),
    "dead-85": _dmnMapa("1,0/4/22805-3443-25443-1-deadman.jpg;2,0/4/22888-3443-25534-1-deadman.jpg;3,0/4/22986-3443-25640-1-deadman.jpg;4,0/4/23073-3443-25736-1-deadman.jpg;5,0/4/23166-3443-25836-1-deadman.jpg;6,0/4/23251-3443-25928-1-deadman.jpg;7,0/4/23349-3443-26034-1-deadman.jpg"),
    "dead-86": _dmnMapa("1,6/67663/2658218-01.jpg;2,6/67663/2658220-02.jpg;3,6/67663/2658219-03.jpg;4,6/67663/2658221-04.jpg"),
    "dead-la": _dmnMapa("1,6/67663/2658251-01.jpg;2,6/67663/2658252-02.jpg"),
    "dead-ex": _dmnMapa("1,6/67663/2658245-01.jpg;2,6/67663/2658246-02.jpg"),
    "dead-dg": _dmnMapa("1,3/31666/908543-deathglory.jpg"),
    "dead-da": _dmnMapa("1,0/4/54910-9398-76361-1-deadman-dead-again.jpg;2,0/4/54911-9398-76362-1-deadman-dead-again.jpg;3,0/4/54912-9398-76363-1-deadman-dead-again.jpg;4,0/4/54913-9398-76364-1-deadman-dead-again.jpg;5,0/4/54914-9398-76365-1-deadman-dead-again.jpg"),
    "dead-02": _dmnMapa("1,6/67663/2658232-01.jpg;2,6/67663/2658233-02.jpg;3,6/67663/2658234-03.jpg;4,6/67663/2658235-04.jpg;5,6/67663/2658236-05.jpg;6,6/67663/2658237-06.jpg;7,6/67663/2658238-07.jpg;8,6/67663/2658239-08.jpg;9,6/67663/2658240-09.jpg"),
    "dead-06": _dmnMapa("1,0/1867/165343-18118-112840-1-deadman.jpg;2,0/1867/165360-18118-112841-1-deadman.jpg;3,0/1867/165364-18118-112842-1-deadman.jpg;4,0/1867/165366-18118-112843-1-deadman.jpg;5,0/1202/88306-18118-106154-1-deadman.jpg;6,0/574/109746-18118-108588-1-deadman.jpg;7,0/1867/165369-18118-112844-1-deadman.jpg;8,0/1867/165371-18118-112845-1-deadman.jpg;9,0/1867/165372-18118-112846-1-deadman.jpg;10,0/1867/165374-18118-112847-1-deadman.jpg;11,0/1867/165384-18118-112848-1-deadman.jpg;12,0/9245/291711-18118-122030-1-deadman.jpg;13,0/574/208393-18118-115458-1-deadman.jpg"),
    "dead-11": _dmnMapa("1,6/64770/1834776-deadv1_cv_copy.jpg;2,6/67663/3752417-02.jpg;3,6/67663/3767745-03.jpg;4,6/67663/3556374-04.jpg;5,6/67663/3775336-05.jpg"),
    "dead-dm": _dmnMapa("1,6/67663/5470240-01.jpg;2,6/67663/5573668-02.jpg;3,6/67663/5689537-03.jpg"),
    "dead-18": _dmnMapa("1,6/67663/6123807-01.jpg;2,6/67663/6175550-02.jpg;3,6/67663/6224088-03.jpg;4,6/67663/6280799-04.jpg;5,6/67663/6339821-05.jpg;6,6/67663/6386745-06.jpg"),
    "dead-26": _dmnMapa("1,11161/111615891/10087500-cover.jpg;2,11161/111615891/10112524-cover.jpg;3,11/110017/10146225-wwww.jpg;4,11161/111615891/10176549-cover.jpg;5,11161/111615891/10206107-cover.jpg")
};
const DEADMAN_SERIES = [
    { vol: "dead-sa", nombre: "Strange Adventures (Deadman)", anios: "1967-1969", era: "pre-crisis", rangos: [[205, 216]], soloNombre: true, verificado: true },
    { vol: "dead-ac", nombre: "Adventure Comics (Deadman)", anios: "1978", era: "pre-crisis", rangos: [[459, 460]], soloNombre: true, verificado: false },
    { vol: "dead-85", nombre: "Deadman (1985)", anios: "1985", era: "pre-crisis", rangos: [[1, 7]], soloNombre: true, verificado: false },
    { vol: "dead-86", nombre: "Deadman (1986)", anios: "1986", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, verificado: false },
    { vol: "dead-la", nombre: "Deadman: Love After Death", anios: "1989-1990", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, verificado: true },
    { vol: "dead-ex", nombre: "Deadman: Exorcism", anios: "1992-1993", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, verificado: true },
    { vol: "dead-dg", nombre: "Batman/Deadman: Death and Glory", anios: "1997", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "dead-da", nombre: "Deadman: Dead Again", anios: "2001", era: "post-crisis", rangos: [[1, 5]], soloNombre: true, verificado: true },
    { vol: "dead-02", nombre: "Deadman (2002)", anios: "2002", era: "post-crisis", rangos: [[1, 9]], soloNombre: true, verificado: true },
    { vol: "dead-06", nombre: "Deadman (2006)", anios: "2006-2007", era: "post-crisis", rangos: [[1, 13]], soloNombre: true, verificado: true },
    { vol: "dead-11", nombre: "Deadman (2011)", anios: "2011-2014", era: "nuevos-52", rangos: [[1, 5]], soloNombre: true, verificado: true },
    { vol: "dead-dm", nombre: "Deadman: Dark Mansion of Forbidden Love", anios: "2016", era: "renacimiento", rangos: [[1, 3]], soloNombre: true, verificado: true },
    { vol: "dead-18", nombre: "Deadman (2018)", anios: "2018", era: "renacimiento", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "dead-26", nombre: "The Deadman (2026)", anios: "2026", era: "dawn-of-dc", rangos: [[1, 5]], soloNombre: true, verificado: false }
];
DEADMAN_SERIES.forEach(s => { s.portadas = DEADMAN_PORTADAS[s.vol]; });
const DEADMAN_ENTRADAS = construirEntradasRun(DEADMAN_SERIES, "deadman-run-usa");
poblarBotonesVolumenRun("deadman-run-usa", DEADMAN_SERIES);
