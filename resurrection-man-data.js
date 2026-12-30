// ============================================================
// RESURRECTION MAN (MITCH SHELLEY) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "rm-"; constantes: RESMAN_*, _CLRM.
// Cargado (numeración y portadas = Comic Vine, volúmenes 5965, 42812, 51768, 163146), orden de publicación:
//   Resurrection Man (1997-99, Abnett/Lanning/Jose Luis Garcia-Lopez) #1-27 + #1,000,000 (DC One Million, nov. 1998); Resurrection Man (2011-12, Nuevos 52) #0-12;
//   Resurrection Man: Dead Again (2012) #1; Resurrection Man: Quantum Karma (2025, DC Black Label) #1-6.
// Sin cargar: tomos (A Matter of Death and Life, Vol. 1 TPB 2012-13), y apariciones en Suicide Squad, Justice League Dark, DC One Million y otras series.
// verificado:false: Dead Again (2012) (CV lo lista como un solo número; no confirmé que sea publicación aparte del Vol. 2).
// Alias: soloNombre en todas. "Resurrection Man Vol. 2" es alias de la serie de 2011 (Contiene de Suicide Squad Nuevos 52: "Resurrection Man Vol. 2 #9 (2012)").
//   No se usa el alias pelado "Resurrection Man" (el Contiene de DC Un Millón cita "Resurrection Man #1,000,000" y no se marca por ese camino). El #1,000,000 va al final de la serie de 1997 (sale en nov. 1998, entre el #17 y el #18).
// ============================================================
const _CLRM = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const RESMAN_PORTADAS = {
    "rm-97": {"#1": _CLRM + "6/67663/1993313-01.jpg", "#2": _CLRM + "6/67663/1993314-02.jpg", "#3": _CLRM + "6/67663/1993315-03.jpg", "#4": _CLRM + "6/67663/1993316-04.jpg", "#5": _CLRM + "6/67663/1993318-05.jpg", "#6": _CLRM + "6/67663/1993319-06.jpg", "#7": _CLRM + "6/67663/1993320-07.jpg", "#8": _CLRM + "6/67663/1993321-08.jpg", "#9": _CLRM + "6/67663/1993322-09.jpg", "#10": _CLRM + "6/67663/1993323-10.jpg", "#11": _CLRM + "6/67663/1993326-11.jpg", "#12": _CLRM + "6/67663/1993327-12.jpg", "#13": _CLRM + "6/67663/1993328-13.jpg", "#14": _CLRM + "6/67663/1993329-14.jpg", "#15": _CLRM + "6/67663/1993330-15.jpg", "#16": _CLRM + "6/67663/1993331-16.jpg", "#17": _CLRM + "6/67663/1993333-17.jpg", "#18": _CLRM + "6/67663/1993334-18.jpg", "#19": _CLRM + "6/67663/1993335-19.jpg", "#20": _CLRM + "6/67663/1993336-20.jpg", "#21": _CLRM + "6/67663/1993340-21.jpg", "#22": _CLRM + "6/67663/1993341-22.jpg", "#23": _CLRM + "6/67663/1993342-23.jpg", "#24": _CLRM + "6/67663/1993343-24.jpg", "#25": _CLRM + "6/67663/1993344-25.jpg", "#26": _CLRM + "6/67663/1993346-26.jpg", "#27": _CLRM + "6/67663/1993347-27.jpg", "#1,000,000": _CLRM + "3/31666/2062228-cover.jpg"},
    "rm-11": {"#0": _CLRM + "6/66303/2585721-rmn_cv0.jpeg", "#1": _CLRM + "0/9116/2011083-1.jpg", "#2": _CLRM + "6/67663/2088594-02.jpg", "#3": _CLRM + "6/66303/2075511-1_3a06f3ef17.jpeg", "#4": _CLRM + "6/67663/2164158-04.jpg", "#5": _CLRM + "6/67663/3461575-05.jpg", "#6": _CLRM + "6/67663/3461576-06.jpg", "#7": _CLRM + "6/67663/3461577-07.jpg", "#8": _CLRM + "6/67663/3461578-08.jpg", "#9": _CLRM + "6/67663/3461579-09.jpg", "#10": _CLRM + "6/67663/3461580-10.jpg", "#11": _CLRM + "6/66303/2458039-rmn_cv11.jpeg", "#12": _CLRM + "6/66303/2516855-resurrection_man_cover.jpeg"},
    "rm-dead": {"#1": _CLRM + "6/67663/3485591-01.jpg"},
    "rm-qk": {"#1": _CLRM + "11/110017/9678037-wwww.jpg", "#2": _CLRM + "11/110017/9713768-wwww.jpg", "#3": _CLRM + "11/110017/9750584-wwww.jpg", "#4": _CLRM + "11/110017/9775195-wwww.jpg", "#5": _CLRM + "11/110017/9813418-wwww.jpg", "#6": _CLRM + "11/110017/9849755-wwww.jpg"}
};
const RESMAN_SERIES = [
    { vol: "rm-97", nombre: "Resurrection Man (1997)", anios: "1997-1999", era: "post-crisis", rangos: [[1, 27]], extras: ["#1,000,000"], soloNombre: true, alias: ["Resurrection Man Vol. 1"], verificado: true },
    { vol: "rm-11", nombre: "Resurrection Man (2011)", anios: "2011-2012", era: "nuevos-52", rangos: [[0, 12]], soloNombre: true, alias: ["Resurrection Man Vol. 2"], verificado: true },
    { vol: "rm-dead", nombre: "Resurrection Man: Dead Again (2012)", anios: "2012", era: "nuevos-52", rangos: [[1, 1]], soloNombre: true, unico: true, verificado: false },
    { vol: "rm-qk", nombre: "Resurrection Man: Quantum Karma (2025)", anios: "2025", era: "dawn-of-dc", rangos: [[1, 6]], soloNombre: true, verificado: true }
];
RESMAN_SERIES.forEach(s => { s.portadas = RESMAN_PORTADAS[s.vol]; });
const RESMAN_ENTRADAS = construirEntradasRun(RESMAN_SERIES, "resurrection-man-run-usa");
poblarBotonesVolumenRun("resurrection-man-run-usa", RESMAN_SERIES);
