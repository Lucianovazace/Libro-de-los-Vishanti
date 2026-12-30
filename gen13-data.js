// ============================================================
// GEN13 (WILDSTORM / DC) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "gn-"; constantes: GEN13_*, _CLGN.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Gen13 no tenía ninguna serie cargada (0 menciones)
// y ningún Contiene de RECOPILA_DC cita estas series. Toda la lista de personajes sugerida ya tenía run propio, por eso se eligió Gen13.
// Numeración y portadas = Comic Vine (volúmenes 18921, 5667, 26374, 18560, 5870 y one-shots/minis de Image y WildStorm), orden de publicación:
//   Gen13 (1994, Image) #0-5; Gen13 Rave (1995); Gen13 (1995) #-1 y #1-77; Gen13 Bootleg (1996) #1-20; Ordinary Heroes #1-2; Gen13/Generation X;
//   Yearbook '97; Interactive #1-3; Gen13/Monkeyman & O'Brien #1-2; Bootleg Annual; Magical Drama Queen Roxy #1-3; Grunge: The Movie; Grunge Saves the World;
//   Wild Times: Gen13; Divine Intervention/Gen13; Superman/Gen13 #1-3; Medicine Song; Gen13 (2002) #0-16; Gen13 (2006) #1-39.
// Era: 1994-2011 = post-crisis (WildStorm, fuera de la continuidad principal de DC pero editorial DC desde 1999).
// Sin cargar: tomos (Gen13: Starting Over, Meanwhile, World's End, Interactive Plus: TPB), ediciones extranjeras (Panini, Splitter, JuniorPress, Planeta),
//   Wildstorm Fine Arts: Spotlight on Gen13 (promo), #13B/#13C de Gen13 (1995) (variantes: se usa la tapa 13A), apariciones en Stormwatch, WildC.A.T.s y otros runs.
// verificado:false: ninguna (numeración y años confirmados en Comic Vine; Whakoom no probado).
// ============================================================
const _CLGN = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _gnMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLGN + p.slice(i + 1).replace(/^\//, ""); }); return o; };
const GEN13_PORTADAS = {
    "gn-94": _gnMapa("0,/6/67663/2787072-00.jpg;1,/11112/111121457/5772020-gen%2013%20v1994%20%231%20%281994_2%29%20-%20page%201.jpg;2,/0/1812/157169-18921-111908-1-gen-13.jpg;3,/11112/111121457/5772040-gen%2013%20v1994%20%233%20-%20payback%21%20%281994_4%29%20-%20page%201.jpg;4,/1/15776/9934672-gen13-4.jpg;5,/0/1812/157174-18921-111911-1-gen-13.jpg"),
    "gn-95": _gnMapa("-1,/1/15776/8634914-gen13-1.jpg;1,/5/56044/2352034-gen_13__1995_2nd_series__01a.jpeg;2,/1/11307/294305-5667-122162-1-gen-13.jpg;3,/5/56044/2352035-gen_13__1995_2nd_series__03.jpeg;4,/5/56044/2352036-gen_13__1995_2nd_series__04.jpeg;5,/11/118064/4566248-gen13-5.jpg;6,/5/56044/2352037-gen_13__1995_2nd_series__06.jpeg;7,/5/56044/2352039-gen_13__1995_2nd_series__07.jpeg;8,/11/118064/4566252-gen13-8.jpg;9,/5/56044/2380311-gen_13__1995_2nd_series__09.jpeg;10,/6/67663/2787075-10.jpg;11,/6/67663/2787074-11.jpg;12,/5/56044/2352042-gen_13__1995_2nd_series__12.jpeg;13,/5/56044/2352043-gen_13__1995_2nd_series__13a.jpeg;14,/6/67663/2787076-14.jpg;15,/3/39583/797313-gen13v2n15.jpg;16,/0/4/38533-5667-43295-1-gen-13.jpg;17,/6/67663/2787079-17.jpg;18,/6/67663/2787078-18.jpg;19,/6/67663/2787082-19.jpg;20,/6/67663/2787083-20.jpg;21,/6/67663/2787080-21.jpg;22,/6/67663/2787084-22.jpg;23,/6/67663/2787085-23.jpg;24,/6/67663/2787088-24.jpg;25,/5/56044/2352046-gen_13__1995_2nd_series__25a.jpeg;26,/6/67663/2787086-26.jpg;27,/6/67663/2787089-27.jpg;28,/3/39583/798690-gen13v2n28.jpg;29,/3/39583/798694-gen13v2n29.jpg;30,/6/67663/2787090-30.jpg;31,/6/67663/2787087-31.jpg;32,/6/67663/2787091-32.jpg;33,/6/67663/2787094-33.jpg;34,/6/67663/2787093-34.jpg;35,/6/67663/2787095-35.jpg;36,/6/67663/2787097-36.jpg;37,/6/67663/2787096-37.jpg;38,/6/67663/2787098-38.jpg;39,/6/67663/2787099-39.jpg;40,/0/1812/157306-5667-111944-1-gen-13.jpg;41,/0/1812/157308-5667-111945-1-gen-13.jpg;42,/6/67663/2787101-42.jpg;43,/1/11307/248901-5667-112870-2-gen-13.jpg;44,/0/1812/165749-5667-112869-1-gen-13.jpg;45,/6/67663/2787102-45.jpg;46,/0/1812/165751-5667-112872-1-gen-13.jpg;47,/0/1812/165753-5667-112873-1-gen-13.jpg;48,/0/1812/165754-5667-112874-1-gen-13.jpg;49,/0/1812/165755-5667-112875-1-gen-13.jpg;50,/0/1812/165756-5667-112876-1-gen-13.jpg;51,/6/67663/2787104-51.jpg;52,/6/67663/2787103-52.jpg;53,/1/11307/248904-5667-119093-1-gen-13.jpg;54,/6/67663/2787105-54.jpg;55,/6/67663/2787107-55.jpg;56,/6/67663/2787106-56.jpg;57,/6/67663/2787109-57.jpg;58,/6/67663/2787110-58.jpg;59,/1/15776/9934698-gen13-59.jpg;60,/6/67663/2787108-60.jpg;61,/1/15776/9934664-gen13-61.jpg;62,/6/67663/2787111-62.jpg;63,/6/67663/2787112-63.jpg;64,/6/67663/2787113-64.jpg;65,/1/15776/9934660-gen13-65.jpg;66,/6/67663/2787114-66.jpg;67,/6/67663/2787115-67.jpg;68,/6/67663/2787116-68.jpg;69,/6/67663/2787120-69.jpg;70,/6/67663/2787118-70.jpg;71,/6/67663/2787119-71.jpg;72,/6/67663/2787117-72.jpg;73,/6/67663/2787121-73.jpg;74,/6/67663/2787122-74.jpg;75,/6/67663/2787124-75.jpg;76,/6/67663/2787125-76.jpg;77,/6/67663/2787123-77.jpg"),
    "gn-06": _gnMapa("1,/1/15093/493022-gen13_v4__1_pg00.jpg;2,/1/15776/8619372-gen13-2a.jpg;3,/1/15776/8619373-gen13-3a.jpg;4,/1/15776/8619328-gen13-4a.jpg;5,/1/15776/8619435-gen13-5a.jpg;6,/1/15776/8619547-gen13-6a.jpg;7,/11/117127/2863123-gen_13_vol_4_7_variant_cover.jpg;8,/1/15776/8619591-gen13-8a.jpg;9,/11/117127/2863128-gen_13_vol_4_9_full_cover.jpg;10,/1/15776/8619617-gen-13-10a.jpg;11,/1/15776/8619941-gen13-11a.jpg;12,/1/15776/8620127-gen-13-12a.jpg;13,/1/15093/493014-aa_gen1313_001.jpg;14,/1/15776/8623634-gen13-14a.jpg;15,/1/15776/8623637-gen13-15a.jpg;16,/1/15093/493219-gen13_16_cover.jpg;17,/1/15093/493221-gen13_17_cover.jpg;18,/1/15776/8623730-gen13-18a.jpg;19,/1/15776/8623759-gen13-19a.jpg;20,/1/15776/8623764-gen13-20a.jpg;21,/1/15776/8623991-gen13-21a.jpg;22,/1/15776/8623994-gen13-22a.jpg;23,/1/15776/8624022-gen13-23a.jpg;24,/1/15776/8624027-gen13-24a.jpg;25,/1/15776/8624140-gen13-25a.jpg;26,/1/15776/8638946-gen13-26a.jpg;27,/1/14859/706817-gen_13_027001.jpg;28,/1/15776/8639124-gen13-28a.jpg;29,/0/9116/784796-29.jpg;30,/6/67663/2513068-30.jpg;31,/1/15776/8656233-gen13-31a.jpg;32,/1/15776/8656284-gen13-32a.jpg;33,/1/15776/8656318-gen13-33a.jpg;34,/6/67663/2513069-34.jpg;35,/6/67663/2513070-35.jpg;36,/0/9116/1258425-36.jpg;37,/0/9116/1333543-37.jpg;38,/6/67663/2513071-38.jpg;39,/6/67663/2513072-39.jpg"),
    "gn-02": _gnMapa("0,/5/56044/1816641-gen_13__2002_3rd_series__0b.jpeg;1,/3/39583/797347-gen13v3n1.jpg;2,/4/49173/903259-gen13_v2_02_c01.jpg;3,/0/9116/905178-3.jpg;4,/0/9116/905181-4.jpg;5,/0/9116/905182-5.jpg;6,/0/9116/905188-6.jpg;7,/0/9116/905189-7.jpg;8,/0/9116/905190-8.jpg;9,/0/9116/905191-9.jpg;10,/0/9116/905192-10.jpg;11,/0/9116/905194-11.jpg;12,/0/9116/905197-12.jpg;13,/0/9116/905199-13.jpg;14,/0/9116/905200-14.jpg;15,/0/9116/905202-15.jpg;16,/0/9116/905208-16.jpg"),
    "gn-bt": _gnMapa("1,/0/4/38268-5870-42974-1-gen-13-bootleg.jpg;2,/1/11307/243209-5870-118531-1-gen-13-bootleg.jpg;3,/0/4/61832-5870-94827-1-gen-13-bootleg.jpg;4,/0/4/38602-5870-43374-1-gen-13-bootleg.jpg;5,/0/4/38690-5870-43475-1-gen-13-bootleg.jpg;6,/0/4/38768-5870-43572-1-gen-13-bootleg.jpg;7,/0/4/38859-5870-43676-1-gen-13-bootleg.jpg;8,/0/4/61833-5870-94828-1-gen-13-bootleg.jpg;9,/0/4/61834-5870-94829-1-gen-13-bootleg.jpg;10,/0/4/61835-5870-94830-1-gen-13-bootleg.jpg;11,/0/4/39191-5870-44075-1-gen-13-bootleg.jpg;12,/0/4/39279-5870-44182-1-gen-13-bootleg.jpg;13,/0/4/39366-5870-44290-1-gen-13-bootleg.jpg;14,/0/4/61836-5870-94831-1-gen-13-bootleg.jpg;15,/1/11307/439686-gen13_bootleg_15_00.jpg;16,/1/11307/439687-gen13_bootleg_16_00.jpg;17,/0/4/61837-5870-94832-1-gen-13-bootleg.jpg;18,/0/4/61838-5870-94833-1-gen-13-bootleg.jpg;19,/0/4/61839-5870-94834-1-gen-13-bootleg.jpg;20,/0/4/61840-5870-94835-1-gen-13-bootleg.jpg"),
    "gn-oh": _gnMapa("1,/1/15659/4175758-gen13-ordinary_heroes%231-cover.jpg;2,/1/15659/4175777-gen13-ordinary_heroes%232-cover.jpg"),
    "gn-gx": _gnMapa("1,/1/11307/244209-19767-118711-1-gen-13-generation-x.jpg"),
    "gn-rv": _gnMapa("1,/2/26751/625947-gen1.jpg"),
    "gn-ms": _gnMapa("1,/1/15659/3642462-gen13-medicine_song%231-cover.jpg"),
    "gn-sg": _gnMapa("1,/3/39583/824453-sg1.jpg;2,/3/39583/824507-sg2.jpg;3,/3/39583/824509-sg3.jpg"),
    "gn-mo": _gnMapa("1,/1/15776/9181866-gen13-monkeyman1a.jpg;2,/1/15776/9181878-gen13-monkeyman2a.jpg"),
    "gn-ba": _gnMapa("1,/0/229/556845-1.jpg"),
    "gn-wt": _gnMapa("1,/0/3664/809703-gen.jpg"),
    "gn-y97": _gnMapa("1,/3/39583/915432-gen13year97.jpg"),
    "gn-di": _gnMapa("1,/4/49173/920453-p00001.jpg"),
    "gn-int": _gnMapa("1,/4/49173/920924-p00001.jpg;2,/4/49173/920925-p00001.jpg;3,/4/49173/920926-p00001.jpg"),
    "gn-rx": _gnMapa("1,/0/229/556826-1.jpg;2,/4/48343/922472-roxy2.jpg;3,/4/48343/922477-roxy3.jpg"),
    "gn-gsw": _gnMapa("1,/3/39583/934940-grungesaves.jpg"),
    "gn-gm": _gnMapa("1,/0/229/556849-1.jpg")
};
const GEN13_PC = "post-crisis";
const GEN13_SERIES = [
    { vol: "gn-94", nombre: "Gen13 (1994)", anios: "1994", era: GEN13_PC, rangos: [[0, 5]], soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-rv", nombre: "Gen13: Rave", anios: "1995", era: GEN13_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-95", nombre: "Gen13 (1995)", anios: "1995-2002", era: GEN13_PC, numeros: [-1], rangos: [[1, 77]], soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-bt", nombre: "Gen13 Bootleg", anios: "1996-1998", era: GEN13_PC, rangos: [[1, 20]], soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-oh", nombre: "Gen13: Ordinary Heroes", anios: "1996", era: GEN13_PC, rangos: [[1, 2]], soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-gx", nombre: "Gen13/Generation X", anios: "1997", era: GEN13_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-y97", nombre: "Gen13 Yearbook '97", anios: "1997", era: GEN13_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-int", nombre: "Gen13: Interactive", anios: "1997", era: GEN13_PC, rangos: [[1, 3]], soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-mo", nombre: "Gen13/Monkeyman & O'Brien", anios: "1998", era: GEN13_PC, rangos: [[1, 2]], soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-ba", nombre: "Gen13 Bootleg Annual", anios: "1998", era: GEN13_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-rx", nombre: "Gen13: Magical Drama Queen Roxy", anios: "1998", era: GEN13_PC, rangos: [[1, 3]], soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-gm", nombre: "Gen13 Bootleg Film: Grunge! The Movie", anios: "1997", era: GEN13_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-gsw", nombre: "Gen13: Grunge Saves the World", anios: "1999", era: GEN13_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-wt", nombre: "Wild Times: Gen13", anios: "1999", era: GEN13_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-di", nombre: "Divine Intervention/Gen13", anios: "1999", era: GEN13_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-sg", nombre: "Superman/Gen13", anios: "2000", era: GEN13_PC, rangos: [[1, 3]], soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-ms", nombre: "Gen13: Medicine Song", anios: "2001", era: GEN13_PC, rangos: [], extras: ["#1"], unico: true, soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-02", nombre: "Gen13 (2002)", anios: "2002-2004", era: GEN13_PC, rangos: [[0, 16]], soloNombre: true, estricto: true, verificado: true },
    { vol: "gn-06", nombre: "Gen13 (2006)", anios: "2006-2011", era: GEN13_PC, rangos: [[1, 39]], soloNombre: true, estricto: true, verificado: true }
];
GEN13_SERIES.forEach(s => { s.portadas = GEN13_PORTADAS[s.vol]; });
const GEN13_ENTRADAS = construirEntradasRun(GEN13_SERIES, "gen13-run-usa");
poblarBotonesVolumenRun("gen13-run-usa", GEN13_SERIES);
