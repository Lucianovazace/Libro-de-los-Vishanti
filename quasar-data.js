// ============================================================
// QUASAR (MARVEL) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver sentry-data.js / gamora-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "qs-"; constantes: QUASAR_*.
// Numeración = Comic Vine: Quasar 1989 (4050-4242, #1-60, 1989-94). Complemento: #1-9 ya están en otras-series-marvel-data.js (ot-quasar; no se duplican), acá van #10-60.
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload). Las rutas 0/4/<id>-4242-<id2>-1-quasar.jpg se abrevían con _QUASARP().
// Sin cargar: Quasar Special (1992, #1-3, reimprime Quasar #32-34), Quasar: Cosmos in Collision (2018, TPB), Quasar Classic (2012), Marvel Milestones: Star Brand & Quasar (reimpresión); Annihilation: Conquest - Quasar ya está en guardianes-data.js.
// ============================================================
const _CLQUASAR = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _QUASARP = id => "0/4/" + id + "-1-quasar.jpg";
const QUASAR_PORTADAS_IDS = {
    "qs-quasar":{"#10":"29459-4242-32735","#11":"29564-4242-32855","#12":"29668-4242-32976","#13":"29773-4242-33093","#14":"29875-4242-33208","#15":"29983-4242-33330","#16":"30077-4242-33438","#17":"30172-4242-33546","#18":"30377-4242-33788","#19":"30461-4242-33888","#20":"30558-4242-34003","#21":"30653-4242-34107","#22":"30742-4242-34210","#23":"30832-4242-34310","#24":"30933-4242-34426","#25":"31033-4242-34541","#26":"31141-4242-34658","#27":"31244-4242-34774","#28":"31341-4242-34889","#29":"31449-4242-35010","#30":"31670-4242-35266","#31":"31758-4242-35370","#32":"31845-4242-35475","#33":"31933-4242-35579","#34":"32021-4242-35682","#35":"32112-4242-35787","#36":"32209-4242-35911","#37":"32308-4242-36028","#38":"32422-4242-36156","#39":"32528-4242-36281","#40":"32636-4242-36404","#41":"32734-4242-36518","#42":"32935-4242-36762","#43":"33026-4242-36865","#44":"33121-4242-36976","#45":"33226-4242-37094","#46":"33348-4242-37232","#47":"33467-4242-37369","#48":"33605-4242-37523","#49":"33734-4242-37664","#50":"33860-4242-37803","#51":"33996-4242-37954","#52":"34127-4242-38102","#53":"34267-4242-38260","#54":"34480-4242-38509","#55":"34612-4242-38657","#56":"34741-4242-38802","#57":"34867-4242-38944","#58":"34993-4242-39084","#59":"35122-4242-39226","#60":"35251-4242-39374"}
};
const QUASAR_PORTADAS = {};
Object.keys(QUASAR_PORTADAS_IDS).forEach(v => { QUASAR_PORTADAS[v] = {}; Object.keys(QUASAR_PORTADAS_IDS[v]).forEach(k => { QUASAR_PORTADAS[v][k] = _CLQUASAR + _QUASARP(QUASAR_PORTADAS_IDS[v][k]); }); });
const QUASAR_M1 = "marvel-edad-moderna-1";
const QUASAR_SERIES = [
    {"vol":"qs-quasar","nombre":"Quasar","anios":"1990-1994","era":QUASAR_M1,"rangos":[[10,60]],"estricto":true,"soloNombre":true,"verificado":true}
];
QUASAR_SERIES.forEach(s => { s.portadas = QUASAR_PORTADAS[s.vol]; });
const QUASAR_ENTRADAS = construirEntradasRun(QUASAR_SERIES, "quasar-run-usa");
poblarBotonesVolumenRun("quasar-run-usa", QUASAR_SERIES);
