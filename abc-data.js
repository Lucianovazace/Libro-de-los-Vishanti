// ============================================================
// AMERICA'S BEST COMICS (ALAN MOORE, WILDSTORM / DC) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "abc-"; constantes: ABC_*, _CLABC.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Tom Strong, Promethea, Top 10, Tomorrow Stories, Greyshirt, Smax y Terra Obscura tenían 0 menciones.
// Toda la lista de personajes sugerida ya tenía run propio salvo Black Canary, cuyas series solistas ya están cargadas en birds-of-prey-data.js (Vol. 1-4, Ignite, Best of the Best) y green-arrow-data.js
// (Green Arrow/Black Canary) y Black Canary and Zatanna: Bloodspell en eventos-dc-data.js: quedaba sin material propio, así que se tomó otra serie/sello de DC: America's Best Comics.
// Numeración, fechas y portadas = Comic Vine (volúmenes 6566, 6568, 6567, 9147, 25076, 9493, 18029, 11144, 11143, 11145, 18032, 18031, 22005, 18252, 22002, 22003, 22006, 23223, 26057, 33669, 65918).
// Era: 1999-2011 = post-crisis (ABC se publicó bajo WildStorm, fuera de la continuidad principal); Planet of Peril (2013-14) = nuevos-52.
// Sin cargar: tomos y ediciones (Tom Strong Books 1-6, Absolute Promethea, Absolute Top 10, Promethea Covers Book, Deluxe Editions, Tom Strong and the Planet of Peril TPB, Terra Obscura: S.M.A.S.H. of Two Worlds,
//   America's Best Comics TPB 2004, Top 10: Beyond the Farthest Precinct TPB 2006), Tomorrow Stories Book One/Two, ABC Preview (Wizard 1999), Tom Strong #? en The Terrifics (2019, solo tomo),
//   Planetary (WildStorm, fuera de ABC), Cobweb/Splash Brannigan sueltos y ediciones extranjeras.
// verificado:false: los cuatro ABC A-Z (portadas y fechas de Comic Vine, sin segunda fuente) y Top 10: The Forty-Niners (novela gráfica: CV la lista como número único).
// ============================================================
const _CLABC = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _abcMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLABC + p.slice(i + 1).replace(/^\//, ""); }); return o; };
const ABC_PORTADAS = {
    "abc-ts": _abcMapa("1,6/67663/2207737-01.jpg;2,6/67663/2207739-02.jpg;3,6/67663/2207740-03.jpg;4,6/67663/2207741-04.jpg;5,6/67663/2207742-05.jpg;6,6/67663/2207744-06.jpg;7,6/67663/2207745-07.jpg;8,6/67663/2207746-08.jpg;9,6/67663/2207747-09.jpg;10,6/67663/2207748-10.jpg;11,6/67663/2207751-11.jpg;12,6/67663/2207752-12.jpg;13,6/67663/2207753-13.jpg;14,6/67663/2207754-14.jpg;15,6/67663/2207755-15.jpg;16,6/67663/2207762-16.jpg;17,6/67663/2207763-17.jpg;18,6/67663/2207764-18.jpg;19,6/67663/2207766-19.jpg;20,6/67663/2207767-20.jpg;21,6/67663/2207772-21.jpg;22,6/67663/2207773-22.jpg;23,6/67663/2207774-23.jpg;24,6/67663/2207775-24.jpg;25,6/67663/2207776-25.jpg;26,6/67663/2207777-26.jpg;27,6/67663/2207778-27.jpg;28,6/67663/2207779-28.jpg;29,6/67663/2207780-29.jpg;30,6/67663/2207781-30.jpg;31,6/67663/2207782-31.jpg;32,6/67663/2207783-32.jpg;33,6/67663/2207784-33.jpg;34,6/67663/2207785-34.jpg;35,6/67663/2207786-35.jpg;36,6/67663/2207787-36.jpg"),
    "abc-pro": _abcMapa("1,0/4/41493-6568-46883-1-promethea.jpg;2,0/4/41494-6568-46884-1-promethea.jpg;3,0/4/41495-6568-46885-1-promethea.jpg;4,0/4/41496-6568-46886-1-promethea.jpg;5,0/4/41497-6568-46887-1-promethea.jpg;6,0/4/41498-6568-46888-1-promethea.jpg;7,0/4/41499-6568-46889-1-promethea.jpg;8,0/4/41500-6568-46890-1-promethea.jpg;9,0/4/41501-6568-46891-1-promethea.jpg;10,0/4/41502-6568-46892-1-promethea.jpg;11,0/4/41503-6568-46893-1-promethea.jpg;12,0/4/41504-6568-46894-1-promethea.jpg;13,0/787/83334-6568-80600-1-promethea.jpg;14,0/787/83335-6568-80601-1-promethea.jpg;15,0/787/83336-6568-80602-1-promethea.jpg;16,0/4/74991-6568-80603-1-promethea.jpg;17,0/4/74992-6568-80604-1-promethea.jpg;18,0/4/74993-6568-80605-1-promethea.jpg;19,0/4/74994-6568-80606-1-promethea.jpg;20,0/4/74995-6568-80607-1-promethea.jpg;21,0/4/74996-6568-80608-1-promethea.jpg;22,0/787/83349-6568-105581-1-promethea.jpg;23,0/787/83339-6568-105571-1-promethea.gif;24,0/787/83340-6568-105572-1-promethea.gif;25,0/787/83341-6568-105573-1-promethea.jpg;26,0/9116/1125720-26.jpg;27,0/787/83343-6568-105575-1-promethea.jpg;28,0/787/83344-6568-105576-1-promethea.gif;29,0/787/83345-6568-105577-1-promethea.gif;30,0/787/83346-6568-105578-1-promethea.gif;31,0/787/83347-6568-105579-1-promethea.gif;32,0/9116/1125721-32.jpg"),
    "abc-top": _abcMapa("1,4/47318/1242286-top10_1.jpg;2,1/15776/8336221-top10-2.jpg;3,1/15776/8336222-top10-3.jpg;4,1/15776/8336224-top10-4.jpg;5,1/15776/8336226-top10-5.jpg;6,1/15776/8336227-top10-6.jpg;7,1/15776/8336230-top10-7.jpg;8,1/15776/8336231-top10-8.jpg;9,1/15776/8336233-top10-9.jpg;10,1/15776/8336234-top10-10.jpg;11,1/15776/8336235-top10-11.jpg;12,1/15776/8336238-top10-12.jpg"),
    "abc-tms": _abcMapa("1,0/4/51910-9147-69326-1-tomorrow-stories.jpg;2,0/4/51911-9147-69327-1-tomorrow-stories.jpg;3,0/4/51912-9147-69328-1-tomorrow-stories.jpg;4,0/4/51913-9147-69329-1-tomorrow-stories.jpg;5,0/4/51914-9147-69330-1-tomorrow-stories.jpg;6,0/4/51915-9147-69331-1-tomorrow-stories.jpg;7,0/787/97747-9147-106869-1-tomorrow-stories.jpg;8,0/4/51916-9147-69332-1-tomorrow-stories.jpg;9,0/4/51917-9147-69333-1-tomorrow-stories.jpg;10,0/4/51918-9147-69334-1-tomorrow-stories.jpg;11,0/4/51919-9147-69335-1-tomorrow-stories.jpg;12,0/4/51920-9147-69336-1-tomorrow-stories.jpg"),
    "abc-tmss": _abcMapa("1,0/787/98189-18252-106889-1-tomorrow-stories-spe.jpg;2,0/787/98282-18252-106891-1-tomorrow-stories-spe.jpg"),
    "abc-sp": _abcMapa("1,6/67663/2549105-01.jpg"),
    "abc-grey": _abcMapa("1,0/4/56060-9493-78178-1-greyshirt-indigo-su.jpg;2,0/4/56061-9493-78179-1-greyshirt-indigo-su.jpg;3,0/4/74790-9493-78180-1-greyshirt-indigo-su.jpg;4,0/4/74791-9493-78181-1-greyshirt-indigo-su.jpg;5,0/4/74792-9493-78182-1-greyshirt-indigo-su.jpg;6,0/4/74793-9493-78183-1-greyshirt-indigo-su.jpg"),
    "abc-ttt": _abcMapa("1,6/67663/2207790-01.jpg;2,6/67663/2207791-02.jpg;3,6/67663/2207792-03.jpg;4,6/67663/2207793-04.jpg;5,6/67663/2207794-05.jpg;6,6/67663/2207795-06.jpg;7,6/67663/2207796-07.jpg;8,6/67663/2207798-08.jpg;9,6/67663/2207799-09.jpg;10,6/67663/2207800-10.jpg;11,6/67663/2207801-11.jpg;12,6/67663/2207802-12.jpg"),
    "abc-smax": _abcMapa("1,0/4/64676-11143-97673-1-smax.jpg;2,0/4/64677-11143-97674-1-smax.jpg;3,0/4/64678-11143-97675-1-smax.jpg;4,0/4/64679-11143-97676-1-smax.jpg;5,0/4/64680-11143-97677-1-smax.jpg"),
    "abc-to1": _abcMapa("1,6/67663/2207700-01.jpg;2,6/67663/2207701-02.jpg;3,6/67663/2207702-03.jpg;4,6/67663/2207704-04.jpg;5,6/67663/2207703-05.jpg;6,6/67663/2207705-06.jpg"),
    "abc-to2": _abcMapa("1,6/67663/2207710-01.jpg;2,6/67663/2207711-02.jpg;3,6/67663/2207712-03.jpg;4,6/67663/2207713-04.jpg;5,6/67663/2207714-05.jpg;6,6/67663/2207715-06.jpg"),
    "abc-fn": _abcMapa("1,0/787/83367-18032-105590-1-top-10-the-forty-ni.jpg"),
    "abc-bfp": _abcMapa("1,0/787/83366-18031-105589-1-top-10-beyond-the-f.jpg;2,0/787/83481-18031-105618-1-top-10-beyond-the-f.jpg;3,0/787/83486-18031-105619-1-top-10-beyond-the-f.jpg;4,0/787/83487-18031-105620-1-top-10-beyond-the-f.jpg;5,0/787/83488-18031-105621-1-top-10-beyond-the-f.jpg"),
    "abc-az1": _abcMapa("1,1/11307/442146-abc_a_z_tom_strong___jack_b_quick_1_00.jpg"),
    "abc-az2": _abcMapa("1,1/11307/442156-abc_a_z_top_10___teams_1_00.jpg"),
    "abc-az3": _abcMapa("1,1/11307/442072-abc_a_z_greyshirt_and_cobweb_1_00.jpg"),
    "abc-az4": _abcMapa("1,1/11307/442142-abc_a_z_terra_obscura_and_splash_brannigan_1_00.jpg"),
    "abc-s2": _abcMapa("1,1/15776/2215161-tts2_1a.jpg;2,0/574/611110-tt_02.jpg;3,0/574/664653-t10_03.jpg;4,0/574/752039-t10_04.jpg"),
    "abc-s2sp": _abcMapa("1,0/9116/746919-1.jpg"),
    "abc-rod": _abcMapa("1,0/9116/1259829-1.jpg;2,3/38919/1293661-tom_strong_and_the_robots_of_doom_2.jpg;3,0/9116/1326364-untitled.png;4,3/38919/1375798-tom_strong_and_the_robots_of_doom_4.jpg;5,0/9116/1440185-5.jpg;6,0/9116/1487443-0tomstrongrobotsdoom6.jpg"),
    "abc-pop": _abcMapa("1,6/67663/3207824-01a.jpg;2,6/67663/3270725-02.jpg;3,6/67663/3331090-03.jpg;4,6/67663/3396503-04.jpg;5,6/67663/3471005-05.jpg;6,6/67663/3538665-06.jpg")
};
const ABC_PC = "post-crisis", ABC_N52 = "nuevos-52";
const ABC_SERIES = [
    { vol: "abc-ts", nombre: "Tom Strong (1999)", anios: "1999-2006", era: ABC_PC, rangos: [[1, 36]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-pro", nombre: "Promethea (1999)", anios: "1999-2005", era: ABC_PC, rangos: [[1, 32]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-top", nombre: "Top 10 (1999)", anios: "1999-2001", era: ABC_PC, rangos: [[1, 12]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-tms", nombre: "Tomorrow Stories (1999)", anios: "1999-2002", era: ABC_PC, rangos: [[1, 12]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-sp", nombre: "America's Best Comics Special (2001)", anios: "2001", era: ABC_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-grey", nombre: "Greyshirt: Indigo Sunset", anios: "2001-2002", era: ABC_PC, rangos: [[1, 6]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-ttt", nombre: "Tom Strong's Terrific Tales", anios: "2002-2005", era: ABC_PC, rangos: [[1, 12]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-to1", nombre: "Terra Obscura (2003)", anios: "2003-2004", era: ABC_PC, rangos: [[1, 6]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-smax", nombre: "Smax", anios: "2003-2004", era: ABC_PC, rangos: [[1, 5]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-to2", nombre: "Terra Obscura Vol. 2 (2004)", anios: "2004-2005", era: ABC_PC, rangos: [[1, 6]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-fn", nombre: "Top 10: The Forty-Niners", anios: "2005", era: ABC_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: false },
    { vol: "abc-bfp", nombre: "Top 10: Beyond the Farthest Precinct", anios: "2005-2006", era: ABC_PC, rangos: [[1, 5]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-az1", nombre: "ABC A-Z: Tom Strong & Jack B. Quick", anios: "2005", era: ABC_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: false },
    { vol: "abc-tmss", nombre: "Tomorrow Stories Special", anios: "2006", era: ABC_PC, rangos: [[1, 2]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-az3", nombre: "ABC A-Z: Greyshirt & Cobweb", anios: "2006", era: ABC_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: false },
    { vol: "abc-az4", nombre: "ABC A-Z: Terra Obscura & Splash Brannigan", anios: "2006", era: ABC_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: false },
    { vol: "abc-az2", nombre: "ABC A-Z: Top 10 & Teams", anios: "2006", era: ABC_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: false },
    { vol: "abc-s2", nombre: "Top 10: Season Two", anios: "2008-2009", era: ABC_PC, rangos: [[1, 4]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-s2sp", nombre: "Top 10: Season Two Special", anios: "2009", era: ABC_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-rod", nombre: "Tom Strong and the Robots of Doom", anios: "2010-2011", era: ABC_PC, rangos: [[1, 6]], soloNombre: true, estricto: true, verificado: true },
    { vol: "abc-pop", nombre: "Tom Strong and the Planet of Peril", anios: "2013-2014", era: ABC_N52, rangos: [[1, 6]], soloNombre: true, estricto: true, verificado: true }
];
ABC_SERIES.forEach(s => { s.portadas = ABC_PORTADAS[s.vol]; });
const ABC_ENTRADAS = construirEntradasRun(ABC_SERIES, "abc-run-usa");
poblarBotonesVolumenRun("abc-run-usa", ABC_SERIES);
