// ============================================================
// DEATHLOK (MARVEL) - RUN COMPLETO EN USA (complemento). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver psylocke-data.js / emma-frost-data.js / mystique-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "dl-"; constantes: DEATHLOK_*.
// Ya cargado en otro archivo (no se duplica): Deathlok (1990) #1-4, Astonishing Tales #25-28 y #30-36 y Marvel Spotlight Vol. 1 #33 (otras-series-marvel-data.js).
// Numeración de volúmenes = Comic Vine: Deathlok 1991 (4050-4589, #1-34), Deathlok 1999 (4050-19493, #1-11), Deathlok 2010 (4050-29298, #1-7), Deathlok 2014 (4050-77808, #1-10), Deathlok Annual 1992 (4050-19570, #1-2), Deathlok Special 1991 (4050-4590, #1-4).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y hoja de contactos a ojo).
// Sin cargar: Astonishing Tales #29 (portada y contenido de Guardians of the Galaxy, no de Deathlok), Deathlok: The Demolisher (2010, reimpresión), Marvel Masterworks: Deathlok, Deathlok: Rage Against the Machine / Control. Alt. Delete. / The Souls of Cyber-Folk (TPB), Biblioteca Marvel: Deathlok (Planeta), apariciones en Captain America, Cable & Deadpool, Fantastic Four, etc. (quedan en esos runs).
// ============================================================
const _CLDL = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const DEATHLOK_PORTADAS_REL = {
    "dl-91":{"#1":"0/4/55483-4589-77496-1-deathlok.jpg","#2":"0/4/55484-4589-77497-1-deathlok.jpg","#3":"0/4/55485-4589-77498-1-deathlok.jpg","#4":"0/4/55486-4589-77499-1-deathlok.jpg","#5":"0/229/223214-4589-116611-1-deathlok.jpg","#6":"0/229/225356-4589-116984-1-deathlok.jpg","#7":"0/229/225357-4589-116985-1-deathlok.jpg","#8":"0/229/223389-4589-116626-1-deathlok.jpg","#9":"0/229/104907-4589-107986-1-deathlok.jpg","#10":"0/229/223218-4589-116613-1-deathlok.jpg","#11":"0/229/104908-4589-107987-1-deathlok.jpg","#12":"0/229/223390-4589-116627-1-deathlok.jpg","#13":"0/229/225358-4589-116988-1-deathlok.jpg","#14":"0/229/225359-4589-116986-1-deathlok.jpg","#15":"0/4/55497-4589-77510-1-deathlok.jpg","#16":"0/4/55498-4589-77511-1-deathlok.jpg","#17":"0/4/55499-4589-77512-1-deathlok.jpg","#18":"0/229/225362-4589-116990-1-deathlok.jpg","#19":"0/4/55500-4589-77513-1-deathlok.jpg","#20":"0/4/55501-4589-77514-1-deathlok.jpg","#21":"0/4/74620-4589-77515-1-deathlok.jpg","#22":"0/4/74621-4589-77516-1-deathlok.jpg","#23":"0/4/74622-4589-77517-1-deathlok.jpg","#24":"0/4/74623-4589-77518-1-deathlok.jpg","#25":"0/4/74624-4589-77519-1-deathlok.jpg","#26":"0/229/225361-4589-116989-1-deathlok.jpg","#27":"0/229/225363-4589-116991-1-deathlok.jpg","#28":"0/229/225364-4589-116992-1-deathlok.jpg","#29":"0/229/225365-4589-116995-1-deathlok.jpg","#30":"0/229/225366-4589-116994-1-deathlok.jpg","#31":"0/229/225646-4589-117042-1-deathlok.jpg","#32":"0/229/225650-4589-117043-1-deathlok.jpg","#33":"0/229/225360-4589-116987-1-deathlok.jpg","#34":"0/229/223215-4589-116612-1-deathlok.jpg"},
    "dl-99":{"#1":"0/229/223228-19493-116614-1-deathlok.jpg","#2":"1/15776/2815304-deathlok2b.jpg","#3":"1/15776/2815312-deathlok3a.jpg","#4":"1/15776/2815315-deathlok4a.jpg","#5":"1/15776/2815322-deathlok5a.png","#6":"1/15776/2815346-deathlok6a.png","#7":"1/15776/2815367-deathlok7a.png","#8":"0/229/275086-19493-121209-1-deathlok.jpg","#9":"0/229/275094-19493-121216-1-deathlok.jpg","#10":"0/229/275103-19493-121223-1-deathlok.jpg","#11":"1/15776/2815389-deathlok11a.jpg"},
    "dl-10":{"#1":"5/52212/1014521-deathlok1.jpg","#2":"5/54649/1055884-deathlok_2.jpg","#3":"3/38919/1106415-deathlok_3.jpg","#4":"11/110017/2755944-deathlok_04_pg_01_copy.jpg","#5":"5/54649/1159501-deathlok_issue_5.jpg","#6":"5/54649/1200373-deathlok_6.jpg","#7":"3/38919/1236384-deathlok_7.jpg"},
    "dl-14":{"#1":"6/67663/4184415-01.jpg","#2":"6/67663/4240283-02.jpg","#3":"6/67663/4277183-03.jpg","#4":"6/67663/4326468-04.jpg","#5":"6/67663/4398336-05.jpg","#6":"6/67663/4466400-06.jpg","#7":"6/67663/4506526-07.jpg","#8":"6/67663/4572741-08.jpg","#9":"6/67663/4628687-09.jpg","#10":"6/67663/4713228-10.jpg"},
    "dl-an":{"#1":"0/229/225706-19570-117055-1-deathlok-annual.jpg","#2":"0/229/228115-19570-117528-1-deathlok-annual.JPG"},
    "dl-sp":{"#1":"0/229/225719-4590-117058-1-deathlok-special.jpg","#2":"0/229/225742-4590-117059-1-deathlok-special.jpg","#3":"0/4/74625-4590-77530-1-deathlok-special.jpg","#4":"0/4/74626-4590-77531-1-deathlok-special.jpg"}
};
const DEATHLOK_PORTADAS = {};
Object.keys(DEATHLOK_PORTADAS_REL).forEach(v => { DEATHLOK_PORTADAS[v] = {}; Object.keys(DEATHLOK_PORTADAS_REL[v]).forEach(k => { DEATHLOK_PORTADAS[v][k] = _CLDL + DEATHLOK_PORTADAS_REL[v][k]; }); });
const DEATHLOK_EB = "marvel-edad-bronce", DEATHLOK_EM1 = "marvel-edad-moderna-1", DEATHLOK_EM2 = "marvel-edad-moderna-2", DEATHLOK_EA = "marvel-actualidad";
const DEATHLOK_SERIES = [
    {"vol":"dl-91","nombre":"Deathlok (1991)","anios":"1991-1994","era":DEATHLOK_EM1,"rangos":[[1,34]],"estricto":true,"verificado":true},
    {"vol":"dl-sp","nombre":"Deathlok Special","anios":"1991","era":DEATHLOK_EM1,"rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"dl-an","nombre":"Deathlok Annual","anios":"1992-1993","era":DEATHLOK_EM1,"rangos":[[1,2]],"estricto":true,"verificado":true},
    {"vol":"dl-99","nombre":"Deathlok (1999)","anios":"1999-2000","era":DEATHLOK_EM1,"rangos":[[1,11]],"estricto":true,"verificado":true},
    {"vol":"dl-10","nombre":"Deathlok (2010)","anios":"2010-2011","era":DEATHLOK_EM2,"rangos":[[1,7]],"estricto":true,"verificado":true},
    {"vol":"dl-14","nombre":"Deathlok (2014)","anios":"2014-2015","era":DEATHLOK_EA,"rangos":[[1,10]],"estricto":true,"verificado":true}
];
DEATHLOK_SERIES.forEach(s => { s.portadas = DEATHLOK_PORTADAS[s.vol]; });
const DEATHLOK_ENTRADAS = construirEntradasRun(DEATHLOK_SERIES, "deathlok-run-usa");
poblarBotonesVolumenRun("deathlok-run-usa", DEATHLOK_SERIES);
