// ============================================================
// SCALPED (Jason Aaron / R.M. Guera, Vertigo/DC) - RUN EN USA. Una tarjeta por número, orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "scp-"; constantes: SCALPED_*, _CLSC.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Scalped tenía 0 menciones.
// Toda la lista de personajes sugerida (The Atom ... Hellblazer) ya tenía run propio; se tomó Scalped (Vertigo), sugerido libre en los docs de The Unwritten e Y: The Last Man.
// Numeración y portadas = Comic Vine (volumen 18247): Scalped #1-60 (en. 2007 - oct. 2012). Era post-crisis.
// Sin cargar: tomos y ediciones (Indian Country, Casino Boogie, Dead Mothers, The Gnawing, High Lonesome, Hungry Wolves, Trail's End, Deluxe Editions, Book One-Five), ediciones extranjeras (Panini, ECC, Norma).
// ============================================================
const _CLSC = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _scMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLSC + p.slice(i + 1).replace(/^\//, ""); }); return o; };
const SCALPED_PORTADAS = {
    "scp-v1": _scMapa("1,0/443/97592-18247-106854-1-scalped.jpg;2,0/443/97842-18247-106870-1-scalped.jpg;3,0/443/99843-18247-107132-1-scalped.jpg;4,0/1812/152567-18247-111566-1-scalped.jpg;5,0/1812/152568-18247-111567-1-scalped.jpg;6,0/9116/696044-scalped6.jpg;7,0/9116/980956-7.jpg;8,0/1812/202379-18247-115115-1-scalped.jpg;9,0/1812/288310-18247-121927-1-scalped.jpg;10,0/9116/984542-10.jpg;11,0/1812/288307-18247-121925-1-scalped.jpg;12,0/9116/988065-12.jpg;13,0/9116/989404-13.jpg;14,0/1812/300073-18247-122498-1-scalped.JPG;15,0/1812/324119-18247-124746-1-scalped.JPG;16,0/1812/351163-18247-127111-1-scalped.JPG;17,0/9116/696042-scalped17.jpg;18,0/1812/426144-cover-large.jpg;19,0/9116/994527-19.jpg;20,0/574/534973-s_20.jpg;21,0/9116/994741-21.jpg;22,0/574/603601-s_22.jpg;23,0/574/622317-s_23.jpg;24,0/574/668739-s_24.jpg;25,0/9116/995898-25.jpg;26,0/9116/995912-26.jpg;27,0/9116/996039-27.jpg;28,0/9116/774431-28.jpg;29,0/9116/831853-29.jpg;30,0/9116/880407-30.jpg;31,0/9116/932712-31.jpg;32,0/9116/992283-32.jpg;33,0/9116/1054214-33.jpg;34,0/9116/1118005-scalped34.jpg;35,6/67663/2516352-35.jpg;36,0/9116/1164978-36.jpg;37,0/9116/1212621-37.jpg;38,0/9116/1243108-38.jpg;39,0/9116/1295118-39.jpg;40,0/9116/1366363-40.jpg;41,0/9116/1438603-scalped41.jpg;42,0/9116/1476593-0scalped42.jpg;43,0/9116/1526553-954333.jpg;44,6/67663/2516354-44.jpg;45,6/67663/2207420-45.jpg;46,6/67663/2516355-46.jpg;47,6/67663/2516357-47.jpg;48,6/67663/2516358-48.jpg;49,0/9116/1852500-49.jpg;50,6/67663/3501540-50.jpg;51,6/67663/3501541-51.jpg;52,6/67663/3501542-52.jpg;53,6/67663/3501543-53.jpg;54,6/67663/3501544-54.jpg;55,6/67663/3501545-55.jpg;56,7/71975/2223124-sc_56_001.jpg;57,7/71975/2266004-sc_57_001.jpg;58,7/71975/2349007-s_01.jpg;59,7/71975/2432146-s_01.jpg;60,7/71975/2545847-scalped_60.jpg")
};
const SCALPED_SERIES = [
    { vol: "scp-v1", nombre: "Scalped", anios: "2007-2012", era: "post-crisis", rangos: [[1, 60]], soloNombre: true, estricto: true, verificado: true }
];
SCALPED_SERIES.forEach(s => { s.portadas = SCALPED_PORTADAS[s.vol]; });
const SCALPED_ENTRADAS = construirEntradasRun(SCALPED_SERIES, "scalped-run-usa");
poblarBotonesVolumenRun("scalped-run-usa", SCALPED_SERIES);
