// ============================================================
// WONDER GIRL (Donna Troy / Cassie Sandsmark / Yara Flor) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "wg-"; constantes: WONDERGIRL_*.
// Antes de cargar se chequeó contra listaMedia y todos los *-data.js: no había ninguna serie de Wonder Girl (solo nombres en listas de trivia). Ya estaban en otros runs y NO se repiten:
//   Wonder Woman Vol. 1 #105 (debut, 1958), Teen Titans / New Teen Titans / Titans (Donna Troy, Cassie), Wonder Woman Vol. 2 (debut de Cassie, #105+), DC Special: The Return of Donna Troy,
//   Trial of the Amazons #1-2, Dark Crisis: Young Justice.
// Cargado (numeración y portadas = Comic Vine, volúmenes 4050-25375, 25379, 9420, 31789, 19135, 38226, 136090, 141970, 144855), orden de publicación:
//   Wonder Woman: Donna Troy #1 (1998); Young Justice: The Secret #1 (1998); Young Justice Vol. 1 (1998-2003) #1-55 + #1,000,000 (Cassie es integrante); Young Justice Secret Files #1 (1999);
//   Wonder Girl Vol. 1 (2007-08, J. Torres) #1-6; Wonder Girl Vol. 2 (2011) #1 "Growing Pains"; Wonder Girl Vol. 3 (2021-22, Yara Flor) #1-7;
//   Trial of the Amazons: Wonder Girl #1-2 (2022); Wonder Girl 2022 Annual #1.
// Sin cargar: tomos (Wonder Girl: Adventures of a Teen Titan, Wonder Girl: Homecoming HC, The New Teen Titans: Who Is Donna Troy?, Teen Titans/Outsiders: The Death and Return of Donna Troy, Young Justice TPB),
//   Young Justice: Sins of Youth (crossover general), Young Justice Vol. 2 (2011, serie de TV) y Vol. 3 (2019), Young Justice: Outsiders, apariciones invitadas.
// Portadas: Comic Vine (hotlink scale_medium; las 76 verificadas con Image.onload y revisadas a ojo en hoja de contactos). Whakoom no se usó (su buscador no responde desde el navegador integrado).
// Alias: Young Justice Vol. 1 usa el alias "Young Justice" (se desambigua por año y números). Los demás van soloNombre.
// ============================================================
const _CLWG = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const WONDERGIRL_PORTADAS_REL = {
    "wg-dt":{"#1":"0/5551/670546-9de51eba_ca74_4232_b270_857c7aeb893d.jpg"},
    "wg-yjs":{"#1":"0/5551/670595-83f90d0b_5934_46ad_9c1f_28f53c0ccc6b.jpg"},
    "wg-yj":{"#1,000,000":"10/108980/2294659-young_justice__1000000__1998_.jpg","#55":"0/4/58358-9420-91353-1-young-justice.jpg","#54":"0/4/58357-9420-91352-1-young-justice.jpg","#53":"0/4/58356-9420-91351-1-young-justice.jpg","#52":"0/4/58355-9420-91350-1-young-justice.jpg","#51":"0/4/58354-9420-91349-1-young-justice.jpg","#50":"0/4/58353-9420-91348-1-young-justice.jpg","#49":"0/4/58352-9420-91347-1-young-justice.jpg","#48":"1/11275/345432-9420-126514-1-young-justice.jpg","#47":"1/14803/598277-47_1.jpg","#46":"1/14803/598276-46_1.jpg","#45":"1/11275/345431-9420-126513-1-young-justice.jpg","#44":"1/11275/345434-9420-126515-1-young-justice.jpg","#43":"1/14803/598275-43_1.jpg","#42":"1/14803/598274-42_1.jpg","#41":"1/14803/598273-41_1.jpg","#40":"1/11275/345438-9420-126517-1-young-justice.jpg","#39":"1/14803/598272-39_1.jpg","#38":"1/11275/369671-9420-128669-1-young-justice.jpg","#37":"1/14803/598271-37_1.jpg","#36":"1/14803/598270-36_1.jpg","#35":"0/7015/223957-9420-116684-3-young-justice.jpg","#34":"1/14803/598269-34_1.jpg","#33":"1/14803/598268-33_1.jpg","#32":"1/14803/598267-32_1.jpg","#31":"1/14803/598266-31_1.jpg","#30":"1/14803/598265-30_1.jpg","#29":"1/14803/598264-29_1.jpg","#28":"1/14803/598263-28_1.jpg","#27":"1/14803/598262-27_1.jpg","#26":"1/14803/598261-26_1.jpg","#25":"1/14803/598259-25_1.jpg","#24":"1/11275/369529-9420-128665-1-young-justice.jpg","#23":"1/14803/598260-23_1.jpg","#22":"1/14803/597908-22_1.jpg","#21":"0/574/197567-9420-114845-1-young-justice.jpg","#20":"0/4/55200-9420-76656-1-young-justice.jpg","#19":"0/574/198131-9420-114869-1-young-justice.jpg","#18":"0/574/198129-9420-114868-1-young-justice.jpg","#17":"0/574/198128-9420-114867-1-young-justice.jpg","#16":"0/574/198127-9420-114866-1-young-justice.jpg","#15":"0/574/197566-9420-114843-1-young-justice.jpg","#14":"0/574/197564-9420-114842-1-young-justice.jpg","#13":"0/574/197562-9420-114841-1-young-justice.jpg","#12":"0/574/194612-9420-114555-1-young-justice.jpg","#11":"0/574/194611-9420-114554-1-young-justice.jpg","#10":"0/574/190747-9420-114251-1-young-justice.jpg","#9":"0/4/55189-9420-76645-1-young-justice.jpg","#8":"0/4/55188-9420-76644-1-young-justice.jpg","#7":"0/4/55187-9420-76643-1-young-justice.jpg","#6":"0/4/55186-9420-76642-1-young-justice.jpg","#5":"0/4/55185-9420-76641-1-young-justice.jpg","#4":"0/4/55184-9420-76640-1-young-justice.jpg","#3":"0/4/55183-9420-76639-1-young-justice.jpg","#2":"0/4/55182-9420-76638-1-young-justice.jpg","#1":"0/4/74546-9420-76637-1-young-justice.jpg"},
    "wg-yjsf":{"#1":"6/60408/1148017-p00001.jpg"},
    "wg-v1":{"#6":"0/6535/611722-wondergirl6.jpg","#5":"0/40/275929-19135-121287-1-wonder-girl.jpg","#4":"0/40/263034-19135-120443-1-wonder-girl.jpg","#3":"0/40/232067-19135-117966-1-wonder-girl.jpg","#2":"0/40/207173-19135-115424-1-wonder-girl.jpg","#1":"0/787/192932-19135-114437-1-wonder-girl.jpg"},
    "wg-v2":{"#1":"6/66303/1612929-ww1.jpeg"},
    "wg-v3":{"#7":"11/110017/9338138-wwww.jpg","#6":"11/110017/9338140-wwww.jpg","#5":"11/110017/8269422-wwww.jpg","#4":"6/67663/8217502-04.jpg","#3":"6/67663/8128607-03.jpg","#2":"6/67663/8055059-02.jpg","#1":"6/67663/7973709-01.jpg"},
    "wg-toa":{"#2":"11159/111591490/8458869-1bafd0cd687da3d91b7b69a954938b35.jpg","#1":"6/67663/8425279-4034855710-20742.jpg"},
    "wg-ann":{"#1":"11144/111442876/8638012-ergergq.jpg"}
};
const WONDERGIRL_PORTADAS = {};
Object.keys(WONDERGIRL_PORTADAS_REL).forEach(v => { WONDERGIRL_PORTADAS[v] = {}; Object.keys(WONDERGIRL_PORTADAS_REL[v]).forEach(k => { WONDERGIRL_PORTADAS[v][k] = _CLWG + WONDERGIRL_PORTADAS_REL[v][k]; }); });
const WONDERGIRL_SERIES = [
    { vol: "wg-dt", nombre: "Wonder Woman: Donna Troy", anios: "1998", era: "post-crisis", rangos: [[1, 1]], soloNombre: true, verificado: true },
    { vol: "wg-yjs", nombre: "Young Justice: The Secret", anios: "1998", era: "post-crisis", rangos: [[1, 1]], soloNombre: true, verificado: true },
    { vol: "wg-yj", nombre: "Young Justice Vol. 1", anios: "1998-2003", era: "post-crisis", rangos: [[1, 55]], extras: ["#1,000,000"], verificado: true },
    { vol: "wg-yjsf", nombre: "Young Justice Secret Files", anios: "1999", era: "post-crisis", rangos: [[1, 1]], soloNombre: true, verificado: true },
    { vol: "wg-v1", nombre: "Wonder Girl Vol. 1", anios: "2007-2008", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "wg-v2", nombre: "Wonder Girl Vol. 2", anios: "2011", era: "post-crisis", rangos: [[1, 1]], soloNombre: true, verificado: true },
    { vol: "wg-v3", nombre: "Wonder Girl Vol. 3", anios: "2021-2022", era: "infinite-frontier", rangos: [[1, 7]], soloNombre: true, verificado: true },
    { vol: "wg-toa", nombre: "Trial of the Amazons: Wonder Girl", anios: "2022", era: "infinite-frontier", rangos: [[1, 2]], soloNombre: true, verificado: true },
    { vol: "wg-ann", nombre: "Wonder Girl 2022 Annual", anios: "2022", era: "infinite-frontier", rangos: [[1, 1]], soloNombre: true, verificado: true }
];
WONDERGIRL_SERIES.forEach(s => { s.portadas = WONDERGIRL_PORTADAS[s.vol]; });
const WONDERGIRL_ENTRADAS = construirEntradasRun(WONDERGIRL_SERIES, "wonder-girl-run-usa");
poblarBotonesVolumenRun("wonder-girl-run-usa", WONDERGIRL_SERIES);
