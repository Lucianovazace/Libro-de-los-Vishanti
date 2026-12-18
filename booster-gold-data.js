// ============================================================
// BOOSTER GOLD (Michael Jon Carter) - RUN EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// NO SE DUPLICA lo ya cargado en otros runs: Booster Gold Vol. 2 #0-47 + #1,000,000 y Convergence: Booster Gold #1-2 (eventos-dc-data.js),
// Time Masters: Vanishing Point (eventos-dc-data.js), 52 (eventos-dc-data.js) y Justice League International / Europe / Task Force (justice-league-data.js).
// Este run carga solo el complemento confirmado: Booster Gold Vol. 1 (1986-88, #1-25) y Booster Gold: Futures End (2014, one-shot).
// Orden de publicación (la cronología interna no difiere: Vol. 1 es post-Crisis 1986; Futures End es Nuevos 52).
// NO CARGADO (no existe en Whakoom / no confirmado): Booster Gold: Rebirth, serie Rebirth 2016-17 y serie Dawn of DC 2023 (no hallados en Whakoom ni
// confirmados como series de Booster Gold; pendiente revisar contra Wikipedia/Comic Vine). Tomos (Showcase Presents, Future Lost) no se cargan.
// Alias: Vol. 1 usa soloNombre para no volver ambiguo el alias "Booster Gold" que ya resuelve a Booster Gold Vol. 2 en los Contiene de los tomos argentinos.
// Fuentes: Whakoom (existencia, numeración y portadas), dic. 2026.
// ============================================================
const BOOSTER_GOLD_PORTADAS = {
    "bg-v1": {"#1":"19/03/1cb2f0afe6534aa18f1794ea42ce1f34","#2":"3b/2f/06496e2ad5da4b90adfc014e2c6d978e","#3":"3c/39/908026daacd041f0802cb4341c7206af","#4":"11/02/3748c85822954aa3ba1db2615c7dd4c7","#5":"32/10/8ddee1209c51482ea1da34c1e797484d","#6":"25/19/8071bdaacd98409eb4a71829bdf34715","#7":"25/0a/4015edade9ba486ca52e7ddc6de5bd11","#8":"3b/22/8767dfa4d3734b1a935da8bbacf83270","#9":"03/29/f6dc7270c40a46c782970832d9988d0e","#10":"29/3d/63ff034aa5cd4b26a7496205c0770588","#11":"31/13/7a1a4974e4c24c4b802d3ac40f4506c1","#12":"37/1a/70e05e1d3d4746b689e0648c3bc2198c","#13":"15/34/4b41030c1ee34f3bab683ecea988b32c","#14":"2b/31/682a8ac49d30430e98ff304529dfb327","#15":"32/01/22ad021d00674e0ebafe7e67dc55a746","#16":"23/26/93f4cda720264bf38b64eab897217351","#17":"24/01/8f182532178d49468bbf39fc9aa4e3a8","#18":"0a/16/1a7ed8da93664f6fa836460e0372e81e","#19":"3b/00/90786c5e86fb437ab2a1af10a1e4ed41","#20":"0b/09/e75e591420974b04a71180c863039508","#21":"0b/00/9e40e02beaf84c9e9e2853ab048307c9","#22":"04/04/a833e6658736456fb415800042bfb0f6","#23":"29/04/7034f8fc51ab42cc9e34af316f99183a","#24":"3e/12/b98fd78cf10e42329367cfa1c9b37f25","#25":"3b/03/ba9a3897d34047b38511a16a305ab3e5"},
    "bg-fe": {"#1":"3c/1c/e0f1586e4fa5472984629524ef278af4"}
};
const BOOSTER_GOLD_SERIES = [
    { vol: "bg-v1", nombre: "Booster Gold Vol. 1", anios: "1986-1988", era: "post-crisis", rangos: [[1, 25]], soloNombre: true, verificado: true },
    { vol: "bg-fe", nombre: "Booster Gold: Futures End", anios: "2014", era: "nuevos-52", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
];
BOOSTER_GOLD_SERIES.forEach(s => { s.portadas = BOOSTER_GOLD_PORTADAS[s.vol]; });
const BOOSTER_GOLD_ENTRADAS = construirEntradasRun(BOOSTER_GOLD_SERIES, "booster-gold-run-usa");
poblarBotonesVolumenRun("booster-gold-run-usa", BOOSTER_GOLD_SERIES);
