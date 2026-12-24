// ============================================================
// SILVER SABLE (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver cloak-dagger-data.js / defenders-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "sb-"; constantes: SABLE_*.
// Ya cargado en otro archivo (no se duplica): Amazing Spider-Man #265 (debut) y demás apariciones en el run de Spider-Man.
// Numeración de volúmenes = Comic Vine: Silver Sable and the Wild Pack (1992, #1-35), Sable & Fortune (2006, #1-4), Silver Sable and the Wild Pack (2018, solo #36, numeración Legacy).
// Era: Moderna I (1992-95), Moderna II (2006), Actualidad (2018).
// Portadas: Comic Vine (hotlink scale_medium; las 40 verificadas con Image.onload). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: tomos (Spider-Man vs. Silver Sable TPB 2006, Ultimate Spider-Man Vol. 15: Silver Sable TPB), apariciones invitadas.
// ============================================================
const _CLVS = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const SABLE_PORTADAS_REL = {
    "sb-v1":{"#1":"11/117763/2478943-silversable01.jpg","#2":"0/1812/103352-4810-107805-1-silver-sable-and-the.jpg","#3":"0/4/51518-4810-68444-1-silver-sable-and-the.jpg","#4":"0/1812/103353-4810-107806-1-silver-sable-and-the.jpg","#5":"0/4/51520-4810-68445-1-silver-sable-and-the.jpg","#6":"0/4/51522-4810-68446-1-silver-sable-and-the.jpg","#7":"0/1812/103354-4810-107807-1-silver-sable-and-the.jpg","#8":"0/4/51524-4810-68447-1-silver-sable-and-the.jpg","#9":"0/4/51526-4810-68448-1-silver-sable-and-the.jpg","#10":"0/4/51528-4810-68449-1-silver-sable-and-the.jpg","#11":"0/4/51530-4810-68450-1-silver-sable-and-the.jpg","#12":"0/4/51532-4810-68451-1-silver-sable-and-the.jpg","#13":"0/4/51534-4810-68452-1-silver-sable-and-the.jpg","#14":"0/4/51536-4810-68453-1-silver-sable-and-the.jpg","#15":"0/4/51538-4810-68454-1-silver-sable-and-the.jpg","#16":"0/4/51540-4810-68455-1-silver-sable-and-the.jpg","#17":"0/4/51542-4810-68456-1-silver-sable-and-the.jpg","#18":"0/4/51544-4810-68457-1-silver-sable-and-the.jpg","#19":"0/4/51546-4810-68458-1-silver-sable-and-the.jpg","#20":"0/1812/103371-4810-107808-1-silver-sable-and-the.jpg","#21":"0/4/51548-4810-68459-1-silver-sable-and-the.jpg","#22":"0/4/51550-4810-68460-1-silver-sable-and-the.jpg","#23":"0/4/51552-4810-68461-1-silver-sable-and-the.jpg","#24":"0/4/51554-4810-68462-1-silver-sable-and-the.jpg","#25":"0/4/51556-4810-68463-1-silver-sable-and-the.jpg","#26":"0/4/51558-4810-68464-1-silver-sable-and-the.jpg","#27":"0/4/51560-4810-68465-1-silver-sable-and-the.jpg","#28":"0/4/51562-4810-68466-1-silver-sable-and-the.jpg","#29":"0/4/51564-4810-68467-1-silver-sable-and-the.jpg","#30":"0/4/51566-4810-68468-1-silver-sable-and-the.jpg","#31":"0/4/51568-4810-68469-1-silver-sable-and-the.jpg","#32":"0/4/51571-4810-68470-1-silver-sable-and-the.jpg","#33":"0/4/51570-4810-68471-1-silver-sable-and-the.jpg","#34":"0/4/51573-4810-68472-1-silver-sable-and-the.jpg","#35":"0/4/51575-4810-68473-1-silver-sable-and-the.jpg"},
    "sb-sf":{"#1":"0/1867/106067-18449-108262-1-sable--fortune.jpg","#2":"1/13180/541522-27837_20060315062016_large.jpg","#3":"1/13180/541540-34744_20070205003316_large.jpg","#4":"1/15776/9863620-sable_fortune4.jpg"},
    "sb-v2":{"#36":"6/67663/6153018-36.jpg"}
};
const SABLE_PORTADAS = {};
Object.keys(SABLE_PORTADAS_REL).forEach(v => { SABLE_PORTADAS[v] = {}; Object.keys(SABLE_PORTADAS_REL[v]).forEach(k => { SABLE_PORTADAS[v][k] = _CLVS + SABLE_PORTADAS_REL[v][k]; }); });
const SABLE_EM1 = "marvel-edad-moderna-1", SABLE_EM2 = "marvel-edad-moderna-2", SABLE_EA = "marvel-actualidad";
const SABLE_SERIES = [
    {"vol":"sb-v1","nombre":"Silver Sable and the Wild Pack","anios":"1992-1995","era":SABLE_EM1,"rangos":[[1,35]],"alias":["Silver Sable","Silver Sable & the Wild Pack"],"verificado":true},
    {"vol":"sb-sf","nombre":"Sable & Fortune","anios":"2006","era":SABLE_EM2,"rangos":[[1,4]],"verificado":true},
    {"vol":"sb-v2","nombre":"Silver Sable and the Wild Pack Vol. 2","anios":"2018","era":SABLE_EA,"rangos":[[36,36]],"estricto":true,"verificado":true}
];
SABLE_SERIES.forEach(s => { s.portadas = SABLE_PORTADAS[s.vol]; });
const SABLE_ENTRADAS = construirEntradasRun(SABLE_SERIES, "silver-sable-run-usa");
poblarBotonesVolumenRun("silver-sable-run-usa", SABLE_SERIES);
