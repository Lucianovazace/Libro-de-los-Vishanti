// ============================================================
// INHUMANS / BLACK BOLT (MARVEL) - RUN COMPLETO EN USA (complemento). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver deathlok-data.js / mystique-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "iv-"; constantes: INHUMANS_*.
// Ya cargado en otro archivo (no se duplica): Black Bolt (2017) #1-12 (otras-series-marvel-data.js), Inhumans vs. X-Men, Secret Invasion: Inhumans, Inhumans: Attilan Rising (eventos-marvel-data.js), Realm of Kings: Inhumans (guardianes-data.js), Alpha Flight/Inhumans '98 (alpha-flight-data.js).
// Numeración de volúmenes = Comic Vine: The Inhumans (1975) (4050-2764, [[1, 12]]), Inhumans (1998) (4050-6213, [[1, 12]]), Inhumans (2000) (4050-6781, [[1, 4]]), Inhumans (2003) (4050-18639, [[1, 12]]), Silent War (4050-18107, [[1, 6]]), Inhumanity (4050-69688, [[1, 2]]), Inhumanity: The Awakening (4050-69866, [[1, 2]]), Inhuman (2014) (4050-72791, [[1, 14]]), Inhuman Annual (4050-81832, [[1, 1]]), Inhuman Special (4050-81483, [[1, 1]]), Uncanny Inhumans (4050-81092, [[0, 20]]), All-New Inhumans (4050-86333, [[1, 11]]), Inhumans Prime (4050-100372, [[1, 1]]), Royals (4050-100590, [[1, 12]]), Inhumans: Once and Future Kings (4050-103389, [[1, 5]]), Death of the Inhumans (4050-112033, [[1, 5]]).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y hoja de contactos a ojo).
// Sin cargar: Inhumans (2000) one-shot (4050-28119), Uncanny Inhumans 2017 (reimpresiones Marvel Legacy), Inhuman: Genesis / AXIS / Lineage, Royals: Judgment Day, All-New Inhumans: Skyspears / Global Outreach, Inhumans: Beware the Inhumans, Young Inhumans, Black Bolt: Hard Time / Home Free / Something Inhuman This Way Comes, Hotel Inhumans (manga), tomos y reediciones extranjeras (Panini, Televisa).
// ============================================================
const _CLIV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const INHUMANS_PORTADAS_REL = {
    "iv-75":{"#1":"8/84205/3542293-inhumans1nm9m103.jpg","#2":"0/4/14182-2764-15866-1-inhumans-the.jpg","#3":"0/4/14379-2764-16081-1-inhumans-the.jpg","#4":"8/84205/3539783-tn.jpg","#5":"8/84205/3537723-tn.jpg","#6":"0/4/14872-2764-16597-1-inhumans-the.jpg","#7":"8/84205/4330250-inhumans7nm9m012.jpg","#8":"8/84205/3537732-tn.jpg","#9":"0/4/15419-2764-17185-1-inhumans-the.jpg","#10":"0/4/15567-2764-17348-1-inhumans-the.jpg","#11":"8/84205/3539793-tn.jpg","#12":"8/84205/4330254-inhumans12vf8m012.jpg"},
    "iv-98":{"#1":"0/4/65507-6213-98504-1-inhumans.jpg","#2":"0/4/65508-6213-98505-1-inhumans.jpg","#3":"0/4/65509-6213-98506-1-inhumans.jpg","#4":"0/4/65510-6213-98507-1-inhumans.jpg","#5":"0/4/65511-6213-98508-1-inhumans.jpg","#6":"0/4/65512-6213-98509-1-inhumans.jpg","#7":"0/4/65513-6213-98510-1-inhumans.jpg","#8":"0/1867/727891-aa.jpg","#9":"0/4/65514-6213-98511-1-inhumans.jpg","#10":"0/4/65515-6213-98512-1-inhumans.jpg","#11":"0/4/65516-6213-98513-1-inhumans.jpg","#12":"0/4/65517-6213-98514-1-inhumans.jpg"},
    "iv-00":{"#1":"6/67663/2513481-01.jpg","#2":"6/67663/2513482-02.jpg","#3":"6/67663/2513484-03.jpg","#4":"6/67663/2513483-04.jpg"},
    "iv-03":{"#1":"0/77/127799-18639-109941-1-inhumans.jpg","#2":"0/77/128105-18639-109990-1-inhumans.jpg","#3":"0/77/128106-18639-109991-1-inhumans.jpg","#4":"0/77/128111-18639-109992-1-inhumans.jpg","#5":"0/77/128118-18639-109993-1-inhumans.jpg","#6":"0/77/128125-18639-109994-1-inhumans.jpg","#7":"0/77/128134-18639-109998-1-inhumans.jpg","#8":"0/77/128138-18639-109999-1-inhumans.jpg","#9":"0/77/128141-18639-110001-1-inhumans.jpg","#10":"0/77/128142-18639-110000-1-inhumans.jpg","#11":"0/77/128144-18639-110002-1-inhumans.jpg","#12":"0/77/128148-18639-110003-1-inhumans.jpg"},
    "iv-sw":{"#1":"1/15776/9563299-silentwar1.jpg","#2":"1/15776/9563300-silentwar2.jpg","#3":"1/15776/9563301-silentwar3.jpg","#4":"1/15776/9563312-silentwar4.jpg","#5":"1/15776/9563313-silentwar5.jpg","#6":"1/15776/9563314-silentwar6.jpg"},
    "iv-ih":{"#1":"6/67663/3482251-01a.jpg","#2":"6/67663/3604224-02.jpg"},
    "iv-aw":{"#1":"6/67663/3493718-01.jpg","#2":"6/67663/3556401-02.jpg"},
    "iv-14":{"#1":"6/67663/3732882-01.jpg","#2":"6/67663/3850034-02.jpg","#3":"6/67663/4024177-03.jpg","#4":"6/67663/4057910-04.jpg","#5":"6/67663/4087876-05.jpg","#6":"6/67663/4116426-06.jpg","#7":"6/67663/4184420-07.jpg","#8":"6/67663/4226478-08.jpg","#9":"6/67663/4252943-09.jpg","#10":"6/67663/4277188-10.jpg","#11":"6/67663/4354925-11.jpg","#12":"6/67663/4412570-12.jpg","#13":"6/67663/4466404-13.jpg","#14":"6/67663/4532219-14.jpg"},
    "iv-an":{"#1":"6/67663/4545241-01.jpg"},
    "iv-sp":{"#1":"6/67663/4519404-01.jpg"},
    "iv-un":{"#0":"6/67663/4913219-00.jpg","#1":"6/67663/4864668-01.jpg","#1.MU":"6/67663/5689581-1.mu.jpg","#2":"6/67663/4913067-02.jpg","#3":"6/67663/4956164-03.jpg","#4":"6/67663/5008878-04.jpg","#5":"6/67663/5052594-05.jpg","#6":"6/67663/5100028-06.jpg","#7":"6/67663/5160370-07.jpg","#8":"6/67663/5200180-08.jpg","#9":"6/67663/5226242-09.jpg","#10":"6/67663/5264916-10.jpg","#11":"6/67663/5291609-11.jpg","#12":"6/67663/5356748-12.jpg","#13":"6/67663/5433786-13.jpg","#14":"6/67663/5490485-14.jpg","#15":"6/67663/5533826-15.jpg","#16":"6/67663/5559905-16.jpg","#17":"6/67663/5614017-17.jpg","#18":"6/67663/5652837-18.jpg","#19":"6/67663/5700589-19.jpg","#20":"6/67663/5761000-20.jpg"},
    "iv-ani":{"#1":"6/67663/4934507-01.jpg","#2":"6/67663/4956151-02.jpg","#3":"6/67663/5020677-03.jpg","#4":"6/67663/5064579-04.jpg","#5":"6/67663/5100010-05.jpg","#6":"6/67663/5148002-06.jpg","#7":"6/67663/5187694-07.jpg","#8":"6/67663/5264898-08.jpg","#9":"6/67663/5329106-09.jpg","#10":"6/67663/5385488-10.jpg","#11":"6/67663/5432803-11.jpg"},
    "iv-pr":{"#1":"6/67663/5772994-01.jpg"},
    "iv-ro":{"#1":"6/67663/5786794-01.jpg","#2":"6/67663/5809515-02.jpg","#3":"6/67663/5853861-03.jpg","#4":"6/67663/5914515-04.jpg","#5":"6/67663/5971525-05.jpg","#6":"6/67663/6007384-06.jpg","#7":"6/67663/6040337-07.jpg","#8":"6/67663/6061123-08.jpg","#9":"6/67663/6080864-09.jpg","#10":"6/67663/6135209-10.jpg","#11":"6/67663/6155605-11.jpg","#12":"6/67663/6185001-12.jpg"},
    "iv-ofk":{"#1":"6/67663/6002744-01.jpg","#2":"6/67663/6040329-02.jpg","#3":"6/67663/6093507-03.jpg","#4":"6/67663/6125110-04.jpg","#5":"6/67663/6174739-05.jpg"},
    "iv-dth":{"#1":"6/67663/6497376-01.jpg","#2":"6/67663/6540104-02.jpg","#3":"6/67663/6595999-03.jpg","#4":"6/67663/6632916-04.jpg","#5":"6/67663/6677239-05.jpg"}
};
const INHUMANS_PORTADAS = {};
Object.keys(INHUMANS_PORTADAS_REL).forEach(v => { INHUMANS_PORTADAS[v] = {}; Object.keys(INHUMANS_PORTADAS_REL[v]).forEach(k => { INHUMANS_PORTADAS[v][k] = _CLIV + INHUMANS_PORTADAS_REL[v][k]; }); });
const INHUMANS_EB = "marvel-edad-bronce", INHUMANS_EM1 = "marvel-edad-moderna-1", INHUMANS_EM2 = "marvel-edad-moderna-2", INHUMANS_EA = "marvel-actualidad";
const INHUMANS_SERIES = [
    {"vol":"iv-75","nombre":"The Inhumans (1975)","anios":"1975-1977","era":INHUMANS_EB,"rangos":[[1, 12]],"estricto":true,"verificado":true},
    {"vol":"iv-98","nombre":"Inhumans (1998)","anios":"1998-1999","era":INHUMANS_EM1,"rangos":[[1, 12]],"estricto":true,"verificado":true},
    {"vol":"iv-00","nombre":"Inhumans (2000)","anios":"2000","era":INHUMANS_EM1,"rangos":[[1, 4]],"estricto":true,"verificado":true},
    {"vol":"iv-03","nombre":"Inhumans (2003)","anios":"2003-2004","era":INHUMANS_EM2,"rangos":[[1, 12]],"estricto":true,"verificado":true},
    {"vol":"iv-sw","nombre":"Silent War","anios":"2007","era":INHUMANS_EM2,"rangos":[[1, 6]],"estricto":true,"verificado":true},
    {"vol":"iv-ih","nombre":"Inhumanity","anios":"2014","era":INHUMANS_EA,"rangos":[[1, 2]],"estricto":true,"verificado":true},
    {"vol":"iv-aw","nombre":"Inhumanity: The Awakening","anios":"2014","era":INHUMANS_EA,"rangos":[[1, 2]],"estricto":true,"verificado":true},
    {"vol":"iv-14","nombre":"Inhuman (2014)","anios":"2014-2015","era":INHUMANS_EA,"rangos":[[1, 14]],"estricto":true,"verificado":true},
    {"vol":"iv-an","nombre":"Inhuman Annual","anios":"2015","era":INHUMANS_EA,"rangos":[[1, 1]],"estricto":true,"verificado":true},
    {"vol":"iv-sp","nombre":"Inhuman Special","anios":"2015","era":INHUMANS_EA,"rangos":[[1, 1]],"estricto":true,"verificado":true},
    {"vol":"iv-un","nombre":"Uncanny Inhumans","anios":"2015-2017","era":INHUMANS_EA,"rangos":[[0, 20]],"extras":["#1.MU"],"estricto":true,"verificado":true},
    {"vol":"iv-ani","nombre":"All-New Inhumans","anios":"2016","era":INHUMANS_EA,"rangos":[[1, 11]],"estricto":true,"verificado":true},
    {"vol":"iv-pr","nombre":"Inhumans Prime","anios":"2017","era":INHUMANS_EA,"rangos":[[1, 1]],"estricto":true,"verificado":true},
    {"vol":"iv-ro","nombre":"Royals","anios":"2017-2018","era":INHUMANS_EA,"rangos":[[1, 12]],"estricto":true,"verificado":true},
    {"vol":"iv-ofk","nombre":"Inhumans: Once and Future Kings","anios":"2017","era":INHUMANS_EA,"rangos":[[1, 5]],"estricto":true,"verificado":true},
    {"vol":"iv-dth","nombre":"Death of the Inhumans","anios":"2018-2019","era":INHUMANS_EA,"rangos":[[1, 5]],"estricto":true,"verificado":true}
];
INHUMANS_SERIES.forEach(s => { s.portadas = INHUMANS_PORTADAS[s.vol]; });
const INHUMANS_ENTRADAS = construirEntradasRun(INHUMANS_SERIES, "inhumans-run-usa");
poblarBotonesVolumenRun("inhumans-run-usa", INHUMANS_SERIES);
