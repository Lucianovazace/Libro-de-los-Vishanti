// ============================================================
// KA-ZAR (MARVEL) - RUN EN USA (series propias de Kevin Plunder / Ka-Zar, Tierra Salvaje). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver havok-data.js / dazzler-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "kz-"; constantes: KAZAR_*.
// Numeración de volúmenes = Comic Vine: Ka-Zar 1970 (4050-2475, #1-3), Ka-Zar 1974 (4050-2692, #1-20), Ka-Zar the Savage 1981-84 (4050-3087, #1-34),
//   Marvel Graphic Novel: Ka-Zar - Guns of the Savage Land 1990 (4050-20442), Ka-Zar '97 (4050-30175), Ka-Zar of the Savage Land 1997 (4050-30176),
//   Ka-Zar 1997-98 (4050-6006, #-1 y #1-20), Ka-Zar 2011 (4050-40723, #1-5), Ka-Zar: Lord of the Savage Land 2021-22 (4050-138800, #1-5).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload). Ka-Zar 1997 #7: sin portada confiable -> placeholder explícito.
// Sin cargar: TPB/colecciones (Ka-Zar: The Burning Season 2011, Ka-Zar: Savage Dawn 2017, Lord of the Savage Land 2022, Ka-Zar the Savage Omnibus 2021, Marvel Masterworks: Ka-Zar),
//   Shanna the She-Devil (otro personaje) y apariciones en Astonishing Tales, X-Men, Spider-Man, Marvel Comics Presents, etc. (quedan en esos runs).
// ============================================================
const _CLKZ = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const KAZAR_PORTADAS_REL = {
    "kz-v1":{"#1":"0/4/9953-2475-10957-1-ka-zar.jpg","#2":"0/4/10140-2475-11160-1-ka-zar.jpg","#3":"0/4/10291-2475-11329-1-ka-zar.jpg"},
    "kz-v2":{"#1":"0/4/12471-2692-13992-1-ka-zar.jpg","#2":"0/4/12594-2692-14128-1-ka-zar.jpg","#3":"0/4/12716-2692-14269-1-ka-zar.jpg","#4":"0/4/12859-2692-14425-1-ka-zar.jpg","#5":"0/4/13012-2692-14587-1-ka-zar.jpg","#6":"0/4/13172-2692-14763-1-ka-zar.jpg","#7":"0/4/13353-2692-14973-1-ka-zar.jpg","#8":"1/16281/335853-2692-125776-1-ka-zar.jpg","#9":"0/4/13632-2692-15278-1-ka-zar.jpg","#10":"0/4/13824-2692-15486-1-ka-zar.jpg","#11":"0/4/14014-2692-15687-1-ka-zar.jpg","#12":"0/4/14109-2692-15787-1-ka-zar.jpg","#13":"0/4/14185-2692-15869-1-ka-zar.jpg","#14":"0/4/14382-2692-16084-1-ka-zar.jpg","#15":"0/4/14550-2692-16260-1-ka-zar.jpg","#16":"0/4/14705-2692-16421-1-ka-zar.jpg","#17":"0/4/14875-2692-16600-1-ka-zar.jpg","#18":"0/4/15044-2692-16781-1-ka-zar.jpg","#19":"0/4/15213-2692-16961-1-ka-zar.jpg","#20":"0/4/15423-2692-17189-1-ka-zar.jpg"},
    "kz-sav":{"#1":"0/4/18955-3087-21180-1-ka-zar-the-savage.jpg","#2":"0/4/19016-3087-21244-1-ka-zar-the-savage.jpg","#3":"0/4/19073-3087-21304-1-ka-zar-the-savage.jpg","#4":"0/4/19144-3087-21378-1-ka-zar-the-savage.jpg","#5":"0/4/19206-3087-21444-1-ka-zar-the-savage.jpg","#6":"0/4/19271-3087-21515-1-ka-zar-the-savage.jpg","#7":"0/4/19345-3087-21598-1-ka-zar-the-savage.jpg","#8":"0/4/19407-3087-21665-1-ka-zar-the-savage.jpg","#9":"0/4/19471-3087-21733-1-ka-zar-the-savage.jpg","#10":"0/4/19585-3087-21860-1-ka-zar-the-savage.jpg","#11":"0/4/19652-3087-21933-1-ka-zar-the-savage.jpg","#12":"0/4/19726-3087-22011-1-ka-zar-the-savage.jpg","#13":"0/4/20650-3087-23036-1-ka-zar-the-savage.jpg","#14":"0/4/20728-3087-23121-1-ka-zar-the-savage.jpg","#15":"0/4/20807-3087-23207-1-ka-zar-the-savage.jpg","#16":"0/4/20885-3087-23293-1-ka-zar-the-savage.jpg","#17":"0/4/20961-3087-23376-1-ka-zar-the-savage.jpg","#18":"8/84205/3151377-%24%28kgrhqv%2C%21qsfhmoslt8gbr01sodpbq~~60_57.jpg","#19":"8/84205/3151383-%24t2ec16rhjg8fgsn%28%28h04br01swv3gw~~60_57.jpg","#20":"8/84205/3151399-%24t2ec16v%2C%21%298e9s4l7%2C4ubrw03f3n2q~~60_57.jpg","#21":"0/4/21287-3087-23729-1-ka-zar-the-savage.jpg","#22":"0/4/21417-3087-23878-1-ka-zar-the-savage.jpg","#23":"0/4/21509-3087-23982-1-ka-zar-the-savage.jpg","#24":"0/4/21609-3087-24099-1-ka-zar-the-savage.jpg","#25":"0/4/21703-3087-24207-1-ka-zar-the-savage.jpg","#26":"0/4/21794-3087-24310-1-ka-zar-the-savage.jpg","#27":"8/84205/3151412-%24t2ec16j%2C%21yse9sy0h%28dgbr01s5y0wq~~60_57.jpg","#28":"0/4/22221-3087-24793-1-ka-zar-the-savage.jpg","#29":"0/4/22405-3087-24996-1-ka-zar-the-savage.jpg","#30":"0/4/22647-3087-25264-1-ka-zar-the-savage.jpg","#31":"0/4/22764-3087-25393-1-ka-zar-the-savage.jpg","#32":"0/4/22944-3087-25590-1-ka-zar-the-savage.jpg","#33":"0/4/23125-3087-25789-1-ka-zar-the-savage.jpg","#34":"0/4/23308-3087-25986-1-ka-zar-the-savage.jpg"},
    "kz-gun":{"#1":"11/117127/3014475-marvel%20graphic%20novel%20-%20ka-zar%20-%20the%20guns%20of%20the%20savage%20land%20-%20page%201a.jpg"},
    "kz-97a":{"#1":"0/77/1048820-ka_zar_annual_1997.jpg"},
    "kz-97s":{"#1":"0/77/1048824-258338.jpg"},
    "kz-v3":{"#-1":"6/62047/1321008-flashback___ka_zar__14886___page_1.jpg","#1":"0/4/38868-6006-43685-1-ka-zar.jpg","#2":"0/4/38943-6006-43773-1-ka-zar.jpg","#3":"0/4/39031-6006-43876-1-ka-zar.jpg","#4":"0/4/39112-6006-43974-1-ka-zar.jpg","#5":"0/4/39200-6006-44084-1-ka-zar.jpg","#6":"0/4/39286-6006-44189-1-ka-zar.jpg","#8":"0/4/39455-6006-44393-1-ka-zar.jpg","#9":"0/4/39595-6006-44563-1-ka-zar.jpg","#10":"0/4/39696-6006-44676-1-ka-zar.jpg","#11":"1/10069/476633-scan0008.jpg","#12":"0/1867/1166503-kz12.jpg","#13":"0/1867/1166504-kz13.jpg","#14":"0/1867/1166506-kz14.jpg","#15":"0/1808/1073149-ka_zar__015___00.jpg","#16":"0/1808/1073402-ka_zar__016___00.jpg","#17":"0/1867/1166507-kz17.jpg","#18":"0/1867/1166508-kz18.jpg","#19":"0/1867/1166509-kz19.jpg","#20":"0/1867/1166511-kz20.jpg"},
    "kz-11":{"#1":"6/60408/1862591-p00001.jpg","#2":"5/57023/1970048-prv9191_cov.jpg","#3":"5/57023/1970049-prv9481_cov.jpg","#4":"10/108980/2352961-ka_zar__4__2011_.jpg","#5":"7/74848/2164203-kazar05_001_copy.jpg"},
    "kz-21":{"#1":"6/67663/8145667-01.jpg","#2":"6/67663/8198480-02.jpg","#3":"12/124259/8251057-kazarlosl2021003_preview.jpeg","#4":"12/124259/8290168-kazarlosl2021004_preview-1-scaled.jpg","#5":"11136/111367398/8357734-ka-zarlordofthesavageland%282021%2905%28of05%29-000.jpg"}
};
const KAZAR_PORTADAS = {};
Object.keys(KAZAR_PORTADAS_REL).forEach(v => { KAZAR_PORTADAS[v] = {}; Object.keys(KAZAR_PORTADAS_REL[v]).forEach(k => { KAZAR_PORTADAS[v][k] = _CLKZ + KAZAR_PORTADAS_REL[v][k]; }); });
// Número sin portada confiable (no se pudo copiar la URL de Comic Vine): placeholder explícito (que no herede la del #1)
KAZAR_PORTADAS["kz-v3"]["#7"] = "https://placehold.co/300x450?text=Ka-Zar+(1997)+%237";
const KAZAR_PL = "marvel-edad-plata", KAZAR_EB = "marvel-edad-bronce", KAZAR_EM1 = "marvel-edad-moderna-1", KAZAR_EA = "marvel-actualidad";
const KAZAR_SERIES = [
    {"vol":"kz-v1","nombre":"Ka-Zar (1970)","anios":"1970-1971","era":KAZAR_PL,"rangos":[[1,2]],"extras":[["#3",KAZAR_EB]],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"kz-v2","nombre":"Ka-Zar (1974)","anios":"1974-1977","era":KAZAR_EB,"rangos":[[1,20]],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"kz-sav","nombre":"Ka-Zar the Savage","anios":"1981-1984","era":KAZAR_EB,"rangos":[[1,34]],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"kz-gun","nombre":"Marvel Graphic Novel: Ka-Zar - Guns of the Savage Land","anios":"1990","era":KAZAR_EM1,"rangos":[],"extras":["#1"],"unico":true,"soloNombre":true,"estricto":true,"verificado":false},
    {"vol":"kz-97a","nombre":"Ka-Zar '97","anios":"1997","era":KAZAR_EM1,"rangos":[],"extras":["#1"],"unico":true,"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"kz-97s","nombre":"Ka-Zar of the Savage Land","anios":"1997","era":KAZAR_EM1,"rangos":[],"extras":["#1"],"unico":true,"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"kz-v3","nombre":"Ka-Zar (1997)","anios":"1997-1998","era":KAZAR_EM1,"rangos":[[1,20]],"extras":["#-1"],"estricto":true,"soloNombre":true,"verificado":false},
    {"vol":"kz-11","nombre":"Ka-Zar (2011)","anios":"2011","era":KAZAR_EA,"rangos":[[1,5]],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"kz-21","nombre":"Ka-Zar: Lord of the Savage Land","anios":"2021-2022","era":KAZAR_EA,"rangos":[[1,5]],"estricto":true,"soloNombre":true,"verificado":true}
];
KAZAR_SERIES.forEach(s => { s.portadas = KAZAR_PORTADAS[s.vol]; });
const KAZAR_ENTRADAS = construirEntradasRun(KAZAR_SERIES, "ka-zar-run-usa");
poblarBotonesVolumenRun("ka-zar-run-usa", KAZAR_SERIES);
