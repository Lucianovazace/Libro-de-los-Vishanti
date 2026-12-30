// ============================================================
// IMPULSE (Bart Allen) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "ip-"; constantes: IMPULSE_*, _CLIP.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Impulse tenía 0 menciones como serie (solo ficha de trivia y tomos Contiene).
// Toda la lista de personajes sugerida ya tenía run propio; se eligió Impulse, protagonista de una serie de 89 números sin cargar.
// Numeración y portadas = Comic Vine (volúmenes 5509, 33184, 28598, 27907, 36482, 33880), orden de publicación:
//   Impulse (1995-2002) #1-89 + #1,000,000; Impulse Annual #1-2 (1996-97); Impulse Plus #1 (1997); Impulse/Atom Double-Shot #1 (1998);
//   Impulse: Bart Saves the Universe #1 (1999); Sins of Youth: Kid Flash/Impulse #1 (2000).
// Era: todo post-crisis (1995-2002).
// Sin cargar: tomos (Impulse: Reckless Youth, Flash/Impulse: Runs in the Family 2021, DC Comics Presents: Impulse 2011 = reimpresión), ediciones extranjeras (Magic Press),
//   Young Justice (en wonder-girl-data.js), apariciones en The Flash y Teen Titans (en sus runs).
// verificado:false: ninguna (numeración y años confirmados en Comic Vine; Whakoom no probado).
// ============================================================
const _CLIP = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _ipMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLIP + p.slice(i + 1); }); return o; };
const IMPULSE_PORTADAS = {
    "ip-95": _ipMapa("1,0/4/36423-5509-40684-1-impulse.jpg;2,5/55074/1161631-impulse2.jpg;3,0/4/36627-5509-40937-1-impulse.jpg;4,5/55074/1161630-impulse4.jpg;5,5/55074/1161628-impulse5.jpg;6,0/4/36961-5509-41351-1-impulse.jpg;7,5/55074/1161627-impulse7.jpg;8,5/55074/1161626-impulse8.jpg;9,5/55074/1161624-impulse9.jpg;10,5/55074/1161623-impulse10.jpg;11,5/55074/1161622-impulse11.jpg;12,5/55074/1161621-impulse12.jpg;13,5/55074/1161620-impulse13.jpg;14,5/55074/1161618-impulse14.jpg;15,5/55074/1161614-impulse15.jpg;16,5/55074/1161612-impulse16.jpg;17,5/55074/1161611-impulse17.jpg;18,0/4/38173-5509-42863-1-impulse.jpg;19,5/55074/1161609-impulse19.jpg;20,5/55074/1161607-impulse20.jpg;21,5/55074/1161606-impulse21.jpg;22,5/55074/1161605-impulse22.jpg;23,5/55074/1161604-impulse23.jpg;24,0/4/38755-5509-43558-1-impulse.jpg;25,0/4/38844-5509-43661-1-impulse.jpg;26,5/55074/1161600-impulse26.jpg;27,0/4/39007-5509-43852-1-impulse.jpg;28,5/55074/1161597-impulse28.jpg;29,5/55074/1161595-impulse29.jpg;30,0/4/39265-5509-44167-1-impulse.jpg;31,5/55074/1161592-impulse31.jpg;32,5/55074/1161591-impulse32.jpg;33,5/55074/1161589-impulse33.jpg;34,5/55074/1161587-impulse34.jpg;35,5/55074/1161563-impulse35.jpg;36,5/55074/1161562-impulse36.jpg;37,5/55074/1161561-impulse37.jpg;38,5/55074/1161560-impulse38.jpg;39,5/55074/1161559-impulse39.jpg;40,5/55074/1161558-impulse40.jpg;41,1/11275/287405-5509-121888-1-impulse.jpg;42,0/4/44804-5509-51857-1-impulse.jpg;43,1/11275/287406-5509-121889-1-impulse.jpg;44,0/4/44805-5509-51858-1-impulse.jpg;45,0/4/44806-5509-51859-1-impulse.jpg;46,0/4/44807-5509-51860-1-impulse.jpg;47,0/4/44808-5509-51861-1-impulse.jpg;48,0/4/44809-5509-51862-1-impulse.jpg;49,1/11275/287411-5509-121892-1-impulse.jpg;50,0/4/44810-5509-51863-1-impulse.jpg;51,0/4/44811-5509-51864-1-impulse.jpg;52,0/4/44812-5509-51865-1-impulse.jpg;53,0/4/44813-5509-51866-1-impulse.jpg;54,0/4/44814-5509-51867-1-impulse.jpg;55,0/4/44815-5509-51868-1-impulse.jpg;56,0/4/44816-5509-51869-1-impulse.jpg;57,0/4/44817-5509-51870-1-impulse.jpg;58,0/4/44818-5509-51871-1-impulse.jpg;59,0/4/44819-5509-51872-1-impulse.jpg;60,0/4/44820-5509-51873-1-impulse.jpg;61,0/4/44821-5509-51874-1-impulse.jpg;62,0/4/44822-5509-51875-1-impulse.jpg;63,0/4/44823-5509-51876-1-impulse.jpg;64,0/4/44824-5509-51877-1-impulse.jpg;65,0/4/44825-5509-51878-1-impulse.jpg;66,0/4/44826-5509-51879-1-impulse.jpg;67,0/4/44827-5509-51880-1-impulse.jpg;68,5/55074/1161585-impulse68.jpg;69,5/55074/1161584-impulse69.jpg;70,2/29837/4848168-impulse_no70_mar_2001_dc_%5Bm%5D%5Bw%5D.jpg;71,5/55074/1161579-impulse71.jpg;72,5/55074/1161577-impulse72.jpg;73,5/55074/1161576-impulse73.jpg;74,5/55074/1161575-impulse74.jpg;75,5/55074/1161574-impulse75.jpg;76,5/55074/1161573-impulse76.jpg;77,5/55074/1161572-impulse77.jpg;78,5/55074/1161571-impulse78.jpg;79,0/4/44839-5509-51892-1-impulse.jpg;80,5/55074/1161565-impulse80.jpg;81,0/4/44841-5509-51894-1-impulse.jpg;82,0/4/44842-5509-51895-1-impulse.jpg;83,0/4/44843-5509-51896-1-impulse.jpg;84,0/4/44844-5509-51897-1-impulse.jpg;85,0/4/71652-5509-104650-1-impulse.jpg;86,1/11275/345071-5509-126414-1-impulse.jpg;87,1/11275/345073-5509-126419-1-impulse.jpg;88,1/11275/345079-5509-126420-1-impulse.jpg;89,1/11275/345081-5509-126421-1-impulse.jpg"),
    "ip-ann": _ipMapa("1,6/67310/1256079-impulse_annual__1___page_1.jpg;2,6/67310/1232838-impulse_annual_1997_00_fc.jpg"),
    "ip-plus": _ipMapa("1,5/50638/993002-38135_20081107055406_large.jpg"),
    "ip-ds": _ipMapa("1,6/60408/1489210-p00001.jpg"),
    "ip-bart": _ipMapa("1,6/67663/6678605-1701714191-copyO.jpg"),
    "ip-soy": _ipMapa("1,6/60408/1271359-p00001.jpg")
};
IMPULSE_PORTADAS["ip-95"]["#1,000,000"] = _CLIP + "1/11275/345087-5509-126422-1-impulse.jpg";
const IMPULSE_PC = "post-crisis";
const IMPULSE_SERIES = [
    { vol: "ip-95", nombre: "Impulse (1995)", anios: "1995-2002", era: IMPULSE_PC, rangos: [[1, 89]], extras: ["#1,000,000"], soloNombre: true, estricto: true, verificado: true },
    { vol: "ip-ann", nombre: "Impulse Annual", anios: "1996-1997", era: IMPULSE_PC, rangos: [[1, 2]], soloNombre: true, estricto: true, verificado: true },
    { vol: "ip-plus", nombre: "Impulse Plus", anios: "1997", era: IMPULSE_PC, rangos: [[1, 1]], soloNombre: true, estricto: true, verificado: true },
    { vol: "ip-ds", nombre: "Impulse/Atom Double-Shot", anios: "1998", era: IMPULSE_PC, rangos: [[1, 1]], soloNombre: true, estricto: true, verificado: true },
    { vol: "ip-bart", nombre: "Impulse: Bart Saves the Universe", anios: "1999", era: IMPULSE_PC, rangos: [[1, 1]], soloNombre: true, estricto: true, verificado: true },
    { vol: "ip-soy", nombre: "Sins of Youth: Kid Flash/Impulse", anios: "2000", era: IMPULSE_PC, rangos: [[1, 1]], soloNombre: true, estricto: true, verificado: true }
];
IMPULSE_SERIES.forEach(s => { s.portadas = IMPULSE_PORTADAS[s.vol]; });
const IMPULSE_ENTRADAS = construirEntradasRun(IMPULSE_SERIES, "impulse-run-usa");
poblarBotonesVolumenRun("impulse-run-usa", IMPULSE_SERIES);
