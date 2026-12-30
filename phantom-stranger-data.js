// ============================================================
// THE PHANTOM STRANGER - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "ps-"; constantes: PHANTOM_STRANGER_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: el Extraño Fantasma no tenía run propio.
//   Ya cargado en otros runs (no se repite): Phantom Stranger Vol. 4 #0-22 (2012-14) en eventos-dc-data.js; The Brave and the Bold (Batman team-ups) #89 en batman-data.js.
// Cargado (numeración y portadas = Comic Vine, personaje 4005-3298; volúmenes 1473, 2437, 3804, 21142, 26795, 76716 y Showcase 1770), orden de publicación:
//   Vol. 1 (1952-53) #1-6; Showcase #80 (1969, regreso del personaje); Vol. 2 (1969-76) #1-41; Vol. 3 (1987-88) #1-4 (Mignola);
//   Vertigo Visions: Phantom Stranger (1993); Batman/Phantom Stranger (1997); Trinity of Sin: The Phantom Stranger: Futures End (2014).
// Era: hasta 1980 = pre-crisis; 1987-1997 = post-crisis; 2014 = nuevos-52 (criterio de los demás runs).
// Alias: "Phantom Stranger Vol. 2/3" para los Contiene de tomos; el Vol. 3 sincroniza con "Universo DC por Mike Mignola" (The Phantom Stranger Vol. 3 #1-4).
// Sin cargar: Vol. 2 #42 de Comic Vine ("Deadman Walking", 2010: es un recopilatorio, no un número de 1976), Showcase Presents: Phantom Stranger #1-2 (TPB),
//   The Phantom Stranger: A Stranger Among Us, Breach of Faith y The Crack in Creation (tomos digitales/TPB), ediciones alemanas (Panini), apariciones invitadas
//   (Justice League Dark, Spectre, Trinity of Sin: Pandora, Brave and the Bold, etc.: quedan en esos runs).
// ============================================================
const _CLPS = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _psMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLPS + p.slice(i + 1); }); return o; };
const PHANTOM_STRANGER_PORTADAS = {
    "ps-v1": _psMapa("1,0/9116/1962891-1.jpg;2,0/9116/1962893-2.jpg;3,0/4/104-1473-109-1-phantom-stranger-th.jpg;4,0/4/237-1473-251-1-phantom-stranger-th.jpg;5,0/4/348-1473-373-1-phantom-stranger-th.jpg;6,0/4/478-1473-509-1-phantom-stranger-th.jpg"),
    "ps-sc": _psMapa("80,0/4/9075-1770-10026-1-showcase.jpg"),
    "ps-v2": _psMapa("1,0/4/9224-2437-10187-1-phantom-stranger-th.jpg;2,0/4/9324-2437-10293-1-phantom-stranger-th.jpg;3,0/4/9413-2437-10386-1-phantom-stranger-th.jpg;4,0/4/9517-2437-10496-1-phantom-stranger-th.jpg;5,0/4/9614-2437-10606-1-phantom-stranger-th.jpg;6,0/4/9704-2437-10698-1-phantom-stranger-th.jpg;7,0/4/9792-2437-10787-1-phantom-stranger-th.jpg;8,0/4/9885-2437-10885-1-phantom-stranger-th.jpg;9,0/4/9982-2437-10990-1-phantom-stranger-th.jpg;10,0/4/10071-2437-11086-1-phantom-stranger-th.jpg;11,0/4/10172-2437-11201-1-phantom-stranger-th.jpg;12,0/4/10273-2437-11311-1-phantom-stranger-th.jpg;13,0/4/10368-2437-11413-1-phantom-stranger-th.jpg;14,0/4/10462-2437-11522-1-phantom-stranger-th.jpg;15,0/4/10573-2437-11645-1-phantom-stranger-th.jpg;16,0/4/10678-2437-11762-1-phantom-stranger-th.jpg;17,0/4/10796-2437-11900-1-phantom-stranger-th.jpg;18,0/4/10909-2437-12036-1-phantom-stranger-th.jpg;19,0/4/11010-2437-12169-1-phantom-stranger-th.jpg;20,0/4/11120-2437-12311-1-phantom-stranger-th.jpg;21,0/4/11239-2437-12460-1-phantom-stranger-th.jpg;22,0/4/11374-2437-12626-1-phantom-stranger-th.jpg;23,0/4/11514-2437-12804-1-phantom-stranger-th.jpg;24,0/4/11659-2437-12981-1-phantom-stranger-th.jpg;25,0/4/11864-2437-13249-1-phantom-stranger-th.jpg;26,0/4/12025-2437-13453-1-phantom-stranger-th.jpg;27,0/4/12193-2437-13661-1-phantom-stranger-th.jpg;28,0/4/12364-2437-13859-1-phantom-stranger-th.jpg;29,0/4/12509-2437-14038-1-phantom-stranger-th.jpg;30,0/4/12631-2437-14174-1-phantom-stranger-th.jpg;31,0/4/12754-2437-14315-1-phantom-stranger-th.jpg;32,0/4/12896-2437-14467-1-phantom-stranger-th.jpg;33,0/4/13057-2437-14639-1-phantom-stranger-th.jpg;34,0/4/13215-2437-14812-1-phantom-stranger-th.jpg;35,0/4/13401-2437-15034-1-phantom-stranger-th.jpg;36,2/25579/511468-1903_4_36.jpg;37,0/4/13593-2437-15239-1-phantom-stranger-th.jpg;38,0/4/13784-2437-15445-1-phantom-stranger-th.jpg;39,0/4/13973-2437-15646-1-phantom-stranger-th.jpg;40,0/4/14155-2437-15839-1-phantom-stranger-th.jpg;41,0/4/14354-2437-16056-1-phantom-stranger-th.jpg"),
    "ps-v3": _psMapa("1,11112/111120209/4776883-ccf%20ps%20%231%2008302015.jpg;2,11112/111120209/4776894-ccf%20ps%20%232%2008302015.jpg;3,11112/111120209/4776899-ccf%20ps%20%233%2008302015.jpg;4,11112/111120209/4776908-ccf%20ps%20%234%2008302015.jpg"),
    "ps-vv": _psMapa("1,11/118064/3814710-vertigovisions-phantomstranger.jpg"),
    "ps-bp": _psMapa("1,1/19859/845741-52597_20060806163708_large.jpg"),
    "ps-fe": _psMapa("1,6/66303/4070750-phantom%20stranger.jpg")
};
const PHANTOM_STRANGER_SERIES = [
    { vol: "ps-v1", nombre: "The Phantom Stranger Vol. 1", anios: "1952-1953", era: "pre-crisis", rangos: [[1, 6]], soloNombre: true, alias: ["Phantom Stranger Vol. 1"], verificado: true },
    { vol: "ps-sc", nombre: "Showcase", anios: "1969", era: "pre-crisis", numeros: [80], soloNombre: true, verificado: true },
    { vol: "ps-v2", nombre: "The Phantom Stranger Vol. 2", anios: "1969-1976", era: "pre-crisis", rangos: [[1, 41]], soloNombre: true, alias: ["Phantom Stranger Vol. 2"], verificado: true },
    { vol: "ps-v3", nombre: "The Phantom Stranger Vol. 3", anios: "1987-1988", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, alias: ["Phantom Stranger Vol. 3"], verificado: true },
    { vol: "ps-vv", nombre: "Vertigo Visions: Phantom Stranger", anios: "1993", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "ps-bp", nombre: "Batman/Phantom Stranger", anios: "1997", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "ps-fe", nombre: "Trinity of Sin: The Phantom Stranger: Futures End", anios: "2014", era: "nuevos-52", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true }
];
PHANTOM_STRANGER_SERIES.forEach(s => { s.portadas = PHANTOM_STRANGER_PORTADAS[s.vol]; });
const PHANTOM_STRANGER_ENTRADAS = construirEntradasRun(PHANTOM_STRANGER_SERIES, "phantom-stranger-run-usa");
poblarBotonesVolumenRun("phantom-stranger-run-usa", PHANTOM_STRANGER_SERIES);
