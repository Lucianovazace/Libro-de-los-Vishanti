// ============================================================
// ADAM WARLOCK (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver silver-sable-data.js / cloak-dagger-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "aw-"; constantes: WARLOCK_*.
// Solo el COMPLEMENTO de lo ya cargado: Warlock Vol. 1 #9-11 y Warlock and the Infinity Watch #1-6 (otras-series-marvel-data.js), Marvel Premiere #1-2 y Strange Tales #178-181 (otras-series), Thanos Quest / Infinity Gauntlet / War / Crusade / Infinity Wars (eventos-marvel), Silver Surfer Vol. 3, Marvel Team-Up y Avengers Annual (sus runs).
// Las series con el mismo nombre que las ya cargadas (Warlock Vol. 1, Warlock and the Infinity Watch) completan los números que faltaban.
// Numeración de volúmenes = Comic Vine (4050-2583, 4818, 5062, 9504, 9520, 25655, 109103, 108528, 149556, 161611).
// Portadas: Comic Vine (hotlink scale_medium; todas verificadas con Image.onload). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: reimpresiones (Warlock 1982 y 1992, Marvel Masterworks, Essential, Omnibus), Warlock 1999 (Technarch, otro personaje), tomos (Warlock: Rebirth TPB), Infinity Countdown Prime/Companion, Infinity Watch 2016 y one-shots 2025.
// ============================================================
const _CLVW = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const WARLOCK_PORTADAS_REL = {
    "aw-w1":{"#1":"11/117763/2618088-power_of_warlock01.jpg","#2":"11/117763/2846731-power_of_warlock02.jpg","#3":"11/117763/2848743-power_of_warlock03.jpg","#4":"11/117763/2848799-power_of_warlock04.jpg","#5":"11/117763/2848847-power_of_warlock05.jpg","#6":"11/117763/2848849-power_of_warlock06.jpg","#7":"11/117763/2848848-power_of_warlock07.jpg","#8":"8/84205/4026806-2848850-power_of_warlock08.jpg","#12":"11/117763/2856992-warlock_v1_12.jpg","#13":"0/4/14722-2583-16438-1-warlock.jpg","#14":"0/4/14891-2583-16616-1-warlock.jpg","#15":"0/4/15151-2583-16893-1-warlock.jpg"},
    "aw-wiw":{"#7":"0/4/32325-4818-36048-1-warlock-and-the-infi.jpg","#8":"0/4/32434-4818-36170-1-warlock-and-the-infi.jpg","#9":"0/4/32544-4818-36299-1-warlock-and-the-infi.jpg","#10":"0/4/32650-4818-36420-1-warlock-and-the-infi.jpg","#11":"0/4/32748-4818-36535-1-warlock-and-the-infi.jpg","#12":"0/4/32947-4818-36776-1-warlock-and-the-infi.jpg","#13":"0/4/33042-4818-36883-1-warlock-and-the-infi.jpg","#14":"0/4/33140-4818-36998-1-warlock-and-the-infi.jpg","#15":"0/4/33250-4818-37121-1-warlock-and-the-infi.jpg","#16":"0/4/33370-4818-37256-1-warlock-and-the-infi.jpg","#17":"0/4/33491-4818-37396-1-warlock-and-the-infi.jpg","#20":"0/4/33880-4818-37826-1-warlock-and-the-infi.jpg","#21":"0/4/34010-4818-37971-1-warlock-and-the-infi.jpg","#22":"0/4/34149-4818-38128-1-warlock-and-the-infi.jpg","#23":"0/4/34287-4818-38282-1-warlock-and-the-infi.jpg","#24":"0/4/34505-4818-38539-1-warlock-and-the-infi.jpg","#25":"0/4/34631-4818-38678-1-warlock-and-the-infi.jpg","#26":"0/4/34762-4818-38827-1-warlock-and-the-infi.jpg","#27":"0/4/34889-4818-38967-1-warlock-and-the-infi.jpg","#28":"0/4/35015-4818-39107-1-warlock-and-the-infi.jpg","#29":"0/4/35151-4818-39257-1-warlock-and-the-infi.jpg","#30":"0/4/35275-4818-39399-1-warlock-and-the-infi.jpg","#31":"0/4/35405-4818-39541-1-warlock-and-the-infi.jpg","#32":"0/4/35530-4818-39676-1-warlock-and-the-infi.jpg","#33":"0/4/35668-4818-39826-1-warlock-and-the-infi.jpg","#34":"0/4/35798-4818-39970-1-warlock-and-the-infi.jpg","#35":"0/4/35928-4818-40111-1-warlock-and-the-infi.jpg","#36":"0/4/36134-4818-40351-1-warlock-and-the-infi.jpg","#37":"0/4/36251-4818-40482-1-warlock-and-the-infi.jpg","#38":"0/4/36370-4818-40620-1-warlock-and-the-infi.jpg","#39":"0/4/36481-4818-40754-1-warlock-and-the-infi.jpg","#40":"0/4/36582-4818-40877-1-warlock-and-the-infi.jpg","#41":"0/4/36685-4818-41002-1-warlock-and-the-infi.jpg","#42":"0/4/36904-4818-41275-1-warlock-and-the-infi.jpg","#19":"2/20782/401193-4818-130938-1-warlock-and-the-infi.jpg","#18":"2/26954/522491-29462_20060217123738_large.jpg"},
    "aw-wc":{"#1":"11/117763/2621902-warlock_chronicles__1___page_1.jpg","#2":"6/67663/1919157-02.jpg","#3":"6/67663/1919159-03.jpg","#4":"6/67663/1919160-04.jpg","#5":"6/67663/1919162-05.jpg","#6":"6/67663/1919164-06.jpg","#7":"6/67663/1919166-07.jpg","#8":"6/67663/1919167-08.jpg"},
    "aw-abyss":{"#1":"0/4/56193-9504-78316-1-infinity-abyss.jpg","#2":"0/4/74847-9504-78317-1-infinity-abyss.jpg","#3":"6/67663/1918208-03.jpg","#4":"6/67663/1918209-04.jpg","#5":"6/67663/1918212-05.jpg","#6":"6/67663/1918214-06.jpg"},
    "aw-w98":{"#1":"11119/111198274/4443689-199811%20warlock%20v2%20%231%20-%20page%201.jpg","#2":"11119/111198274/4443725-199812%20warlock%20v2%20%232%20-%20page%201.jpg","#3":"11119/111198274/4443767-199901%20warlock%20v2%20%233%20-%20page%201.jpg","#4":"11119/111198274/4443785-199902%20warlock%20v2%20%234%20-%20page%201.jpg"},
    "aw-w04":{"#1":"0/5551/698704-6b16db20_aa28_409b_b7dc_0c3672c42721.jpg","#2":"0/5551/698705-0c71c13f_2fa8_456a_ae44_faca73adab95.jpg","#3":"11/110017/2769220-page00.jpg","#4":"0/5551/698707-a588da1f_cd78_49a8_8eba_87320bc3a9f7.jpg"},
    "aw-ic":{"#1":"6/67663/6312660-01.jpg","#2":"6/67663/6386769-02.jpg","#3":"6/67663/6408307-03.jpg","#4":"6/67663/6458237-04.jpg","#5":"6/67663/6518421-05.jpg"},
    "aw-icaw":{"#1":"6/67663/6266894-01.jpg"},
    "aw-wr":{"#1":"11/110802/8912529-warlock-rebirth01%28of05%29-000.jpg","#2":"11/110017/8953716-wwww.jpg","#3":"11159/111592040/8995551-img_1437.jpeg","#4":"11/110017/9014560-wwww.jpg","#5":"11/110017/9039987-wwww.jpg"},
    "aw-iw25":{"#1":"11/110017/9561157-wwww.jpg","#2":"11/110017/9634752-wwww.jpg","#3":"11/110017/9670395-wwww.jpg","#4":"11/110017/9701870-wwww.jpg","#5":"11/110017/9736806-wwww.jpg"}
};
const WARLOCK_PORTADAS = {};
Object.keys(WARLOCK_PORTADAS_REL).forEach(v => { WARLOCK_PORTADAS[v] = {}; Object.keys(WARLOCK_PORTADAS_REL[v]).forEach(k => { WARLOCK_PORTADAS[v][k] = _CLVW + WARLOCK_PORTADAS_REL[v][k]; }); });
const WARLOCK_EB = "marvel-edad-bronce", WARLOCK_EM1 = "marvel-edad-moderna-1", WARLOCK_EM2 = "marvel-edad-moderna-2", WARLOCK_EA = "marvel-actualidad";
const WARLOCK_SERIES = [
    {"vol":"aw-w1","nombre":"Warlock Vol. 1","anios":"1972-1976","era":WARLOCK_EB,"rangos":[[1,8],[12,15]],"alias":["Warlock"],"verificado":true},
    {"vol":"aw-wiw","nombre":"Warlock and the Infinity Watch","anios":"1992-1995","era":WARLOCK_EM1,"rangos":[[7,42]],"verificado":true},
    {"vol":"aw-wc","nombre":"Warlock Chronicles","anios":"1993-1994","era":WARLOCK_EM1,"rangos":[[1,8]],"verificado":true},
    {"vol":"aw-w98","nombre":"Warlock Vol. 2","anios":"1998-1999","era":WARLOCK_EM1,"rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"aw-abyss","nombre":"Infinity Abyss","anios":"2002","era":WARLOCK_EM2,"rangos":[[1,6]],"verificado":true},
    {"vol":"aw-w04","nombre":"Warlock Vol. 3","anios":"2004","era":WARLOCK_EM2,"rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"aw-ic","nombre":"Infinity Countdown","anios":"2018","era":WARLOCK_EA,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"aw-icaw","nombre":"Infinity Countdown: Adam Warlock","anios":"2018","era":WARLOCK_EA,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":true},
    {"vol":"aw-wr","nombre":"Warlock: Rebirth","anios":"2023","era":WARLOCK_EA,"rangos":[[1,5]],"estricto":true,"verificado":false},
    {"vol":"aw-iw25","nombre":"Infinity Watch","anios":"2025","era":WARLOCK_EA,"rangos":[[1,5]],"estricto":true,"verificado":false}
];
WARLOCK_SERIES.forEach(s => { s.portadas = WARLOCK_PORTADAS[s.vol]; });
const WARLOCK_ENTRADAS = construirEntradasRun(WARLOCK_SERIES, "adam-warlock-run-usa");
poblarBotonesVolumenRun("adam-warlock-run-usa", WARLOCK_SERIES);
