// ============================================================
// DAZZLER (MARVEL) - RUN EN USA (series propias de Alison Blaire / Dazzler). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver magik-data.js / angel-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "dz-"; constantes: DAZZLER_*.
// Numeración de volúmenes = Comic Vine: Dazzler 1981-86 (4050-3083, #1-42), Marvel Graphic Novel #12: Dazzler: The Movie 1984 (4000-108265; título propio para no chocar con las otras series "Marvel Graphic Novel" del sitio), Dazzler 2010 (4050-33347, one-shot), Dazzler: X-Song 2018 (4050-111413, one-shot), Dazzler 2024-25 (4050-159808, #1-4).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y a ojo).
// Sin cargar: Dazzler No. 1 Facsimile Edition 2019 (reimpresión), Dazzler: World Tour 2025 (TPB), Essential Dazzler, Marvel Masterworks: Dazzler y Dazzler Omnibus (tomos), apariciones en X-Men / Uncanny X-Men / Secret Wars II (quedan en esos runs).
// ============================================================
const _CLDZ = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const DAZZLER_PORTADAS_REL = {
    "dz-81":{"#1":"8/84205/4026826-d1.jpg","#2":"0/4/18946-3083-21171-1-dazzler.jpg","#3":"0/4/19010-3083-21238-1-dazzler.jpg","#4":"0/4/19064-3083-21295-1-dazzler.jpg","#5":"0/4/19138-3083-21372-1-dazzler.jpg","#6":"0/2533/106840-3083-108338-1-dazzler.jpg","#7":"0/2533/106841-3083-108339-1-dazzler.jpg","#8":"0/4/19336-3083-21589-1-dazzler.jpg","#9":"0/4/19400-3083-21658-1-dazzler.jpg","#10":"0/4/19463-3083-21725-1-dazzler.jpg","#11":"6/67663/7280669-3052883894-84415.jpg","#12":"6/67663/7280671-0450714977-84415.jpg","#13":"6/67663/7280672-1667947612-84416.jpg","#14":"0/4/19788-3083-22078-1-dazzler.jpg","#15":"6/67663/8460255-0728743957-B09VR.jpg","#16":"6/67663/8460334-0565936853-B09VR.jpg","#17":"6/67663/8460336-4261049568-B09VQ.jpg","#18":"6/67663/8460337-3692175588-B09VR.jpg","#19":"6/67663/8460339-5843004635-B09VR.jpg","#20":"6/67663/8460340-7040855613-B09VR.jpg","#21":"0/2533/106846-3083-108345-1-dazzler.jpg","#22":"6/67663/8460342-1476972836-B09VR.jpg","#23":"6/67663/8460343-0667990487-B09VR.jpg","#24":"6/67663/8460344-9377059660-B09VR.jpg","#25":"6/67663/8460346-0487361514-B09VR.jpg","#26":"6/67663/8460347-9539042379-B09VQ.jpg","#27":"6/67663/8460348-6006214146-B09VR.jpg","#28":"0/4/21026-3083-23448-1-dazzler.jpg","#29":"6/67663/8460349-4382848828-B09VQ.jpg","#30":"6/67663/8460350-3501970677-B09VQ.jpg","#31":"0/4/44638-3083-51686-1-dazzler.jpg","#32":"6/67663/8460351-3883464205-B09VR.jpg","#33":"0/4/44640-3083-51688-1-dazzler.jpg","#34":"0/4/44641-3083-51689-1-dazzler.jpg","#35":"0/4/44642-3083-51690-1-dazzler.jpg","#36":"0/4/44643-3083-51691-1-dazzler.jpg","#37":"0/4/44644-3083-51692-1-dazzler.jpg","#38":"0/4/23026-3083-25680-1-dazzler.jpg","#39":"0/4/23204-3083-25874-1-dazzler.jpg","#40":"0/4/23396-3083-26081-1-dazzler.jpg","#41":"0/4/44645-3083-51693-1-dazzler.jpg","#42":"0/4/44646-3083-51694-1-dazzler.jpg"},
    "dz-mgn":{"Dazzler: The Movie":"0/2533/106110-3144-108265-1-marvel-graphic-novel.jpg"},
    "dz-10":{"#1":"0/1867/1242056-dazz1.jpg"},
    "dz-xs":{"#1":"6/67663/6458004-01.jpg"},
    "dz-24":{"#1":"11/110017/9481480-wwww.jpg","#2":"11/110017/9517207-wwww.jpg","#3":"11/110017/9547085-wwww.jpg","#4":"11/110017/9561145-wwww.jpg"}
};
const DAZZLER_PORTADAS = {};
Object.keys(DAZZLER_PORTADAS_REL).forEach(v => { DAZZLER_PORTADAS[v] = {}; Object.keys(DAZZLER_PORTADAS_REL[v]).forEach(k => { DAZZLER_PORTADAS[v][k] = _CLDZ + DAZZLER_PORTADAS_REL[v][k]; }); });
const DAZZLER_EB = "marvel-edad-bronce", DAZZLER_EA = "marvel-actualidad";
const DAZZLER_SERIES = [
    {"vol":"dz-81","nombre":"Dazzler (1981)","anios":"1981-1986","era":DAZZLER_EB,"rangos":[[1,42]],"soloNombre":true,"alias":["Dazzler"],"estricto":true,"verificado":true},
    {"vol":"dz-mgn","nombre":"Marvel Graphic Novel #12:","anios":"1984","era":DAZZLER_EB,"rangos":[],"extras":["Dazzler: The Movie"],"unico":true,"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"dz-10","nombre":"Dazzler (2010)","anios":"2010","era":DAZZLER_EA,"rangos":[],"extras":["#1"],"unico":true,"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"dz-xs","nombre":"Dazzler: X-Song","anios":"2018","era":DAZZLER_EA,"rangos":[],"extras":["#1"],"unico":true,"alias":["Dazzler - X-Song","Dazzler X-Song"],"estricto":true,"verificado":true},
    {"vol":"dz-24","nombre":"Dazzler (2024)","anios":"2024-2025","era":DAZZLER_EA,"rangos":[[1,4]],"soloNombre":true,"estricto":true,"verificado":true}
];
DAZZLER_SERIES.forEach(s => { s.portadas = DAZZLER_PORTADAS[s.vol]; });
const DAZZLER_ENTRADAS = construirEntradasRun(DAZZLER_SERIES, "dazzler-run-usa");
poblarBotonesVolumenRun("dazzler-run-usa", DAZZLER_SERIES);
