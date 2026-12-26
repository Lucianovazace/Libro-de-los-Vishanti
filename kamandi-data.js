// ============================================================
// KAMANDI (The Last Boy on Earth) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "km-"; constantes: KAMANDI_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Kamandi no tenía nada cargado.
// Cargado (numeración y portadas = Comic Vine, volúmenes 2551, 33596, 98059, 98343), orden de publicación:
//   Kamandi, The Last Boy on Earth (1972-78) #1-59; Kamandi: At Earth's End (1993) #1-6; The Kamandi Challenge Special (2017) #1; The Kamandi Challenge (2017-18) #1-12.
// Era: 1972-78 = pre-crisis; 1993 = post-crisis; 2017-18 = renacimiento.
// Sin cargar: Kamandi Archives (CV 30565), Kamandi by Jack Kirby Omnibus (109107), The Kamandi Challenge HC/TPB (109959), Clásicos DC: Kamandi (Planeta, 117160) y demás tomos/reimpresiones;
//   apariciones invitadas (OMAC, The Brave and the Bold, DC Comics Presents, Justice League, etc.).
// Portadas: Comic Vine (hotlink scale_medium). The Kamandi Challenge #12: CV solo tiene un "blank.png"; queda con placeholder (sin portada confiable).
// Alias: no se usan; todas las series van soloNombre.
// ============================================================
const _CLKM = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _kmMapa = s => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLKM + p.slice(i + 1); }); return o; };
const KAMANDI_PORTADAS = {
    "km-v1": _kmMapa("1,0/4/11305-2551-12541-1-kamandi-the-last-bo.jpg;2,6/67663/4580802-02.jpg;3,6/67663/4580803-03.jpg;4,0/4/11655-2551-12977-1-kamandi-the-last-bo.jpg;5,0/4/11734-2551-13076-1-kamandi-the-last-bo.jpg;6,0/4/11861-2551-13246-1-kamandi-the-last-bo.jpg;7,6/67663/2790504-07.jpg;8,0/4/12021-2551-13449-1-kamandi-the-last-bo.jpg;9,6/67663/2790505-09.jpg;10,6/67663/2790506-10.jpg;11,6/67663/2790509-11.jpg;12,6/67663/2790508-12.jpg;13,6/67663/2790507-13.jpg;14,6/67663/2790510-14.jpg;15,6/67663/2790513-15.jpg;16,6/67663/2790512-16.jpg;17,6/67663/2790514-17.jpg;18,6/67663/2790515-18.jpg;19,6/67663/2790516-19.jpg;20,6/67663/2790517-20.jpg;21,6/67663/3004124-21.jpg;22,6/67663/3019839-22.jpg;23,6/67663/3045813-23.jpg;24,6/67663/3075546-24.jpg;25,6/67663/3090524-25.jpg;26,6/67663/3165321-26.jpg;27,6/67663/3195354-27.jpg;28,0/7834/316052-2551-123832-1-kamandi-the-last-bo.jpg;29,0/7834/316053-2551-123827-1-kamandi-the-last-bo.jpg;30,0/4/13589-2551-15235-1-kamandi-the-last-bo.jpg;31,0/4/13688-2551-15342-1-kamandi-the-last-bo.jpg;32,0/4/13780-2551-15441-1-kamandi-the-last-bo.jpg;33,0/4/13880-2551-15548-1-kamandi-the-last-bo.jpg;34,0/4/13969-2551-15642-1-kamandi-the-last-bo.jpg;35,0/4/14073-2551-15751-1-kamandi-the-last-bo.jpg;36,0/4/14150-2551-15834-1-kamandi-the-last-bo.jpg;37,0/4/14274-2551-15970-1-kamandi-the-last-bo.jpg;38,0/4/14348-2551-16050-1-kamandi-the-last-bo.jpg;39,0/4/14433-2551-16139-1-kamandi-the-last-bo.jpg;40,0/4/14512-2551-16222-1-kamandi-the-last-bo.jpg;41,0/4/14600-2551-16313-1-kamandi-the-last-bo.jpg;42,0/4/14673-2551-16388-1-kamandi-the-last-bo.jpg;43,0/4/14756-2551-16477-1-kamandi-the-last-bo.jpg;44,0/4/14842-2551-16566-1-kamandi-the-last-bo.jpg;45,0/4/14921-2551-16651-1-kamandi-the-last-bo.jpg;46,0/4/15006-2551-16743-1-kamandi-the-last-bo.jpg;47,0/4/15093-2551-16835-1-kamandi-the-last-bo.jpg;48,0/4/15179-2551-16927-1-kamandi-the-last-bo.jpg;49,0/4/15388-2551-17154-1-kamandi-the-last-bo.jpg;50,0/4/15538-2551-17319-1-kamandi-the-last-bo.jpg;51,0/4/15681-2551-17476-1-kamandi-the-last-bo.jpg;52,0/4/15839-2551-17651-1-kamandi-the-last-bo.jpg;53,0/4/16013-2551-17840-1-kamandi-the-last-bo.jpg;54,0/4/16168-2551-18012-1-kamandi-the-last-bo.jpg;55,0/4/16346-2551-18220-1-kamandi-the-last-bo.jpg;56,0/4/16495-2551-18382-1-kamandi-the-last-bo.jpg;57,0/4/16647-2551-18550-1-kamandi-the-last-bo.jpg;58,0/4/16791-2551-18708-1-kamandi-the-last-bo.jpg;59,0/4/16867-2551-18791-1-kamandi-the-last-bo.jpg"),
    "km-ee": _kmMapa("1,6/67310/1257005-kamandi_at_earths_end__1___page_1.jpg;2,6/67310/1257006-kamandi_at_earths_end__2___page_1.jpg;3,6/67310/1257007-kamandi_at_earths_end__3___page_1.jpg;4,6/67310/1257008-kamandi_at_earths_end__4___page_1.jpg;5,6/67310/1257010-kamandi_at_earths_end__5___page_1.jpg;6,6/67310/1257019-kamandi_at_earths_end__6___page_1.jpg"),
    "km-sp": _kmMapa("1,6/67663/5653324-01.jpg"),
    "km-ch": _kmMapa("1,6/67663/5665097-01.jpg;2,6/67663/5713745-02.jpg;3,6/67663/5774298-03.jpg;4,6/67663/5827066-04.jpg;5,6/67663/5864711-05.jpg;6,6/67663/5929721-06.jpg;7,6/67663/5973856-07.jpg;8,6/67663/6034351-08.jpg;9,6/67663/6076599-09.jpg;10,6/67663/6114064-10.jpg;11,6/67663/6155581-11.jpg")
};
// #12 sin portada en CV: placeholder explícito para que no herede la del #1.
KAMANDI_PORTADAS["km-ch"]["#12"] = "https://placehold.co/300x450?text=" + encodeURIComponent("The Kamandi Challenge #12").replace(/%20/g, "+");
const KAMANDI_SERIES = [
    { vol: "km-v1", nombre: "Kamandi, The Last Boy on Earth", anios: "1972-1978", era: "pre-crisis", rangos: [[1, 59]], soloNombre: true, verificado: true },
    { vol: "km-ee", nombre: "Kamandi: At Earth's End", anios: "1993", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "km-sp", nombre: "The Kamandi Challenge Special", anios: "2017", era: "renacimiento", rangos: [[1, 1]], soloNombre: true, verificado: true },
    // #12: CV no tiene portada real (solo blank.png) -> placeholder.
    { vol: "km-ch", nombre: "The Kamandi Challenge", anios: "2017-2018", era: "renacimiento", rangos: [[1, 12]], soloNombre: true, verificado: true }
];
KAMANDI_SERIES.forEach(s => { s.portadas = KAMANDI_PORTADAS[s.vol]; });
const KAMANDI_ENTRADAS = construirEntradasRun(KAMANDI_SERIES, "kamandi-run-usa");
poblarBotonesVolumenRun("kamandi-run-usa", KAMANDI_SERIES);
