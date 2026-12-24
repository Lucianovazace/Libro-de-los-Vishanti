// ============================================================
// CAPITANA MARVEL / CAROL DANVERS (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver namor-data.js / defenders-data.js / invaders-data.js / hellstrom-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "cmv-"; constantes: CAPMARVEL_*.
// Ya cargado en otro archivo (no se duplica): Ms. Marvel de Carol (Vol. 1 1977 y Vol. 2 2006) en ms-marvel-data.js; Captain Marvel Vol. 7 #1-6 y Vol. 10 #47-49 (otras-series-marvel-data.js);
//   Life of Captain Marvel 2018 (eventos-marvel-data.js), Absolute Carnage: Captain Marvel (carnage-data.js), Genis-Vell: Captain Marvel (otras-series), Warbird en Avengers (avengers-data.js).
// Por eso "Captain Marvel Vol. 7" y "Captain Marvel Vol. 10" aquí son el complemento (mismo nombre de serie, números distintos).
// Numeración de volúmenes: Vol. 7 (2012), Vol. 8 (2014), Vol. 9 (2016) y Vol. 10 (2019-23) siguen el criterio del sitio (tomos argentinos); Comic Vine las llama Vol. 4/5/6/8.
//   "Captain Marvel Vol. 11" (2023-24) y "Captain Marvel (2017)" (#125-129, Marvel Legacy) son nombres propios de este run -> verificado:false en Vol. 11.
// Era: todo Actualidad (2012 en adelante, igual que el Vol. 7 ya cargado).
// Portadas: Comic Vine (hotlink scale_medium; las 137 verificadas con Image.onload, todas verticales, 0 repetidas). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: Captain Marvel de Mar-Vell (1968, 1989, 1995, 1999, 2002, 2008: otro personaje), Marvel Action: Captain Marvel (IDW), Captain Marvel: Monica Rambeau, The Life of Captain Marvel (2019), tomos (Earth's Mightiest Hero, Re-Entry, The Last Avenger, Accused, The New World, Strange Magic, The Trials, The Last of the Marvels, vs. Rogue, Game On, Dark Tempest TPB, Marvel Prelude TPB, Many Lives of Carol Danvers, Saga of Carol Danvers) y apariciones sueltas (Avengers, Uncanny X-Men, Marvel Team-Up, Binary, Spider-Woman).
// ============================================================
const _CMV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const CAPMARVEL_PORTADAS_REL = {
    "cmv-v7":{"#7":"3/31666/2710924-prv14258_cov.jpg","#8":"6/67663/2758784-08.jpg","#9":"6/67663/2811603-09.jpg","#10":"6/67663/2880020-10.jpg","#11":"6/67663/2938106-11.jpg","#12":"6/67663/2985812-12a.jpg","#13":"6/67663/3114636-13a.jpg","#14":"6/67663/3207851-14a.jpg","#15":"6/67663/3270731-15.jpg","#16":"6/67663/3316870-16.jpg","#17":"6/67663/3423924-17a.jpg"},
    "cmv-v8":{"#1":"6/67663/3690510-01a.jpg","#2":"6/67663/3748022-02.jpg","#3":"6/67663/3817511-03.jpg","#4":"6/67663/3882762-04.jpg","#5":"6/67663/3945873-05.jpg","#6":"6/67663/4024171-06.jpg","#7":"6/67663/4087866-07.jpg","#8":"6/67663/4143653-08.jpg","#9":"6/67663/4212098-09.jpg","#10":"6/67663/4277182-10.jpg","#11":"6/67663/4326465-11.jpg","#12":"6/67663/4383801-12.jpg","#13":"6/67663/4440312-13.jpg","#14":"6/67663/4493018-14.jpg","#15":"6/67663/4558219-15.jpg"},
    "cmv-cc":{"#1":"6/67663/4613181-01.jpg","#2":"6/67663/4686699-02.jpg","#3":"6/67663/4765985-03.jpg","#4":"6/67663/4815015-04.jpg"},
    "cmv-v9":{"#1":"6/67663/5008132-01.jpg","#2":"6/67663/5031502-02.jpg","#3":"6/67663/5100014-03.jpg","#4":"6/67663/5160342-04.jpg","#5":"6/67663/5226203-05.jpg","#6":"6/67663/5291595-06.jpg","#7":"6/67663/5342770-07.jpg","#8":"6/67663/5396611-08.jpg","#9":"6/67663/5456957-09.jpg","#10":"6/67663/5544899-10.jpg"},
    "cmv-mighty":{"#0":"6/67663/5601627-00.jpg","#1":"6/67663/5652828-01.jpg","#2":"6/67663/5712137-02.jpg","#3":"6/67663/5773211-03.jpg","#4":"6/67663/5820780-04.jpg","#5":"6/67663/5864497-05.jpg","#6":"6/67663/5929760-06.jpg","#7":"6/67663/5973918-07.jpg","#8":"6/67663/6029745-08.jpg","#9":"6/67663/6071404-09.jpg"},
    "cmv-v17":{"#125":"6/67663/6113370-125.jpg","#126":"6/67663/6155594-126.jpg","#127":"6/67663/6204737-127.jpg","#128":"6/67663/6255275-128.jpg","#129":"6/67663/6303597-129.jpg"},
    "cmv-ic":{"#1":"6/67663/6447351-01.jpg"},
    "cmv-pre":{"#1":"6/67663/6684826-01.jpg"},
    "cmv-bm":{"#1":"6/67663/6819190-01.jpg"},
    "cmv-v10":{"#1":"6/67663/6753279-01.jpg","#2":"6/67663/6799248-02.jpg","#3":"6/67663/6851761-03.jpg","#4":"6/67663/6884540-04.jpg","#5":"6/67663/6923187-05.jpg","#6":"6/67663/6959428-06.jpg","#7":"6/67663/6976316-07.jpg","#8":"6/67663/7009259-08.jpg","#9":"6/67663/7040966-09.jpg","#10":"6/67663/7068254-10.jpg","#11":"6/67663/7109922-11.jpg","#12":"6/67663/7153379-12.jpg","#13":"6/67663/7175983-13.jpg","#14":"6/67663/7219925-14.jpg","#15":"6/67663/7250741-15.jpg","#16":"6/67663/7284330-16.jpg","#17":"6/67663/7468220-17.jpg","#18":"6/67663/7491812-18.jpg","#19":"6/67663/7518082-19.jpg","#20":"6/67663/7530581-20.jpg","#21":"6/67663/7561887-21.jpg","#22":"6/67663/7619184-22.jpg","#23":"6/67663/7654538-23.jpg","#24":"6/67663/7708592-24.jpg","#25":"6/67663/7784893-25.jpg","#26":"6/67663/7830926-26.jpg","#27":"6/67663/7873111-27.jpg","#28":"6/67663/7929810-28.jpg","#29":"6/67663/8043406-29.jpg","#30":"6/67663/8072157-30.jpg","#31":"6/67663/8098749-31.jpg","#32":"6/67663/8130394-32.jpg","#33":"6/67663/8188606-33.jpg","#34":"12/124259/8269469-capnmarvel.jpg","#35":"11131/111316219/8318407-01.jpg","#36":"11144/111442876/8387085-rco001_1645635717.jpg","#37":"6/67663/8433813-6002526875-20670.jpg","#38":"6/67663/8587335-6149363418-20907.jpg","#39":"11144/111442876/8573962-vffd.jpg","#40":"11/110017/8622201-wwww.jpg","#41":"11/110017/8651768-wwww.jpg","#42":"11114/111142075/8683120-large-9849409.jpg","#43":"11/110017/8703856-wwww.jpg","#44":"11144/111442876/8745411-gfthsr.jpg","#45":"11144/111442876/8772607-tfcthhct.jpg","#46":"11144/111442876/8822466-large-1950069.jpg","#50":"11159/111592040/8978281-img_1250.jpeg"},
    "cmv-snap":{"#1":"6/67663/7830927-01.jpg"},
    "cmv-end":{"#1":"6/67663/7226415-01.jpg"},
    "cmv-ann":{"#1":"11144/111442876/8438927-zdfzf.jpg"},
    "cmv-dt":{"#1":"11159/111592040/9004360-img_1576.jpeg","#2":"11159/111592040/9050802-img_2041.webp.jpg","#3":"11/110017/9090998-wwww.jpg","#4":"11/110017/9119814-wwww.jpg","#5":"11/110017/9156797-wwww.jpg"},
    "cmv-v11":{"#1":"11/110017/9143471-wwww.jpg","#2":"11159/111592040/9173373-capmarv2023002_preview_page_1%281%29.jpg","#3":"11159/111592040/9212844-img_3425.jpg","#4":"11/110017/9226595-wwww.jpg","#5":"11159/111592040/9277517-img_4028.jpeg","#6":"11/110017/9304445-wwww.jpg","#7":"11/110017/9334358-wwww.jpg","#8":"11/110017/9354554-wwww.jpg","#9":"11/110017/9391044-wwww.jpg","#10":"11/110017/9430461-wwww.jpg"},
    "cmv-dp":{"#1":"11161/111615891/10029518-cover.jpg","#2":"11161/111615891/10060483-cover.jpg","#3":"11161/111615891/10093826-cover.jpg","#4":"11161/111615891/10133202-cover.jpg","#5":"11161/111615891/10161985-cover.jpg"}
};
const CAPMARVEL_PORTADAS = {};
Object.keys(CAPMARVEL_PORTADAS_REL).forEach(v => { CAPMARVEL_PORTADAS[v] = {}; Object.keys(CAPMARVEL_PORTADAS_REL[v]).forEach(k => { CAPMARVEL_PORTADAS[v][k] = _CMV + CAPMARVEL_PORTADAS_REL[v][k]; }); });
const CAPMARVEL_EA = "marvel-actualidad";
const CAPMARVEL_SERIES = [
    {"vol":"cmv-v7","nombre":"Captain Marvel Vol. 7","anios":"2012-2013","era":CAPMARVEL_EA,"rangos":[[7,17]],"verificado":true},
    {"vol":"cmv-v8","nombre":"Captain Marvel Vol. 8","anios":"2014-2015","era":CAPMARVEL_EA,"rangos":[[1,15]],"alias":["Captain Marvel"],"estricto":true,"verificado":true},
    {"vol":"cmv-cc","nombre":"Captain Marvel & the Carol Corps","anios":"2015","era":CAPMARVEL_EA,"rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"cmv-v9","nombre":"Captain Marvel Vol. 9","anios":"2016-2017","era":CAPMARVEL_EA,"rangos":[[1,10]],"alias":["Captain Marvel"],"estricto":true,"verificado":true},
    {"vol":"cmv-mighty","nombre":"The Mighty Captain Marvel","anios":"2016-2017","era":CAPMARVEL_EA,"rangos":[[0,9]],"estricto":true,"verificado":true},
    {"vol":"cmv-v17","nombre":"Captain Marvel (2017)","anios":"2017-2018","era":CAPMARVEL_EA,"rangos":[[125,129]],"alias":["Captain Marvel"],"estricto":true,"verificado":true},
    {"vol":"cmv-ic","nombre":"Infinity Countdown: Captain Marvel","anios":"2018","era":CAPMARVEL_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true},
    {"vol":"cmv-pre","nombre":"Marvel's Captain Marvel Prelude","anios":"2019","era":CAPMARVEL_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":false},
    {"vol":"cmv-bm","nombre":"Captain Marvel: Braver & Mightier","anios":"2019","era":CAPMARVEL_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true},
    {"vol":"cmv-v10","nombre":"Captain Marvel Vol. 10","anios":"2019-2023","era":CAPMARVEL_EA,"rangos":[[1,46],[50,50]],"alias":["Captain Marvel"],"verificado":true},
    {"vol":"cmv-snap","nombre":"Captain Marvel: Marvels Snapshots","anios":"2021","era":CAPMARVEL_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["Marvels Snapshots: Captain Marvel"],"estricto":true,"verificado":true},
    {"vol":"cmv-end","nombre":"Captain Marvel: The End","anios":"2020","era":CAPMARVEL_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":false},
    {"vol":"cmv-ann","nombre":"Captain Marvel Annual","anios":"2022","era":CAPMARVEL_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true},
    {"vol":"cmv-dt","nombre":"Captain Marvel: Dark Tempest","anios":"2023-2024","era":CAPMARVEL_EA,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"cmv-v11","nombre":"Captain Marvel Vol. 11","anios":"2023-2024","era":CAPMARVEL_EA,"rangos":[[1,10]],"alias":["Captain Marvel"],"estricto":true,"verificado":false},
    {"vol":"cmv-dp","nombre":"Captain Marvel: Dark Past","anios":"2026","era":CAPMARVEL_EA,"rangos":[[1,5]],"estricto":true,"verificado":true}
];
CAPMARVEL_SERIES.forEach(s => { s.portadas = CAPMARVEL_PORTADAS[s.vol]; });
const CAPMARVEL_ENTRADAS = construirEntradasRun(CAPMARVEL_SERIES, "captain-marvel-run-usa");
poblarBotonesVolumenRun("captain-marvel-run-usa", CAPMARVEL_SERIES);
