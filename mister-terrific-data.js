// ============================================================
// MISTER TERRIFIC (MICHAEL HOLT) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "mt-"; constantes: MISTERTERRIFIC_*, _CLMT.
// Cargado (numeración y portadas = Comic Vine, volúmenes 42809, 51248, 164642), orden de publicación:
//   Mister Terrific (2011-12, Eric Wallace / Gianluca Gugliotta) #1-8; Mister Terrific: Mind Games (2012, digital, "Volume 1") #1;
//   Mr. Terrific: Year One (2025-26, miniserie de 6 números) #1-6.
// Era: 2011 y Mind Games = nuevos-52; Year One = dawn-of-dc.
// Sin cargar: Mr. Terrific: Year One TPB (2026, CV 170665, recopilatorio), apariciones en Justice Society of America, JSA, Checkmate, Justice League International,
//   Sins of Youth y demás series (quedan en esos runs), Terry Sloane (Edad de Oro, Sensation Comics / All-Star Comics) y "Terrific" de Odhams (otro personaje).
// verificado:false: Mind Games (es un número digital de CV; no confirmé si fue publicación independiente).
// Alias: soloNombre en todas. Ningún Contiene de RECOPILA_DC cita estas series (no sincroniza tomos argentinos).
// ============================================================
const _CLMT = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _mtMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLMT + p.slice(i + 1); }); return o; };
const MISTERTERRIFIC_PORTADAS = {
    "mt-11": _mtMapa("1,6/67663/2086492-01.jpg;2,6/67663/2086545-02.jpg;3,6/66303/2075994-mterr_cv3.jpeg;4,6/67663/2163963-04.jpg;5,6/67663/3446787-05.jpg;6,6/67663/3446788-06.jpg;7,6/67663/3446789-07.jpg;8,6/67663/3446790-08.jpg"),
    "mt-mg": _mtMapa("1,6/67663/3485586-01.jpg"),
    "mt-y1": _mtMapa("1,11/110017/9736794-wwww.jpg;2,11/110017/9761201-wwww.jpg;3,11/110017/9797817-www.jpg;4,11161/111615891/9843046-cover.jpg;5,11/110017/9873446-wwww.jpg;6,11161/111615891/9913047-cover.jpg")
};
const MISTERTERRIFIC_SERIES = [
    { vol: "mt-11", nombre: "Mister Terrific (2011)", anios: "2011-2012", era: "nuevos-52", rangos: [[1, 8]], soloNombre: true, verificado: true },
    { vol: "mt-mg", nombre: "Mister Terrific: Mind Games (2012)", anios: "2012", era: "nuevos-52", rangos: [[1, 1]], soloNombre: true, unico: true, verificado: false },
    { vol: "mt-y1", nombre: "Mr. Terrific: Year One (2025)", anios: "2025-2026", era: "dawn-of-dc", rangos: [[1, 6]], soloNombre: true, verificado: true }
];
MISTERTERRIFIC_SERIES.forEach(s => { s.portadas = MISTERTERRIFIC_PORTADAS[s.vol]; });
const MISTERTERRIFIC_ENTRADAS = construirEntradasRun(MISTERTERRIFIC_SERIES, "mister-terrific-run-usa");
poblarBotonesVolumenRun("mister-terrific-run-usa", MISTERTERRIFIC_SERIES);
