// ============================================================
// ENEMY ACE (HANS VON HAMMER, JOE KUBERT / ROBERT KANIGHER) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "ea-"; constantes: ENEMY_ACE_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Enemy Ace no tenía ninguna serie cargada (0 menciones).
// Cargado (numeración y portadas = Comic Vine, personaje 4005-24090; volúmenes 1770 (Showcase), 1543 (Star Spangled War Stories), 2888, 21549, 31534, 37315, 6846), orden de publicación:
//   Showcase #57-58 (1965, debut en serie propia); Star Spangled War Stories #138-150 (1968-70, Enemy Ace protagoniza la serie);
//   Men of War (1977-80) #1-26 (Gravedigger con Enemy Ace como coprotagonista/secundario); Enemy Ace Special (1990) y Enemy Ace: War Idyll (1990, George Pratt);
//   Enemy Ace: War in Heaven (2001) #1-2 (Joe Kubert); The War That Time Forgot (2008-09) #1-12 (Enemy Ace entre los protagonistas).
// Era: hasta 1980 = pre-crisis; 1990 en adelante = post-crisis (criterio de los demás runs).
// Sin cargar: Our Army at War #151 (debut, ya cargado en el run de Sgt. Rock: #83-301); Star Spangled War Stories #151-204 (ya en el run de Unknown Soldier);
//   tomos (Showcase Presents: Enemy Ace, Enemy Ace Archives, Enemy Ace: War in Heaven 2003, Joe Kubert Enemy Ace Artist's Edition), ediciones italianas (Play Press), y apariciones invitadas
//   (Unknown Soldier, Batman: The Brave and the Bold, Zero Hour 30th Anniversary, Justice League of America, etc.: quedan en esos runs).
// verificado:false: Men of War (1977): Comic Vine solo etiqueta a Enemy Ace en 11 de los 26 números y no pude confirmar en cuáles es parte central de la historia; se carga la serie completa (#1-26).
// Alias: no se usan; todas las series van soloNombre.
// ============================================================
const _CLEA = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _eaMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLEA + p.slice(i + 1); }); return o; };
const ENEMY_ACE_PORTADAS = {
    "ea-sc": _eaMapa("57,0/4/7185-1770-7876-1-showcase.jpg;58,0/4/7291-1770-8013-1-showcase.jpg"),
    "ea-ss": _eaMapa("138,6/67581/1286452-star_spangled_war_stories__138___page_1.jpg;139,6/67581/1286453-star_spangled_war_stories__139___page_1.jpg;140,6/67581/1286454-star_spangled_war_stories__140___page_1.jpg;141,6/67581/1286455-star_spangled_war_stories__141___page_1.jpg;142,6/67581/1287414-8361_star_spangled_war_stories__142___page_1.jpg;143,0/4/9076-1543-10027-1-star-spangled-war-st.jpg;144,0/4/9173-1543-10133-1-star-spangled-war-st.jpg;145,0/4/9278-1543-10244-1-star-spangled-war-st.jpg;146,0/4/9369-1543-10341-1-star-spangled-war-st.jpg;147,0/4/9465-1543-10441-1-star-spangled-war-st.jpg;148,0/4/9572-1543-10554-1-star-spangled-war-st.jpg;149,0/4/9662-1543-10655-1-star-spangled-war-st.jpg;150,0/4/9748-1543-10742-1-star-spangled-war-st.jpg"),
    "ea-mw": _eaMapa("1,0/4/15840-2888-17652-1-men-of-war.jpg;2,0/4/15924-2888-17745-1-men-of-war.jpg;3,0/4/16096-2888-17933-1-men-of-war.jpg;4,0/4/16273-2888-18140-1-men-of-war.jpg;5,0/4/16421-2888-18301-1-men-of-war.jpg;6,0/4/16576-2888-18471-1-men-of-war.jpg;7,0/4/16724-2888-18634-1-men-of-war.jpg;8,0/4/16792-2888-18709-1-men-of-war.jpg;9,0/4/16868-2888-18792-1-men-of-war.jpg;10,0/4/17005-2888-18942-1-men-of-war.jpg;11,0/4/17070-2888-19017-1-men-of-war.jpg;12,0/4/17165-2888-19168-1-men-of-war.jpg;13,14/148518/4064111-99045_20070714054837_large.jpg;14,0/4/17294-2888-19343-1-men-of-war.jpg;15,0/4/17356-2888-19411-1-men-of-war.jpg;16,0/4/17421-2888-19484-1-men-of-war.jpg;17,0/4/17487-2888-19557-1-men-of-war.jpg;18,0/4/17544-2888-19620-1-men-of-war.jpg;19,0/4/17602-2888-19683-1-men-of-war.jpg;20,0/4/17670-2888-19755-1-men-of-war.jpg;21,0/4/17730-2888-19821-1-men-of-war.jpg;22,0/4/17799-2888-19897-1-men-of-war.jpg;23,0/4/17856-2888-19960-1-men-of-war.jpg;24,0/4/17942-2888-20076-1-men-of-war.jpg;25,0/4/18001-2888-20141-1-men-of-war.jpg;26,0/4/18069-2888-20219-1-men-of-war.jpg"),
    "ea-sp": _eaMapa("1,5/51078/1125552-ene1.jpeg"),
    "ea-wi": _eaMapa("1,6/67663/1918995-01.jpg"),
    "ea-wh": _eaMapa("1,0/4/42813-6846-48945-1-enemy-ace-war-in-he.jpg;2,0/4/42814-6846-48946-1-enemy-ace-war-in-he.jpg"),
    "ea-tf": _eaMapa("1,0/574/386795-21549-130161-1-the-war-that-time-fo.jpg;2,0/9116/779036-2.jpg;3,0/574/467966-wtf_03.jpg;4,0/574/490332-war_04.jpg;5,0/9241/528809-0000.jpg;6,0/574/606906-twttf6p01.jpg;7,0/574/626925-war_07.jpg;8,0/574/677444-war_08.jpg;9,0/574/708726-war_09.jpg;10,0/9116/721085-10.jpg;11,0/9116/746751-11.jpg;12,0/574/778807-tw_12.jpg")
};
const ENEMY_ACE_SERIES = [
    { vol: "ea-sc", nombre: "Showcase", anios: "1965", era: "pre-crisis", numeros: [57, 58], soloNombre: true, verificado: true },
    { vol: "ea-ss", nombre: "Star Spangled War Stories (Enemy Ace)", anios: "1968-1970", era: "pre-crisis", rangos: [[138, 150]], soloNombre: true, verificado: true },
    { vol: "ea-mw", nombre: "Men of War (1977)", anios: "1977-1980", era: "pre-crisis", rangos: [[1, 26]], soloNombre: true, verificado: false },
    { vol: "ea-sp", nombre: "Enemy Ace Special", anios: "1990", era: "post-crisis", numeros: [1], soloNombre: true, verificado: true },
    { vol: "ea-wi", nombre: "Enemy Ace: War Idyll", anios: "1990", era: "post-crisis", numeros: [1], soloNombre: true, verificado: true },
    { vol: "ea-wh", nombre: "Enemy Ace: War in Heaven", anios: "2001", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, verificado: true },
    { vol: "ea-tf", nombre: "The War That Time Forgot (2008)", anios: "2008-2009", era: "post-crisis", rangos: [[1, 12]], soloNombre: true, verificado: true }
];
ENEMY_ACE_SERIES.forEach(s => { s.portadas = ENEMY_ACE_PORTADAS[s.vol]; });
const ENEMY_ACE_ENTRADAS = construirEntradasRun(ENEMY_ACE_SERIES, "enemy-ace-run-usa");
poblarBotonesVolumenRun("enemy-ace-run-usa", ENEMY_ACE_SERIES);
