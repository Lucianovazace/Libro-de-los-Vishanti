// ============================================================
// ADAM STRANGE - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "as-"; constantes: ADAMSTRANGE_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Adam Strange no tenía series propias cargadas
// (Rann-Thanagar War ya está en eventos-dc-data.js y Convergence/Hawkman en hawkman-data.js: no se duplican).
// Cargado (numeración y portadas = Comic Vine, volúmenes 1770, 1406, 4351, 11344, 22295, 22905, 25909, 100350, 125426), orden de publicación:
//   Showcase #17-19 (1958-59, debut); Mystery in Space #53-102 (1959-66, serie de Adam Strange; los #1-52 y #103+ no); Adam Strange (1990) #1-3 (The Man of Two Worlds);
//   Green Lantern/Adam Strange (2000) one-shot; Adam Strange (2004-05) #1-8 (Planet Heist); Adam Strange Special (2008); Strange Adventures (2009-10) #1-8 (antología);
//   Adam Strange/Future Quest Special (2017); Strange Adventures (2020-21) #1-12 (Tom King / Mitch Gerads).
// Era: 1958-66 = pre-crisis; 1990-2010 = post-crisis; 2017 = renacimiento; 2020-21 = infinite-frontier.
// verificado:false: Mystery in Space (el cierre en #102 sale de memoria; no se confirmó contra una fuente por número) y Strange Adventures 2009 (antología; portadas varias son página 1).
// Sin cargar: tomos (Archives, Showcase Presents, Silver Age Omnibus, Man of Two Worlds TPB, Between Two Worlds Deluxe), ediciones extranjeras (Arédit, Zinco, Panini Brasil), apariciones en Justice League of America #3 y otras series.
// Alias: no se usan; todas las series van soloNombre.
// ============================================================
const _CLAS = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _asMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLAS + p.slice(i + 1); }); return o; };
const ADAMSTRANGE_PORTADAS = {
    "as-sc": _asMapa("17,0/4/3701-1770-4075-1-showcase.jpg;18,0/4/3776-1770-4165-1-showcase.jpg;19,0/4/3852-1770-4244-1-showcase.jpg"),
    "as-mis": _asMapa("53,0/4/4029-1406-4428-1-mystery-in-space.jpg;54,0/4/4063-1406-4463-1-mystery-in-space.jpg;55,0/4/4187-1406-4588-1-mystery-in-space.jpg;56,0/4/4228-1406-4631-1-mystery-in-space.jpg;57,0/4/4300-1406-4707-1-mystery-in-space.jpg;58,0/4/4329-1406-4737-1-mystery-in-space.jpg;59,0/4/4394-1406-4804-1-mystery-in-space.jpg;60,0/4/4431-1406-4842-1-mystery-in-space.jpg;61,0/4/4498-1406-4912-1-mystery-in-space.jpg;62,0/4/4533-1406-4949-1-mystery-in-space.jpg;63,0/4/4621-1406-5038-1-mystery-in-space.jpg;64,0/4/4682-1406-5100-1-mystery-in-space.jpg;65,0/4/4760-1406-5183-1-mystery-in-space.jpg;66,0/4/4792-1406-5217-1-mystery-in-space.jpg;67,0/4/4859-1406-5291-1-mystery-in-space.jpg;68,0/4/4896-1406-5331-1-mystery-in-space.jpg;69,0/4/4970-1406-5409-1-mystery-in-space.jpg;70,0/4/5008-1406-5449-1-mystery-in-space.jpg;71,0/4/5089-1406-5541-1-mystery-in-space.jpg;72,0/4/5158-1406-5615-1-mystery-in-space.jpg;73,0/4/5264-1406-5741-1-mystery-in-space.jpg;74,0/4/5303-1406-5784-1-mystery-in-space.jpg;75,0/4/5370-1406-5863-1-mystery-in-space.jpg;76,0/4/5412-1406-5911-1-mystery-in-space.jpg;77,0/4/5496-1406-6009-1-mystery-in-space.jpg;78,0/4/5531-1406-6047-1-mystery-in-space.jpg;79,0/4/5615-1406-6137-1-mystery-in-space.jpg;80,0/4/5663-1406-6188-1-mystery-in-space.jpg;81,0/4/5809-1406-6361-1-mystery-in-space.jpg;82,0/4/5851-1406-6405-1-mystery-in-space.jpg;83,0/4/5926-1406-6483-1-mystery-in-space.jpg;84,0/4/5974-1406-6534-1-mystery-in-space.jpg;85,0/4/6058-1406-6623-1-mystery-in-space.jpg;86,0/4/6101-1406-6667-1-mystery-in-space.jpg;87,0/4/6189-1406-6759-1-mystery-in-space.jpg;88,0/4/6237-1406-6811-1-mystery-in-space.jpg;89,0/4/6374-1406-6968-1-mystery-in-space.jpg;90,0/4/6412-1406-7008-1-mystery-in-space.jpg;91,0/4/6486-1406-7087-1-mystery-in-space.jpg;92,0/4/6535-1406-7141-1-mystery-in-space.jpg;93,0/4/6625-1406-7233-1-mystery-in-space.jpg;94,0/4/6674-1406-7285-1-mystery-in-space.jpg;95,0/4/6783-1406-7401-1-mystery-in-space.jpg;96,0/4/6843-1406-7463-1-mystery-in-space.jpg;97,0/4/6945-1406-7590-1-mystery-in-space.jpg;98,0/4/6993-1406-7646-1-mystery-in-space.jpg;99,0/4/7086-1406-7757-1-mystery-in-space.jpg;100,0/4/7138-1406-7819-1-mystery-in-space.jpg;101,0/4/7237-1406-7943-1-mystery-in-space.jpg;102,8/84205/3542317-mis102nm9m081.jpg"),
    "as-90": _asMapa("1,0/4/30199-4351-33589-1-adam-strange.jpg;2,0/4/30215-4351-33608-1-adam-strange.jpg;3,0/4/30219-4351-33613-1-adam-strange.jpg"),
    "as-gl": _asMapa("1,2/24967/462455-gl_as.jpg"),
    "as-04": _asMapa("1,0/4/66499-11344-99496-1-adam-strange.jpg;2,0/4/66500-11344-99497-1-adam-strange.jpg;3,0/4/66501-11344-99498-1-adam-strange.jpg;4,0/4/66502-11344-99499-1-adam-strange.jpg;5,0/4/66503-11344-99500-1-adam-strange.jpg;6,0/4/66504-11344-99501-1-adam-strange.jpg;7,0/4/66505-11344-99502-1-adam-strange.jpg;8,0/4/66506-11344-99503-1-adam-strange.jpg"),
    "as-sp": _asMapa("1,0/1867/531382-ass1.jpg"),
    "as-sa09": _asMapa("1,0/9241/727320-sa01_001.jpg;2,0/9241/756176-001.jpg;3,0/9241/795190-001.jpg;4,0/9241/827835-001.jpg;5,3/31666/862233-sa.jpg;6,0/574/950343-sa_06.jpg;7,0/9116/942956-7.jpg;8,4/45797/985456-strange_adventures__8__of_8____page_1.jpg"),
    "as-fq": _asMapa("1,6/67663/5774269-01.jpg"),
    "as-sa20": _asMapa("1,6/67663/7265746-01.jpg;2,6/67663/7423193-02.jpg;3,6/67663/7465877-03.jpg;4,6/67663/7500411-04.jpg;5,6/67663/7548395-05.jpg;6,6/67663/7614942-06.jpg;7,6/67663/7693286-07.jpg;8,6/67663/7779794-08.jpg;9,6/67663/7886973-09.jpg;10,6/67663/7987286-10.jpg;11,6/67663/8075720-11.jpg;12,6/67663/8195650-12.jpg")
};
const ADAMSTRANGE_SERIES = [
    { vol: "as-sc", nombre: "Showcase", anios: "1958-1959", era: "pre-crisis", numeros: [17, 18, 19], soloNombre: true, verificado: true },
    { vol: "as-mis", nombre: "Mystery in Space", anios: "1959-1966", era: "pre-crisis", rangos: [[53, 102]], soloNombre: true, verificado: false },
    { vol: "as-90", nombre: "Adam Strange (1990)", anios: "1990", era: "post-crisis", rangos: [[1, 3]], soloNombre: true, verificado: true },
    { vol: "as-gl", nombre: "Green Lantern/Adam Strange", anios: "2000", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "as-04", nombre: "Adam Strange (2004)", anios: "2004-2005", era: "post-crisis", rangos: [[1, 8]], soloNombre: true, verificado: true },
    { vol: "as-sp", nombre: "Adam Strange Special", anios: "2008", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "as-sa09", nombre: "Strange Adventures (2009)", anios: "2009-2010", era: "post-crisis", rangos: [[1, 8]], soloNombre: true, verificado: false },
    { vol: "as-fq", nombre: "Adam Strange/Future Quest Special", anios: "2017", era: "renacimiento", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "as-sa20", nombre: "Strange Adventures (2020)", anios: "2020-2021", era: "infinite-frontier", rangos: [[1, 12]], soloNombre: true, verificado: true }
];
ADAMSTRANGE_SERIES.forEach(s => { s.portadas = ADAMSTRANGE_PORTADAS[s.vol]; });
const ADAMSTRANGE_ENTRADAS = construirEntradasRun(ADAMSTRANGE_SERIES, "adam-strange-run-usa");
poblarBotonesVolumenRun("adam-strange-run-usa", ADAMSTRANGE_SERIES);
