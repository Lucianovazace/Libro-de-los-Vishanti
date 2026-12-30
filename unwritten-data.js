// ============================================================
// THE UNWRITTEN (Mike Carey / Peter Gross, Vertigo/DC) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "unw-"; constantes: UNWRITTEN_*, _CLUW.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: The Unwritten tenía 0 menciones.
// Toda la lista de personajes sugerida (The Atom ... Hellblazer) ya tenía run propio (Black Canary vive en birds-of-prey-data.js; Elongated Man casi sin serie propia);
// se tomó The Unwritten (Vertigo), sugerido libre en el doc de Wildcats.
// Numeración, fechas y portadas = Comic Vine (volúmenes 2626 y 71100). The Unwritten #1-54 (jul. 2009 - dic. 2013) incluye los medios números
//   #31.5, #32.5, #33.5, #34.5 y #35.5 (2012), intercalados en orden de publicación; Apocalypse #1-12 (mar. 2014 - mar. 2015).
// Era: #1-26 = post-crisis; desde #27 (sept. 2011) y Apocalypse = nuevos-52.
// Sin cargar: tomos (Vol. 1-11 y Deluxe Editions, Leviathan, The Wound, Inside Man, Dead Man's Knock, On to Genesis, Orpheus in the Underworld, War Stories, The Unwritten Fables, Apocalypse),
//   novelas Tommy Taylor (Bogus Identity, War of Words, Ship That Sank Twice) y ediciones extranjeras (ECC, Panini).
// ============================================================
const _CLUW = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _uwMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLUW + p.slice(i + 1).replace(/^\//, ""); }); return o; };
const UNWRITTEN_PORTADAS = {
    "unw-v1": _uwMapa("1,0/9116/798085-1.jpg;2,0/9116/832300-2.jpg;3,0/9116/875165-174093_20090708195118_large.jpg;4,0/9116/913303-unwritten04.jpg;5,0/9116/949414-theunwritten5.jpg;6,0/9116/990895-theunwritten6.jpg;7,0/9116/1023277-theunwritten7.jpg;8,0/9116/1054711-theunwritten08.jpg;9,0/9116/1092612-9.jpg;10,0/9116/1123659-10.jpg;11,0/9116/1150913-11.jpg;12,0/9116/1193522-unwritten12.jpg;13,0/9116/1229220-13.jpg;14,0/9116/1258358-14.jpg;15,0/9116/1302781-15.jpg;16,0/9116/1332496-16.jpg;17,0/9116/1396950-unwritten17.jpg;18,0/9116/1452099-u18.jpg;19,0/9116/1501092-u19.jpg;20,0/9116/1562874-unwritten20.jpg;21,0/9116/1986816-21.jpg;22,6/67663/2203539-22.jpg;23,6/67663/2548833-23.jpg;24,6/67663/2548834-24.jpg;25,0/9116/1805988-25.jpg;26,6/67663/3548971-26.jpg;27,6/67663/3548972-27.jpg;28,6/67663/3548973-28.jpg;29,0/9116/2005047-29.jpg;30,6/67663/3548974-30.jpg;31,6/67663/3548975-31.jpg;31.5,6/67663/2167099-31.5.jpg;32,0/9116/2123043-32.jpg;32.5,6/67663/2167100-32.5.jpg;33,6/67663/3548976-33.jpg;33.5,6/67663/3548977-33.5.jpg;34,6/67663/3548978-34.jpg;34.5,6/67663/3548980-34.5.jpg;35,6/67663/3548981-35.jpg;35.5,0/9116/2262871-35.5.jpg;36,6/67663/3548982-36.jpg;37,7/71975/2358396-prev_img.jpeg;38,0/9116/2417398-38.jpg;39,1/14542/2473557-39.jpeg;40,1/14542/2544097-40.jpg;41,6/67663/2598317-41.jpg;42,6/67663/2663372-42.jpg;43,6/67663/2710909-43.jpg;44,7/71975/2759279-unwritten44.jpg;45,7/71975/2841921-_t2ec16dhjgye9noojjb7brcby0vctw__60_57.jpg;46,6/67663/2894899-46.jpg;47,6/67663/2952183-47.jpg;48,6/67663/3003106-48.jpg;49,7/71975/3058349-unw_cv49_b4b0f.jpg;50,7/71975/3131117-unw-cv50-ds-17edd.jpg;51,6/67663/3192657-51.jpg;52,6/67663/3270726-52.jpg;53,6/67663/3333062-53.jpg;54,6/67663/3396595-54.jpg"),
    "unw-apo": _uwMapa("1,7/71975/3589158-unwapo_cv1_ds.jpg;2,6/67663/3652293-02.jpg;3,6/67663/3705191-03.jpg;4,6/67663/3762604-04.jpg;5,6/67663/3833218-05.jpg;6,6/67663/3898429-06.jpg;7,6/67663/3978726-07.jpg;8,6/67663/4040837-08.jpg;9,6/67663/4108686-09.jpg;10,6/67663/4175478-10.jpg;11,6/67663/4261590-11.jpg;12,6/67663/4356802-12.jpg")
};
const UNWRITTEN_PC = "post-crisis";
const UNWRITTEN_SERIES = [
    { vol: "unw-v1", nombre: "The Unwritten", anios: "2009-2013", era: UNWRITTEN_PC, numeros: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", ["27", "nuevos-52"], ["28", "nuevos-52"], ["29", "nuevos-52"], ["30", "nuevos-52"], ["31", "nuevos-52"], ["31.5", "nuevos-52"], ["32", "nuevos-52"], ["32.5", "nuevos-52"], ["33", "nuevos-52"], ["33.5", "nuevos-52"], ["34", "nuevos-52"], ["34.5", "nuevos-52"], ["35", "nuevos-52"], ["35.5", "nuevos-52"], ["36", "nuevos-52"], ["37", "nuevos-52"], ["38", "nuevos-52"], ["39", "nuevos-52"], ["40", "nuevos-52"], ["41", "nuevos-52"], ["42", "nuevos-52"], ["43", "nuevos-52"], ["44", "nuevos-52"], ["45", "nuevos-52"], ["46", "nuevos-52"], ["47", "nuevos-52"], ["48", "nuevos-52"], ["49", "nuevos-52"], ["50", "nuevos-52"], ["51", "nuevos-52"], ["52", "nuevos-52"], ["53", "nuevos-52"], ["54", "nuevos-52"]], soloNombre: true, estricto: true, verificado: true },
    { vol: "unw-apo", nombre: "The Unwritten: Apocalypse", anios: "2014-2015", era: "nuevos-52", rangos: [[1, 12]], soloNombre: true, estricto: true, verificado: true }
];
UNWRITTEN_SERIES.forEach(s => { s.portadas = UNWRITTEN_PORTADAS[s.vol]; });
const UNWRITTEN_ENTRADAS = construirEntradasRun(UNWRITTEN_SERIES, "unwritten-run-usa");
poblarBotonesVolumenRun("unwritten-run-usa", UNWRITTEN_SERIES);
