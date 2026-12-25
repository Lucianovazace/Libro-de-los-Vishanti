
// ============================================================
// DOCTOR VOODOO / BROTHER VOODOO - JERICHO DRUMM (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver man-thing-data.js / werewolf-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "dv-"; constantes: VOODOO_*.
// Series (Comic Vine): Strange Tales Vol. 1 #169-173 (1973-74, debut como Brother Voodoo; CV lo llama Volume 2 y arranca en #169; el sitio ya usa "Strange Tales Vol. 1" para #178-181 en otras-series-marvel-data.js), Doctor Voodoo: Avenger of the Supernatural (2009-10) #1-5, Doctor Voodoo: The Origin of Jericho Drumm (2010, one-shot).
// Ya cargado en otro lugar (no se duplica): Strange Tales #110-168 (doctor-strange-data.js), Doctor Strange #169-183 y Strange Tales Vol. 1 #178-181 (otras-series). Uncanny Avengers y Strange Academy: apariciones de equipo, no son su run.
// Era: Bronce (1973-74), Moderna II (2009-10).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y hoja de contactos a ojo). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Sin cargar: tomos (Marvel Masterworks: Brother Voodoo, TPB Avenger of the Supernatural, Marvel Milestones), Doctor Voodoo: Avenger of the Supernatural Prologue (2009, digital) y apariciones invitadas (Tomb of Dracula, Marvel Team-Up, Uncanny Avengers, etc.).
// ============================================================
const _DVCV = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const VOODOO_PORTADAS_REL = {
    "dv-st":{"#169":"6/67663/3754591-169.jpg","#170":"6/67663/3754592-170.jpg","#171":"6/67663/3754593-171.jpg","#172":"6/67663/3754594-172.jpg","#173":"6/67663/3754595-173.jpg"},
    "dv-av":{"#1":"0/5344/982622-voodoo.jpg","#2":"0/5344/1015708-voodoo.jpg","#3":"0/9116/1062687-03.jpg","#4":"0/77/1100696-doctor_voodoo_vol_1_4.jpg","#5":"11/110017/2755942-doctor_voodoo_05_pg_01_copy.jpg"},
    "dv-or":{"#1":"11112/111121457/5243453-doctor%20voodoo_%20the%20origin%20of%20jericho%20drumm%20v2010%20%231%20-%20brother%20voodoo%21%20%282010_1%29%20-%20page%201.jpg"}
};
const VOODOO_PORTADAS = {};
Object.keys(VOODOO_PORTADAS_REL).forEach(v => { VOODOO_PORTADAS[v] = {}; Object.keys(VOODOO_PORTADAS_REL[v]).forEach(k => { VOODOO_PORTADAS[v][k] = _DVCV + VOODOO_PORTADAS_REL[v][k]; }); });
const VOODOO_EB = "marvel-edad-bronce", VOODOO_EM2 = "marvel-edad-moderna-2";
const VOODOO_SERIES = [
    {"vol":"dv-st","nombre":"Strange Tales Vol. 1","anios":"1973-1974","era":VOODOO_EB,"rangos":[[169,173]],"verificado":true},
    {"vol":"dv-av","nombre":"Doctor Voodoo: Avenger of the Supernatural","anios":"2009-2010","era":VOODOO_EM2,"rangos":[[1,5]],"verificado":true},
    {"vol":"dv-or","nombre":"Doctor Voodoo: The Origin of Jericho Drumm","anios":"2010","era":VOODOO_EM2,"rangos":[],"extras":["#1"],"unico":true,"verificado":true}
];
VOODOO_SERIES.forEach(s => { s.portadas = VOODOO_PORTADAS[s.vol]; });
const VOODOO_ENTRADAS = construirEntradasRun(VOODOO_SERIES, "doctor-voodoo-run-usa");
poblarBotonesVolumenRun("doctor-voodoo-run-usa", VOODOO_SERIES);
