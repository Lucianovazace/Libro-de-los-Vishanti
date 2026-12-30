// ============================================================
// HAWK AND DOVE (HANK / DON HALL, KAREN / DAWN GRANGER) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "had-"; constantes: HAWKDOVE_*, _CLHAD.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Hawk and Dove no tenía ninguna serie cargada
// (solo una mención en el comentario de hawkman-data.js, que no la incluye) y ningún Contiene de RECOPILA_DC cita estas series.
// Cargado (numeración y portadas = Comic Vine, volúmenes 3 de Showcase, 2393, 4006, 4191, 4364, 21960, 42556), orden de publicación:
//   Showcase #75 (1968, primera aparición); Hawk and Dove (1968-69, Steve Ditko) #1-6; Hawk and Dove (1988, Barbara Kesel / Rob Liefeld) #1-5;
//   Hawk and Dove (1989-91) #1-28; Hawk and Dove Annual (1990-91) #1-2; Hawk and Dove (1997-98, Dawn y Hank) #1-5; Hawk & Dove (2011-12, Sterling Gates / Rob Liefeld) #1-8.
// Era: 1968-69 = pre-crisis; 1988-1998 = post-crisis; 2011-12 = nuevos-52.
// Sin cargar: tomos (Hawk and Dove: Ghosts and Demons, First Strikes, The Silver Age, TPB 1993), apariciones en Teen Titans (1966) #21, Titans / Teen Titans (Dawn Granger), Brave and the Bold,
//   Brightest Day, Birds of Prey y otros runs: quedan en esos runs.
// verificado:false: ninguna (numeración y años confirmados en Comic Vine; Whakoom no probado).
// ============================================================
const _CLHAD = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _hadMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLHAD + p.slice(i + 1); }); return o; };
const HAWKDOVE_PORTADAS = {
    "had-sc": _hadMapa("75,1/15776/1026580-showcase75a.jpg"),
    "had-68": _hadMapa("1,6/67663/2516789-01.jpg;2,6/67663/2516790-02.jpg;3,6/67663/2516791-03.jpg;4,8/84205/4085603-hatd4nm9m084.jpg;5,6/67663/2516793-05.jpg;6,6/67663/2516794-06.jpg"),
    "had-88": _hadMapa("1,5/56044/1782313-hawk_and_dove__1988_2nd_series__1.jpeg;2,5/56044/1782314-hawk_and_dove__1988_2nd_series__2.jpeg;3,5/56044/1782315-hawk_and_dove__1988_2nd_series__3.jpeg;4,5/56044/1782316-hawk_and_dove__1988_2nd_series__4.jpeg;5,5/56044/1782317-hawk_and_dove__1988_2nd_series__5.jpeg"),
    "had-89": _hadMapa("1,0/4/28262-4191-31364-1-hawk-and-dove.jpg;2,0/4/28358-4191-31474-1-hawk-and-dove.jpg;3,0/4/28452-4191-31580-1-hawk-and-dove.jpg;4,0/4/28546-4191-31692-1-hawk-and-dove.jpg;5,0/4/28640-4191-31801-1-hawk-and-dove.jpg;6,0/4/28733-4191-31907-1-hawk-and-dove.jpg;7,0/4/28858-4191-32045-1-hawk-and-dove.jpg;8,0/4/29121-4191-32358-1-hawk-and-dove.jpg;9,0/4/29208-4191-32457-1-hawk-and-dove.jpg;10,0/4/29300-4191-32561-1-hawk-and-dove.jpg;11,0/4/29396-4191-32670-1-hawk-and-dove.jpg;12,0/4/29484-4191-32769-1-hawk-and-dove.jpg;13,0/4/29588-4191-32889-1-hawk-and-dove.jpg;14,0/4/29691-4191-33007-1-hawk-and-dove.jpg;15,0/4/29799-4191-33126-1-hawk-and-dove.jpg;16,0/4/29903-4191-33245-1-hawk-and-dove.jpg;17,0/4/30004-4191-33359-1-hawk-and-dove.jpg;18,0/4/30101-4191-33469-1-hawk-and-dove.jpg;19,0/4/30192-4191-33574-1-hawk-and-dove.jpg;20,0/4/30397-4191-33818-1-hawk-and-dove.jpg;21,2/25579/523691-3797_4_21.jpg;22,0/4/30576-4191-34026-1-hawk-and-dove.jpg;23,0/4/30676-4191-34136-1-hawk-and-dove.jpg;24,0/4/30763-4191-34237-1-hawk-and-dove.jpg;25,0/4/30851-4191-34334-1-hawk-and-dove.jpg;26,0/4/31058-4191-34568-1-hawk-and-dove.jpg;27,0/4/31162-4191-34685-1-hawk-and-dove.jpg;28,0/4/31267-4191-34804-1-hawk-and-dove.jpg"),
    "had-an": _hadMapa("1,0/4/28936-4364-32136-1-hawk-and-dove-annual.jpg;2,0/4/30233-4364-33632-1-hawk-and-dove-annual.jpg"),
    "had-97": _hadMapa("1,1/13657/439250-hawk_and_dove1.jpg;2,1/13657/440007-hawk2.jpg;3,1/13657/440024-hawk3.jpg;4,1/13657/440032-hawk4.jpg;5,1/13657/440053-hawk5.jpg"),
    "had-11": _hadMapa("1,0/9116/1998609-1a.jpg;2,6/66303/2031714-hawkdove_02_01.jpg;3,6/67663/2085901-03.jpg;4,5/56044/2131243-hawk_and_dove__2011_5th_series__04.jpeg;5,6/66303/2146754-468536559.jpeg;6,6/66303/2181958-2175790_hkdv_cv6_ds.jpeg;7,6/66303/2230854-528634407.jpeg;8,6/66303/2274943-hkdv_cv8.jpeg")
};
const HAWKDOVE_SERIES = [
    { vol: "had-sc", nombre: "Showcase", anios: "1968", era: "pre-crisis", numeros: [75], soloNombre: true, verificado: true },
    { vol: "had-68", nombre: "Hawk and Dove (1968)", anios: "1968-1969", era: "pre-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "had-88", nombre: "Hawk and Dove (1988)", anios: "1988-1989", era: "post-crisis", rangos: [[1, 5]], soloNombre: true, verificado: true },
    { vol: "had-89", nombre: "Hawk and Dove (1989)", anios: "1989-1991", era: "post-crisis", rangos: [[1, 28]], soloNombre: true, verificado: true },
    { vol: "had-an", nombre: "Hawk and Dove Annual (1990)", anios: "1990-1991", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, verificado: true },
    { vol: "had-97", nombre: "Hawk and Dove (1997)", anios: "1997-1998", era: "post-crisis", rangos: [[1, 5]], soloNombre: true, verificado: true },
    { vol: "had-11", nombre: "Hawk & Dove (2011)", anios: "2011-2012", era: "nuevos-52", rangos: [[1, 8]], soloNombre: true, verificado: true }
];
HAWKDOVE_SERIES.forEach(s => { s.portadas = HAWKDOVE_PORTADAS[s.vol]; });
const HAWKDOVE_ENTRADAS = construirEntradasRun(HAWKDOVE_SERIES, "hawk-and-dove-run-usa");
poblarBotonesVolumenRun("hawk-and-dove-run-usa", HAWKDOVE_SERIES);
