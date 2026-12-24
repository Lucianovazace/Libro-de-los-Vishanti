// ============================================================
// HÉRCULES (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver hellstrom-data.js / namor-data.js / defenders-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "hc-"; constantes: HERCULES_*.
// Ya cargado en otro archivo (no se duplica): Herc (2011) #1-6 (otras-series-marvel-data.js; aquí solo el complemento #6.1 y #7-10), Journey into Mystery Annual #1 (otras-series), Incredible Hulk: Hercules Unleashed (hulk-data.js), Wolverine/Hercules (wolverine-data.js), Avengers Academy (avengers-data.js).
// Numeración de volúmenes = Marvel/Comic Vine: Hercules Vol. 1 (1982), Vol. 2 (1984), Vol. 3 (2005, "The New Labors of Hercules"), Vol. 4 (2016).
// The Incredible Hercules sigue la numeración de The Incredible Hulk Vol. 2 (#113 en adelante; el #112 es de Hulk y vive en hulk-data.js).
// Era: Bronce (1982-84), Moderna I (1997), Moderna II (2005-ene. 2010), Actualidad (desde feb. 2010).
// Portadas: Comic Vine (hotlink scale_medium; las 67 verificadas con Image.onload, todas verticales). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: tomos (Incredible Hercules: Love and War, Prince of Power, Assault on New Olympus, The New Prince of Power, Twilight of a God TPB, New Labors TPB, Hercules: Still Going Strong TPB, Hulk: WWH - Incredible Herc, Fear Itself: Herc), Herc #1-6 (ya cargado) y apariciones invitadas (Avengers, Defenders, Champions, Contest of Champions, Chaos War, Marvel Super-Heroes, etc.).
// ============================================================
const _HCV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const HERCULES_PORTADAS_REL = {
    "hc-hv1":{"#1":"0/4/20115-3139-22444-1-hercules.jpg","#2":"0/4/20184-3139-22520-1-hercules.jpg","#3":"0/4/20251-3139-22592-1-hercules.jpg","#4":"0/4/20324-3139-22672-1-hercules.jpg"},
    "hc-hv2":{"#1":"0/4/21606-3344-24096-1-hercules.jpg","#2":"0/4/21700-3344-24204-1-hercules.jpg","#3":"0/4/21791-3344-24307-1-hercules.jpg","#4":"0/4/21880-3344-24408-1-hercules.jpg"},
    "hc-hoc":{"#1":"3/30638/727306-hercules1.jpg","#2":"3/30638/727310-hercules2.jpg","#3":"3/30638/727313-hercules3.jpg"},
    "hc-hv3":{"#1":"0/3848/189737-19104-114175-1-hercules.jpg","#2":"0/574/189794-19104-114176-1-hercules.jpg","#3":"0/574/189795-19104-114177-1-hercules.jpg","#4":"0/574/189796-19104-114178-1-hercules.jpg","#5":"0/77/219645-19104-116250-1-hercules.jpg"},
    "hc-inc":{"#113":"6/67663/2032930-113.jpg","#114":"6/67663/2032931-114.jpg","#115":"6/67663/2032853-115.jpg","#116":"6/67663/2032854-116.jpg","#117":"6/67663/2032886-117a.jpg","#118":"6/67663/2032887-118a.jpg","#119":"6/67663/2032888-119.jpg","#120":"0/9241/507797-000.jpg","#121":"0/9241/546812-0002.jpg","#122":"6/67663/2032856-122.jpg","#123":"6/67663/2032857-123.jpg","#124":"1/17892/700654-bigtalk_incrediblehercules_124_2009_marvel.jpg","#125":"1/14859/690417-prv1921_cov.jpg","#126":"6/67663/2032858-126.jpg","#127":"0/9116/746701-127.jpg","#128":"0/3853/775405-herc128.jpg","#129":"0/9116/817733-129.jpg","#130":"6/67663/3446356-130.jpg","#131":"3/31666/891796-herc.jpg","#132":"3/31666/917854-herc.jpg","#133":"3/31666/931984-prv3248_cov.jpg","#134":"0/9116/950032-134.jpg","#135":"6/67663/2032859-135.jpg","#136":"0/9116/991460-136.jpeg","#137":"0/9116/1007020-137.jpg","#138":"0/5344/1038444-incre.jpg","#139":"0/5344/1070369-inc.jpg","#140":"0/5344/1098127-herc.jpg","#141":"5/54649/1134197-incredible_hercules_141.jpg"},
    "hc-anop":{"#1":"5/52212/1014495-assualtonnew.jpg"},
    "hc-foa":{"#1":"5/54649/1157934-p00001___hercules_fall_of_an_avenger__1.jpg","#2":"5/54649/1200443-fall_of_an_avenger_2.jpg"},
    "hc-hapop":{"#1":"0/5344/1225742-heroic.jpg","#2":"6/65600/1259300-heroic_age_prince_of_power_02.jpg","#3":"0/5344/1309699-heroic_age___prince_of_power__3_001.jpg","#4":"6/65073/1358430-heroic_age___prince_of_power__4__of_4___2010____page_1.jpg"},
    "hc-tog":{"#1":"3/38919/1253675-hercules_twilight_of_a_god_1.jpg","#2":"0/9116/1291273-2.jpg","#3":"3/32599/1324839-prv5922_cov.jpg","#4":"3/38919/1375934-hercules_twilight_of_a_god_4.jpg"},
    "hc-herc":{"#6.1":"5/50638/1994232-cover.jpg","#7":"6/69640/2006178-herc_07.jpg","#8":"6/69640/2022163-herc_08.jpg","#9":"6/69462/2053540-herc9.jpg","#10":"6/67663/2161595-10a.jpg"},
    "hc-hv4":{"#1":"6/67663/4887895-01.jpg","#2":"6/67663/4945223-02.jpg","#3":"6/67663/5008869-03.jpg","#4":"6/67663/5064591-04.jpg","#5":"6/67663/5121918-05.jpg","#6":"6/67663/5148009-06.jpg"}
};
const HERCULES_PORTADAS = {};
Object.keys(HERCULES_PORTADAS_REL).forEach(v => { HERCULES_PORTADAS[v] = {}; Object.keys(HERCULES_PORTADAS_REL[v]).forEach(k => { HERCULES_PORTADAS[v][k] = _HCV + HERCULES_PORTADAS_REL[v][k]; }); });
const HERCULES_EB = "marvel-edad-bronce", HERCULES_EM1 = "marvel-edad-moderna-1", HERCULES_EM2 = "marvel-edad-moderna-2", HERCULES_EA = "marvel-actualidad";
const HERCULES_SERIES = [
    {"vol":"hc-hv1","nombre":"Hercules Vol. 1","anios":"1982","era":HERCULES_EB,"rangos":[[1,4]],"alias":["Hercules: Prince of Power"],"estricto":true,"verificado":true},
    {"vol":"hc-hv2","nombre":"Hercules Vol. 2","anios":"1984","era":HERCULES_EB,"rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"hc-hoc","nombre":"Hercules: Heart of Chaos","anios":"1997","era":HERCULES_EM1,"rangos":[[1,3]],"estricto":true,"verificado":true},
    {"vol":"hc-hv3","nombre":"Hercules Vol. 3","anios":"2005","era":HERCULES_EM2,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"hc-inc","nombre":"The Incredible Hercules","anios":"2008-2010","era":HERCULES_EM2,"rangos":[[113,138],[139,141,HERCULES_EA]],"alias":["Incredible Hercules"],"verificado":true},
    {"vol":"hc-anop","nombre":"Assault on New Olympus Prologue","anios":"2010","era":HERCULES_EM2,"rangos":[],"extras":["#1"],"unico":true,"verificado":true},
    {"vol":"hc-foa","nombre":"Hercules: Fall of an Avenger","anios":"2010","era":HERCULES_EA,"rangos":[[1,2]],"estricto":true,"verificado":true},
    {"vol":"hc-hapop","nombre":"Heroic Age: Prince of Power","anios":"2010","era":HERCULES_EA,"rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"hc-tog","nombre":"Hercules: Twilight of a God","anios":"2010","era":HERCULES_EA,"rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"hc-herc","nombre":"Herc","anios":"2011-2012","era":HERCULES_EA,"numeros":[7,8,9,10],"extras":["#6.1"],"verificado":true},
    {"vol":"hc-hv4","nombre":"Hercules Vol. 4","anios":"2016","era":HERCULES_EA,"rangos":[[1,6]],"estricto":true,"verificado":true}
];
HERCULES_SERIES.forEach(s => { s.portadas = HERCULES_PORTADAS[s.vol]; });
const HERCULES_ENTRADAS = construirEntradasRun(HERCULES_SERIES, "hercules-run-usa");
poblarBotonesVolumenRun("hercules-run-usa", HERCULES_SERIES);
