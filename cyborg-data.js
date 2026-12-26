// ============================================================
// CYBORG (Victor Stone) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "cy-"; constantes: CYBORG_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Cyborg (Victor Stone) no tenía series propias cargadas.
// Cargado (numeración y portadas = Comic Vine, volúmenes 83480, 93915, 94266, 150427), orden de publicación:
//   Cyborg (2015-16) #1-12; Cyborg: Rebirth (2016) #1; Cyborg (2016-18) #1-23; Cyborg (2023-24) #1-6.
// Era: 2015-16 = nuevos-52 (antes de Rebirth); 2016-18 = renacimiento; 2023-24 = dawn-of-dc.
// Sin cargar: tomos (CV 89154 "Cyborg" TPB 1-2, 100121 TPB 1-3, Cyborg: Homecoming 157556); apariciones en Justice League, Teen Titans, New Teen Titans, DC Comics Presents, etc. (quedan en esos runs).
//   Cyborg Superman (Hank Henshaw) es otro personaje: no va acá.
// Alias: no se usan; todas las series van soloNombre.
// ============================================================
const _CLCY = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _cyMapa = (pre, s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLCY + pre + p.slice(i + 1); }); return o; };
const CYBORG_PORTADAS = {
    "cy-15": _cyMapa("6/67663/", "1,4701613-01.jpg;2,4765965-02.jpg;3,4839475-03.jpg;4,4878057-04.jpg;5,4936423-05.jpg;6,4966441-06.jpg;7,5022065-07.jpg;8,5064539-08.jpg;9,5112693-09.jpg;10,5175705-10.jpg;11,5226141-11.jpg;12,5279544-12.jpg"),
    "cy-rb": _cyMapa("6/67663/", "1,5422106-01.jpg"),
    "cy-16": _cyMapa("6/67663/", "1,5444228-01.jpg;2,5470236-02.jpg;3,5491620-03.jpg;4,5513299-04.jpg;5,5534512-05.jpg;6,5573664-06.jpg;7,5602569-07.jpg;8,5629799-08.jpg;9,5677425-09.jpg;10,5723734-10.jpg;11,5789121-11.jpg;12,5836005-12.jpg;13,5886568-13.jpg;14,5941578-14.jpg;15,6003099-15.jpg;16,6040280-16.jpg;17,6080832-17.jpg;18,6130783-18.jpg;19,6175545-19.jpg;20,6213317-20.jpg;21,6383931-21.jpg;22,6408292-22.jpg;23,6458212-23.jpg"),
    "cy-23": _cyMapa("11/110017/", "1,8944085-wwww.jpg;2,8987453-wwww.jpg;3,9102841-wwww.jpg;4,9136164-wwww.jpg;5,9179002-wwww.jpg;6,9210943-wwww.jpg")
};
const CYBORG_SERIES = [
    { vol: "cy-15", nombre: "Cyborg (2015)", anios: "2015-2016", era: "nuevos-52", rangos: [[1, 12]], soloNombre: true, verificado: true },
    { vol: "cy-rb", nombre: "Cyborg: Rebirth", anios: "2016", era: "renacimiento", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "cy-16", nombre: "Cyborg (2016)", anios: "2016-2018", era: "renacimiento", rangos: [[1, 23]], soloNombre: true, verificado: true },
    { vol: "cy-23", nombre: "Cyborg (2023)", anios: "2023-2024", era: "dawn-of-dc", rangos: [[1, 6]], soloNombre: true, verificado: true }
];
CYBORG_SERIES.forEach(s => { s.portadas = CYBORG_PORTADAS[s.vol]; });
const CYBORG_ENTRADAS = construirEntradasRun(CYBORG_SERIES, "cyborg-run-usa");
poblarBotonesVolumenRun("cyborg-run-usa", CYBORG_SERIES);
