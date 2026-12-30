// ============================================================
// ELONGATED MAN (Ralph Dibny, DC) - RUN EN USA. Una tarjeta por número, orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "elm-"; constantes: ELONGATED_*, _CLEM.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Elongated Man no tenía serie propia (solo se lo nombraba en un comentario de plastic-man-data.js y wildcats-data.js).
// Black Canary ya vive en birds-of-prey-data.js / green-arrow-data.js / zatanna-data.js; el resto de la lista (The Atom ... Hellblazer) ya tenía run propio, así que se tomó Elongated Man, primero libre.
// Numeración y portadas = Comic Vine (volumen 4737): Elongated Man #1-4 (ene.-abr. 1992, "Europe '92", Gerard Jones / Mike Parobeck). Era post-crisis.
// Sin cargar: Showcase Presents: The Elongated Man (2006, TPB), 52 #13 (ya en el run de 52/eventos), apariciones en Detective Comics, The Flash, Justice League, Identity Crisis y demás (quedan en esos runs), Metal League/Tin Elongated Man (amalgama), Elongated Kid.
// ============================================================
const _CLEM = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const ELONGATED_PORTADAS = {
    "elm-v1": {
        "#1": _CLEM + "0/4/31629-4737-35223-1-elongated-man-the.jpg",
        "#2": _CLEM + "0/4/31723-4737-35330-1-elongated-man-the.jpg",
        "#3": _CLEM + "0/4/31814-4737-35439-1-elongated-man-the.jpg",
        "#4": _CLEM + "0/4/31893-4737-35536-1-elongated-man-the.jpg"
    }
};
const ELONGATED_SERIES = [
    { vol: "elm-v1", nombre: "Elongated Man", anios: "1992", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, estricto: true, verificado: true }
];
ELONGATED_SERIES.forEach(s => { s.portadas = ELONGATED_PORTADAS[s.vol]; });
const ELONGATED_ENTRADAS = construirEntradasRun(ELONGATED_SERIES, "elongated-man-run-usa");
poblarBotonesVolumenRun("elongated-man-run-usa", ELONGATED_SERIES);
