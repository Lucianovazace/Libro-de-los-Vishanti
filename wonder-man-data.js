// ============================================================
// WONDER MAN (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver hercules-data.js / defenders-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "wm-"; constantes: WONDERMAN_*.
// Numeración de volúmenes = Comic Vine: Vol. 1 (one-shot 1986), Vol. 2 (1991-94), Vol. 3 (2007, "My Fair Super Hero"), Vol. 4 (2026).
// Ya cargado en otro lugar (no se duplica): Avengers #9 (debut, avengers-data.js) y las apariciones en Avengers West Coast / Avengers.
// Era: Moderna I (1986-99), Moderna II (2000-09), Actualidad (2026).
// Portadas: Comic Vine (hotlink scale_medium; las 47 verificadas con Image.onload, todas verticales). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: tomos (Marvel-Verse: Wonder Man, My Fair Super Hero TPB 2007, Saga of Simon Williams, Early Years Omnibus) y apariciones invitadas.
// ============================================================
const _WMCV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const WONDERMAN_PORTADAS_REL = {
    "wm-v1":{"#1":"11/117127/4723922-wonder%20man%20v1986%20%231%20-%20wonder%20man%20%281986_3%29%20-%20page%201.jpg"},
    "wm-v2":{"#1":"0/4/31147-4603-34664-1-wonder-man.jpg","#2":"0/4/31251-4603-34781-1-wonder-man.jpg","#3":"0/574/146893-4603-111356-1-wonder-man.jpg","#4":"1/12463/397858-4603-130815-1-wonder-man.jpg","#5":"2/26954/521652-32510_20061004181822_large.jpg","#6":"2/26954/521653-32511_20061004181841_large.jpg","#7":"2/26954/521217-30121_20060303065549_large.jpg","#8":"2/26954/521216-30120_20060303065249_large.jpg","#9":"0/4/32028-4603-35689-1-wonder-man.jpg","#10":"2/26954/521649-31018_20060303070108_large.jpg","#11":"2/26954/521648-32582_20061004181925_large.jpg","#12":"2/26954/521646-32583_20061004181944_large.jpg","#13":"2/26954/521645-32584_20070925014939_large.jpg","#14":"2/26954/521644-30121_20060303065549_large.jpg","#15":"1/11002/229148-4603-117642-1-wonder-man.JPG","#16":"2/26954/521650-32587_20061004182414_large.jpg","#17":"2/26954/521651-32588_20061004182549_large.jpg","#18":"1/15776/2771614-wm18a.jpg","#19":"2/26954/521666-32590_20061004182719_large.jpg","#20":"2/26954/521667-32591_20061004182802_large.jpg","#21":"1/12463/397808-4603-130812-1-wonder-man.jpg","#22":"1/12463/397810-4603-130813-1-wonder-man.jpg","#23":"1/12463/397812-4603-130814-1-wonder-man.jpg","#24":"0/3125/217292-4603-115929-1-wonder-man.jpg","#25":"2/26954/521668-32596_20061004183210_large.jpg","#26":"2/26954/521997-32597_20061004183230_large.jpg","#27":"2/26954/521999-32597_20061004183230_large.jpg","#28":"2/26954/522003-32597_20061004183230_large.jpg","#29":"2/26954/522005-32597_20061004183230_large.jpg"},
    "wm-ann":{"#1":"6/67663/2207584-01.jpg","#2":"5/52245/1001343-387px_wonder_man_annual_vol_1_2.jpg"},
    "wm-a2":{"#1":"0/4/44592-7261-51638-1-avengers-two-wonder.jpg","#2":"0/4/44593-7261-51639-1-avengers-two-wonder.jpg","#3":"0/4/44594-7261-51640-1-avengers-two-wonder.jpg"},
    "wm-v3":{"#1":"0/253/82133-18020-105474-1-wonder-man.jpg","#2":"2/26954/522213-32597_20061004183230_large.jpg","#3":"5/53928/1033623-3_.jpg","#4":"0/574/146892-18020-111355-1-wonder-man.jpg","#5":"0/574/136674-18020-110601-1-wonder-man.jpg"},
    "wm-v4":{"#1":"11161/111615891/10029582-cover.jpg","#2":"11161/111615891/10054341-cover.jpg","#3":"11161/111615891/10081189-cover.jpg","#4":"11/110017/10099374-wwww.jpg","#5":"11161/111615891/10133445-cover.jpg"}
};
const WONDERMAN_PORTADAS = {};
Object.keys(WONDERMAN_PORTADAS_REL).forEach(v => { WONDERMAN_PORTADAS[v] = {}; Object.keys(WONDERMAN_PORTADAS_REL[v]).forEach(k => { WONDERMAN_PORTADAS[v][k] = _WMCV + WONDERMAN_PORTADAS_REL[v][k]; }); });
const WONDERMAN_EM1 = "marvel-edad-moderna-1", WONDERMAN_EM2 = "marvel-edad-moderna-2", WONDERMAN_EA = "marvel-actualidad";
const WONDERMAN_SERIES = [
    {"vol":"wm-v1","nombre":"Wonder Man Vol. 1","anios":"1986","era":WONDERMAN_EM1,"rangos":[[1,1]],"estricto":true,"verificado":false},
    {"vol":"wm-v2","nombre":"Wonder Man Vol. 2","anios":"1991-1994","era":WONDERMAN_EM1,"rangos":[[1,29]],"estricto":true,"verificado":true},
    {"vol":"wm-ann","nombre":"Wonder Man Annual","anios":"1992-1993","era":WONDERMAN_EM1,"rangos":[[1,2]],"estricto":true,"verificado":true},
    {"vol":"wm-a2","nombre":"Avengers Two: Wonder Man and Beast","anios":"2000","era":WONDERMAN_EM2,"rangos":[[1,3]],"estricto":true,"verificado":true},
    {"vol":"wm-v3","nombre":"Wonder Man Vol. 3","anios":"2007","era":WONDERMAN_EM2,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"wm-v4","nombre":"Wonder Man Vol. 4","anios":"2026","era":WONDERMAN_EA,"rangos":[[1,5]],"estricto":true,"verificado":true}
];
WONDERMAN_SERIES.forEach(s => { s.portadas = WONDERMAN_PORTADAS[s.vol]; });
const WONDERMAN_ENTRADAS = construirEntradasRun(WONDERMAN_SERIES, "wonder-man-run-usa");
poblarBotonesVolumenRun("wonder-man-run-usa", WONDERMAN_SERIES);
