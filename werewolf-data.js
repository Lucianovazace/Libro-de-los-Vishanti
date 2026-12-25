// ============================================================
// WEREWOLF BY NIGHT (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver man-thing-data.js / jessica-jones-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "wn-"; constantes: WEREWOLF_*.
// Series (Comic Vine): Marvel Spotlight #2-4 (1972, debut), Werewolf by Night Vol. 1 (1972-77) #1-31 y #33-43, Giant-Size Werewolf #2-5, Vol. 2 (1998) #1-6, Legion of Monsters: Werewolf by Night (2007), Vol. 3 (2020-21) #1-4, Moon Knight vs. Werewolf by Night: Marvel Tales (2023), Werewolf by Night: Red Band (2024-25) #1-10.
// Ya cargado en otro lugar (no se duplica): Werewolf by Night #32 (otras-series-marvel-data.js; la serie Vol. 1 usa el mismo nombre) y Werewolf by Night: Blood Hunt (eventos-marvel-data.js). Marvel Spotlight #5-12 (ghost-rider-data.js), #13-24 (hellstrom-data.js) y #33 (otras-series).
// Era: Bronce (1972-77), Moderna I (1998), Moderna II (2007), Actualidad (2020-25).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: tomos (Essential, Marvel Masterworks, Omnibus, Complete Collection, Classic Collection, In the Blood, Unholy Alliance) y apariciones invitadas (Tomb of Dracula #18, Marvel Team-Up #12, Marvel Premiere, Moon Knight, etc.).
// ============================================================
const _WNCV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const WEREWOLF_PORTADAS_REL = {
    "wn-ms":{"#2":"0/4/10879-2516-11995-1-marvel-spotlight.jpg","#3":"0/4/11034-2516-12194-1-marvel-spotlight.jpg","#4":"0/4/11095-2516-12270-1-marvel-spotlight.jpg"},
    "wn-v1":{"#1":"0/4/11278-2584-12500-1-werewolf-by-night.jpg","#2":"0/4/11417-2584-12669-1-werewolf-by-night.jpg","#3":"0/4/11561-2584-12852-1-werewolf-by-night.jpg","#4":"0/4/11705-2584-13028-1-werewolf-by-night.jpg","#5":"0/4/11837-2584-13197-1-werewolf-by-night.jpg","#6":"0/4/11915-2584-13300-1-werewolf-by-night.jpg","#7":"0/4/11997-2584-13406-1-werewolf-by-night.jpg","#8":"0/4/12071-2584-13499-1-werewolf-by-night.jpg","#9":"0/4/12154-2584-13603-1-werewolf-by-night.jpg","#10":"0/4/12253-2584-13721-1-werewolf-by-night.jpg","#11":"0/4/12336-2584-13817-1-werewolf-by-night.jpg","#12":"0/4/12403-2584-13898-1-werewolf-by-night.jpg","#13":"0/4/12487-2584-14008-1-werewolf-by-night.jpg","#14":"8/84205/4317723-4317657-wbn14nm9m123.jpg","#15":"0/4/12611-2584-14145-1-werewolf-by-night.jpg","#16":"0/4/12668-2584-14212-1-werewolf-by-night.jpg","#17":"0/4/12732-2584-14285-1-werewolf-by-night.jpg","#18":"0/4/12797-2584-14359-1-werewolf-by-night.jpg","#19":"0/4/12875-2584-14441-1-werewolf-by-night.jpg","#20":"0/4/12943-2584-14514-1-werewolf-by-night.jpg","#21":"0/4/13032-2584-14607-1-werewolf-by-night.jpg","#22":"0/4/13111-2584-14693-1-werewolf-by-night.jpg","#23":"0/4/13188-2584-14779-1-werewolf-by-night.jpg","#24":"0/4/13268-2584-14865-1-werewolf-by-night.jpg","#25":"0/4/13371-2584-14993-1-werewolf-by-night.jpg","#26":"0/4/13449-2584-15082-1-werewolf-by-night.jpg","#27":"2/28071/529865-werewolf_by_night_27.jpg","#28":"2/28071/529826-wbn28.jpg","#29":"0/4/13562-2584-15201-1-werewolf-by-night.jpg","#30":"0/4/13651-2584-15297-1-werewolf-by-night.jpg","#31":"0/4/13743-2584-15398-1-werewolf-by-night.jpg","#33":"8/84205/4026784-wbn33vf8m063.jpg","#34":"0/4/14036-2584-15709-1-werewolf-by-night.jpg","#35":"0/4/14123-2584-15801-1-werewolf-by-night.jpg","#36":"0/4/14204-2584-15888-1-werewolf-by-night.jpg","#37":"8/84205/4028924-w37.jpg","#38":"8/84205/4317694-wbn38nm92m123.jpg","#39":"0/4/14805-2584-16527-1-werewolf-by-night.jpg","#40":"0/4/14974-2584-16705-1-werewolf-by-night.jpg","#41":"0/4/15152-2584-16894-1-werewolf-by-night.jpg","#42":"0/4/15366-2584-17123-1-werewolf-by-night.jpg","#43":"0/4/15512-2584-17287-1-werewolf-by-night.jpg"},
    "wn-gs":{"#2":"0/4/13084-2689-14666-1-giant-size-werewolf.jpg","#3":"0/4/13347-2689-14967-1-giant-size-werewolf.jpg","#4":"2/28071/538182-giant_size_werewolf_004_01.jpg","#5":"8/84205/4017677-gsww5nm9m054.jpg"},
    "wn-v2":{"#1":"0/2747/114561-18541-108956-1-werewolf-by-night.JPG","#2":"0/2747/115287-18541-108994-2-werewolf-by-night.JPG","#3":"0/2747/115288-18541-108995-1-werewolf-by-night.JPG","#4":"0/2747/115289-18541-108996-1-werewolf-by-night.JPG","#5":"5/52080/1153320-wbn_v2_5.jpg","#6":"0/2747/115291-18541-108998-1-werewolf-by-night.JPG"},
    "wn-lom":{"#1":"0/574/201779-19209-115100-1-legion-of-monsters.jpg"},
    "wn-v3":{"#1":"6/67663/7630655-01.jpg","#2":"6/67663/7686281-02.jpg","#3":"6/67663/7740596-03.jpg","#4":"6/67663/7784905-04.jpg"},
    "wn-mtl":{"#1":"11/110017/9133041-wwww.jpg"},
    "wn-rb":{"#1":"11/110017/9442969-wwww.jpg","#2":"11/110017/9490736-wwww.jpg","#3":"11/110017/9523713-wwww.jpg","#4":"11/110017/9535028-wwww.jpg","#5":"11161/111615891/9554284-cover.jpg","#6":"11/110017/9584980-wwww.jpg","#7":"11/110017/9634761-wwww.jpg","#8":"11161/111615891/9663901-cover.jpg","#9":"11161/111615891/9702392-cover.jpg","#10":"11/110017/9736830-wwww.jpg"}
};
const WEREWOLF_PORTADAS = {};
Object.keys(WEREWOLF_PORTADAS_REL).forEach(v => { WEREWOLF_PORTADAS[v] = {}; Object.keys(WEREWOLF_PORTADAS_REL[v]).forEach(k => { WEREWOLF_PORTADAS[v][k] = _WNCV + WEREWOLF_PORTADAS_REL[v][k]; }); });
const WEREWOLF_EB = "marvel-edad-bronce", WEREWOLF_EM1 = "marvel-edad-moderna-1", WEREWOLF_EM2 = "marvel-edad-moderna-2", WEREWOLF_EA = "marvel-actualidad";
const WEREWOLF_SERIES = [
    {"vol":"wn-ms","nombre":"Marvel Spotlight","anios":"1972","era":WEREWOLF_EB,"rangos":[[2,4]],"verificado":true},
    {"vol":"wn-v1","nombre":"Werewolf by Night","anios":"1972-1977","era":WEREWOLF_EB,"rangos":[[1,31],[33,43]],"verificado":true},
    {"vol":"wn-gs","nombre":"Giant-Size Werewolf","anios":"1974-1975","era":WEREWOLF_EB,"rangos":[[2,5]],"verificado":true},
    {"vol":"wn-v2","nombre":"Werewolf by Night Vol. 2","anios":"1998","era":WEREWOLF_EM1,"rangos":[[1,6]],"soloNombre":true,"verificado":true},
    {"vol":"wn-lom","nombre":"Legion of Monsters: Werewolf by Night","anios":"2007","era":WEREWOLF_EM2,"rangos":[],"extras":["#1"],"unico":true,"verificado":true},
    {"vol":"wn-v3","nombre":"Werewolf by Night Vol. 3","anios":"2020-2021","era":WEREWOLF_EA,"rangos":[[1,4]],"soloNombre":true,"verificado":true},
    {"vol":"wn-mtl","nombre":"Moon Knight vs. Werewolf by Night: Marvel Tales","anios":"2023","era":WEREWOLF_EA,"rangos":[],"extras":["#1"],"unico":true,"verificado":false},
    {"vol":"wn-rb","nombre":"Werewolf by Night: Red Band","anios":"2024-2025","era":WEREWOLF_EA,"rangos":[[1,10]],"soloNombre":true,"verificado":true}
];
WEREWOLF_SERIES.forEach(s => { s.portadas = WEREWOLF_PORTADAS[s.vol]; });
const WEREWOLF_ENTRADAS = construirEntradasRun(WEREWOLF_SERIES, "werewolf-by-night-run-usa");
poblarBotonesVolumenRun("werewolf-by-night-run-usa", WEREWOLF_SERIES);
