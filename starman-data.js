// ============================================================
// STARMAN (WILL PAYTON Y FAMILIA) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "sm-"; constantes: STARMAN_*, _CLSM.
// Complemento de jsa-data.js, que ya trae Starman Vol. 2 (1994-2010, Jack Knight: #0-81, #1,000,000, Annuals, 80-Page Giant, Secret Files, The Mist): NO se duplica.
// Cargado (numeración y portadas = Comic Vine, volúmenes 4028, 5966, 6384, 38095, 43162), orden de publicación:
//   Starman Vol. 1 (1988-92, Roger Stern / Tom Lyle: Will Payton) #1-45; The Shade (1997-98, James Robinson) #1-4;
//   Batman/Hellboy/Starman (1999, Dark Horse/DC) #1-2; Starman/Congorilla (2011) #1; The Shade (2011-12) #1-12.
// Era: todo post-crisis (el último, The Shade 2011, sale antes de Flashpoint/Nuevos 52).
// Sin cargar: tomos (Starman: Times Past, A Starry Knight, Omnibus, Compendium, Starman Archives), ediciones extranjeras (Greco, Planeta, Panini),
//   The Shade 2013 (1 número, no confirmado como serie propia), Starman Vol. 2 (en el run JSA), Ted Knight / Mikaal Tomas en Justice Society, Infinity Inc., Blackest Night y otros crossovers.
// verificado:false: The Shade (2011) (años solo estimados por la fecha de Flashpoint; cantidad según Comic Vine).
// Alias: soloNombre en todas. "Starman Vol. 1" es alias de la serie de 1988 (así el Contiene de Krisis "Starman Vol. 1 #28" marca ese número y no el de Vol. 2);
//   "Batman/Hellboy/Starman" es alias de la miniserie (Contiene de Hellboy: Máscaras y Monstruos).
// ============================================================
const _CLSM = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _smMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLSM + p.slice(i + 1); }); return o; };
const STARMAN_PORTADAS = {
    "sm-88": _smMapa("1,6/67663/7286850-01.jpg;2,0/4/27289-4028-30276-1-starman.jpg;3,0/4/27405-4028-30403-1-starman.jpg;4,0/4/27493-4028-30498-1-starman.jpg;5,0/4/27520-4028-30525-1-starman.jpg;6,0/4/27713-4028-30748-1-starman.jpg;7,0/4/27823-4028-30867-1-starman.jpg;8,0/4/27921-4028-30976-1-starman.jpg;9,0/4/28005-4028-31074-1-starman.jpg;10,0/4/28105-4028-31189-1-starman.jpg;11,0/4/28204-4028-31301-1-starman.jpg;12,0/4/28299-4028-31409-1-starman.jpg;13,0/4/28397-4028-31517-1-starman.jpg;14,0/5551/759083-starman.v01_014.imbie.00fc.jpg;15,0/4/28583-4028-31736-1-starman.jpg;16,0/4/28676-4028-31842-1-starman.jpg;17,0/4/28795-4028-31975-1-starman.jpg;18,0/4/29071-4028-32301-1-starman.jpg;19,0/4/29153-4028-32396-1-starman.jpg;20,0/4/29245-4028-32498-1-starman.jpg;21,0/4/29341-4028-32606-1-starman.jpg;22,0/4/29428-4028-32704-1-starman.jpg;23,0/4/29520-4028-32810-1-starman.jpg;24,0/4/29630-4028-32938-1-starman.jpg;25,0/4/29733-4028-33053-1-starman.jpg;26,0/4/29837-4028-33168-1-starman.jpg;27,0/4/29943-4028-33289-1-starman.jpg;28,0/4/30037-4028-33398-1-starman.jpg;29,0/4/30132-4028-33504-1-starman.jpg;30,0/4/30339-4028-33749-1-starman.jpg;31,0/4/30424-4028-33851-1-starman.jpg;32,0/4/30519-4028-33963-1-starman.jpg;33,0/4/30617-4028-34071-1-starman.jpg;34,0/4/30713-4028-34179-1-starman.jpg;35,0/4/30800-4028-34278-1-starman.jpg;36,0/4/30899-4028-34390-1-starman.jpg;37,0/4/31000-4028-34507-1-starman.jpg;38,0/4/31107-4028-34621-1-starman.jpg;39,0/4/31215-4028-34743-1-starman.jpg;40,0/4/31311-4028-34855-1-starman.jpg;41,0/4/31420-4028-34979-1-starman.jpg;42,0/4/31646-4028-35240-1-starman.jpg;43,0/4/31739-4028-35347-1-starman.jpg;44,0/4/31830-4028-35456-1-starman.jpg;45,0/4/31913-4028-35556-1-starman.jpg"),
    "sm-shade97": _smMapa("1,6/67663/3608520-01.jpg;2,6/67663/3608521-02.jpg;3,6/67663/3608522-03.jpg;4,6/67663/3608524-04.jpg"),
    "sm-bhs": _smMapa("1,0/787/99318-6384-45604-2-batman--hellboy--s.jpg;2,0/787/99317-6384-45666-2-batman--hellboy--s.jpg"),
    "sm-cg": _smMapa("1,0/5551/1602123-b4d28591_37b3_48a7_9362_12755d82f549.jpg"),
    "sm-shade11": _smMapa("1,6/67663/2167087-01a.jpg;2,6/67663/2167089-02a.jpg;3,6/67663/2167090-03a.jpg;4,6/67663/3548886-04.jpg;5,6/67663/3548887-05.jpg;6,6/67663/3548889-06.jpg;7,6/67663/3548891-07.jpg;8,6/67663/3548894-08.jpg;9,6/66303/2401448-shdds_9_cvr.jpg;10,6/67663/3548896-10a.jpg;11,6/66303/2531799-_t2ec16rhjiie9qtykdb_bqkpbphbkg__60_57.jpeg;12,6/66303/2586995-shdds_12_ds.jpeg")
};
const STARMAN_SERIES = [
    { vol: "sm-88", nombre: "Starman (1988)", anios: "1988-1992", era: "post-crisis", rangos: [[1, 45]], soloNombre: true, alias: ["Starman Vol. 1"], estricto: true, verificado: true },
    { vol: "sm-shade97", nombre: "The Shade (1997)", anios: "1997-1998", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, verificado: true },
    { vol: "sm-bhs", nombre: "Batman/Hellboy/Starman (1999)", anios: "1999", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, alias: ["Batman/Hellboy/Starman"], verificado: true },
    { vol: "sm-cg", nombre: "Starman/Congorilla (2011)", anios: "2011", era: "post-crisis", rangos: [[1, 1]], soloNombre: true, unico: true, verificado: true },
    { vol: "sm-shade11", nombre: "The Shade (2011)", anios: "2011-2012", era: "post-crisis", rangos: [[1, 12]], soloNombre: true, verificado: false }
];
STARMAN_SERIES.forEach(s => { s.portadas = STARMAN_PORTADAS[s.vol]; });
const STARMAN_ENTRADAS = construirEntradasRun(STARMAN_SERIES, "starman-run-usa");
poblarBotonesVolumenRun("starman-run-usa", STARMAN_SERIES);
