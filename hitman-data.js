// ============================================================
// HITMAN (TOMMY MONAGHAN) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "hm-"; constantes: HITMAN_*, _CLHM.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: ya estaba "Hitman Lobo That Stupid Bastich!" en lobo-data.js (no se repite).
// Cargado (numeración y portadas = Comic Vine, volúmenes 5750, 33728, 19178), orden de publicación:
//   Hitman (1996-2001, Garth Ennis / John McCrea) #1-60 + #1,000,000; Hitman Annual (1997) #1; JLA/Hitman (2007-08, Ennis / Steve Pugh) #1-2.
// Era: todo post-crisis (JLA/Hitman 2007 sale antes de Flashpoint).
// Sin cargar: tomos (Hitman Vol. 1-10 TPB, Hitman Compendium), Hitman: For Tomorrow (2012, 1 número, Comic Vine lo lista pero no se confirmó como serie propia),
//   Hitman 2004/2020 y otras ediciones extranjeras (BB Art, Play Press, Egmont, Dino), crossovers (Bloodlines, Superman/Batman) y apariciones en Demon, Lobo, JLA, Batman, etc. (quedan en esos runs).
// Alias: soloNombre en todas; "Hitman" se desambigua por año.
// ============================================================
const _CLHM = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _hmMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLHM + p.slice(i + 1); }); return o; };
const HITMAN_PORTADAS = {
    "hm-96": _hmMapa("1,3/31666/1116940-hm_cover.jpg;2,3/31666/1118833-hm_cover.jpg;3,3/31666/1119781-hm_cover.jpg;4,3/31666/1119873-hm_cover.jpg;5,7/71975/2652555-hitman_vol_1_5.jpg;6,7/71975/2652556-hitman_vol_1_6.jpg;7,7/71975/2652558-hitman_vol_1_7.jpg;8,7/71975/2652559-hitman_vol_1_8.jpg;9,7/71975/2652560-hitman_vol_1_9.jpg;10,7/71975/2652572-14171_20051130130003_large.jpg;11,7/71975/2652565-hitman_vol_1_11.jpg;12,7/71975/2652567-hitman_vol_1_12.jpg;13,7/71975/2652573-hitman_vol_1_13.jpg;14,7/71975/2652574-hitman_vol_1_14.jpg;15,7/71975/2652575-hitman_vol_1_15.jpg;16,7/71975/2652576-hitman_vol_1_16.jpg;17,7/71975/2652577-hitman_vol_1_17.jpg;18,7/71975/2652578-hitman_vol_1_18.jpg;19,7/71975/2652579-hitman_vol_1_19.jpg;20,7/71975/2652580-hitman_vol_1_20.jpg;21,7/71975/2652598-hitman_vol_1_21.jpg;22,7/71975/2652599-hitman_vol_1_22.jpg;23,7/71975/2652601-hitman_vol_1_23.jpg;24,0/4/54983-5750-76439-1-hitman.jpg;25,0/1808/449853-hitman__25_00.jpg;26,0/1808/449855-hitman__26_00.jpg;27,0/1808/451287-hitman__27_00.jpg;28,6/67602/2033139-hitman_28_00.jpg;29,6/67602/2033140-hitman_29_00.jpg;30,6/67602/2033141-hitman_30_00.jpg;31,6/67602/2033143-hitman_31_00.jpg;32,6/67602/2033138-hitman_32_00.jpg;33,7/71975/2652617-hitman_vol_1_33.jpg;34,7/71975/2652620-hitman34.jpg;35,7/71975/2652627-hitman_vol_1_35.jpg;36,7/71975/2652628-hitman_vol_1_36.jpg;37,7/71975/2652629-hitman_vol_1_37.jpg;38,7/71975/2652630-hitman_vol_1_38.jpg;39,7/71975/2652631-hitman_vol_1_39.jpg;40,7/71975/2652639-hitman_vol_1_40.jpg;41,7/71975/2652657-hitman_vol_1_41.jpg;42,7/71975/2652656-hitman_vol_1_42.jpg;43,7/71975/2652658-hitman_vol_1_43.jpg;44,7/71975/2652811-hitman_vol_1_44.jpg;45,7/71975/2652813-hitman_vol_1_45.jpg;46,7/71975/2652814-hitman_vol_1_46.jpg;47,7/71975/2652825-hitman_vol_1_47.jpg;48,7/71975/2652826-hitman_vol_1_48.jpg;49,7/71975/2652827-hitman_vol_1_49.jpg;50,7/71975/2652837-hitman_vol_1_50.jpg;51,7/71975/2652838-hitman_vol_1_51.jpg;52,7/71975/2652840-hitman_vol_1_52.jpg;53,7/71975/2652852-hitman_vol_1_53.jpg;54,7/71975/2652853-hitman_vol_1_54.jpg;55,7/71975/2652854-hitman_vol_1_55.jpg;56,7/71975/2652866-hitman_vol_1_56.jpg;57,7/71975/2652867-hitman_vol_1_57.jpg;58,7/71975/2652868-hitman_vol_1_58.jpg;59,7/71975/2652881-hitman_vol_1_59.jpg;60,6/67663/2654047-60.jpg"),
    "hm-an": _hmMapa("1,6/67310/1264276-annual_hitman_annual_v1997__1___a_coffin_full_of_dollars__1997____page_1.jpg"),
    "hm-jlah": _hmMapa("1,0/787/196979-19178-114791-1-jla--hitman.jpg;2,0/574/204495-19178-115211-1-jla--hitman.jpg")
};
const HITMAN_SERIES = [
    { vol: "hm-96", nombre: "Hitman (1996)", anios: "1996-2001", era: "post-crisis", rangos: [[1, 60]], extras: ["#1,000,000"], soloNombre: true, verificado: true },
    { vol: "hm-an", nombre: "Hitman Annual (1997)", anios: "1997", era: "post-crisis", rangos: [[1, 1]], soloNombre: true, unico: true, verificado: true },
    { vol: "hm-jlah", nombre: "JLA/Hitman (2007)", anios: "2007-2008", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, verificado: true }
];
HITMAN_PORTADAS["hm-96"]["#1,000,000"] = _CLHM + "0/1808/451274-hitman__1_000_000_00.jpg";
HITMAN_SERIES.forEach(s => { s.portadas = HITMAN_PORTADAS[s.vol]; });
const HITMAN_ENTRADAS = construirEntradasRun(HITMAN_SERIES, "hitman-run-usa");
poblarBotonesVolumenRun("hitman-run-usa", HITMAN_SERIES);
