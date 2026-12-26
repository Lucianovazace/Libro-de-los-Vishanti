// ============================================================
// METAL MEN - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "mm-"; constantes: METALMEN_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Metal Men solo aparecía como tomo "Superman/Batman (Clarín) #12: Metal Men" (no se toca).
// Cargado (numeración y portadas = Comic Vine, volúmenes 1770, 2113, 4972, 19027, 122039), orden de publicación:
//   Showcase #37-40 (1962, debut); Metal Men (1963-78) #1-56; Metal Men (1993) #1-4; Metal Men (2007-08) #1-8; Metal Men (2019-20) #1-12.
// Era: 1962-78 = pre-crisis; 1993 y 2007-08 = post-crisis; 2019-20 = renacimiento.
// verificado:false: Metal Men (2007) (CV usa para #6 y #8 portadas de página 1) y Metal Men (2019) (años 2019-20 estimados de CV; no cotejados con DC).
// Sin cargar: tomos (Metal Men Archives, Showcase Presents: Metal Men, Full Metal Jacket 2016, Elements of Change 2021, Metal Men 2009 TPB), DC Comics Presents: Metal Men (2011, reimpresión), Tangent Comics/Metal Men (1997, otro universo), apariciones en otras series.
// Alias: no se usan; todas las series van soloNombre.
// ============================================================
const _CLMM = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _mmMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLMM + p.slice(i + 1); }); return o; };
const METALMEN_PORTADAS = {
    "mm-sc": _mmMapa("37,0/4/5307-1770-5788-1-showcase.jpg;38,0/4/5375-1770-5869-1-showcase.jpg;39,0/4/5453-1770-5959-1-showcase.jpg;40,0/4/5535-1770-6051-1-showcase.jpg"),
    "mm-63": _mmMapa("1,0/4/5888-2113-6443-1-metal-men.jpg;2,0/4/5972-2113-6532-1-metal-men.jpg;3,1/19859/506017-3_1.jpg;4,0/4/6146-2113-6715-1-metal-men.jpg;5,0/4/6235-2113-6809-1-metal-men.jpg;6,0/4/6372-2113-6966-1-metal-men.jpg;7,0/4/6451-2113-7049-1-metal-men.jpg;8,0/4/6534-2113-7140-1-metal-men.jpg;9,0/4/6624-2113-7232-1-metal-men.jpg;10,0/4/6726-2113-7341-1-metal-men.jpg;11,0/4/6842-2113-7462-1-metal-men.jpg;12,0/4/6944-2113-7589-1-metal-men.jpg;13,0/4/7039-2113-7702-1-metal-men.jpg;14,0/4/7137-2113-7818-1-metal-men.jpg;15,0/4/7236-2113-7942-1-metal-men.jpg;16,0/4/7341-2113-8077-1-metal-men.jpg;17,0/4/7456-2113-8210-1-metal-men.jpg;18,0/4/7566-2113-8346-1-metal-men.jpg;19,0/4/7676-2113-8471-1-metal-men.jpg;20,0/4/7781-2113-8589-1-metal-men.jpg;21,0/4/7889-2113-8710-1-metal-men.jpg;22,0/4/8019-2113-8854-1-metal-men.jpg;23,0/4/8138-2113-8988-1-metal-men.jpg;24,0/4/8268-2113-9132-1-metal-men.jpg;25,0/4/8393-2113-9269-1-metal-men.jpg;26,0/4/8513-2113-9400-1-metal-men.jpg;27,0/4/8628-2113-9529-1-metal-men.jpg;28,1/19859/506088-28_1.jpg;29,0/4/8871-2113-9794-1-metal-men.jpg;30,0/4/8979-2113-9920-1-metal-men.jpg;31,1/19859/506090-31_1.jpg;32,1/19859/506091-32_1.jpg;33,1/19859/506092-33_1.jpg;34,1/19859/506095-34_1.jpg;35,1/19859/506096-35_1.jpg;36,0/4/9072-2113-10023-1-metal-men.jpg;37,0/4/9170-2113-10130-1-metal-men.jpg;38,0/4/9275-2113-10241-1-metal-men.jpg;39,0/4/9366-2113-10338-1-metal-men.jpg;40,0/4/9463-2113-10439-1-metal-men.jpg;41,0/4/9569-2113-10551-1-metal-men.jpg;42,0/4/11591-2617-12896-1-metal-men.jpg;43,0/4/11737-2617-13079-1-metal-men.jpg;44,0/4/12022-2617-13450-1-metal-men.jpg;45,6/68452/1302715-metalmen45.jpg;46,6/68452/1302721-metal_men_046.jpg;47,6/68452/1302728-metal_men_047.jpg;48,6/68452/1302794-metal_men_048.jpg;49,6/68452/1302795-metal_men_049.jpg;50,6/68452/1302807-metal_men_050.jpg;51,0/4/15539-2617-17320-1-metal-men.jpg;52,0/4/15682-2617-17477-1-metal-men.jpg;53,0/4/15841-2617-17653-1-metal-men.jpg;54,0/4/16014-2617-17841-1-metal-men.jpg;55,0/4/16169-2617-18013-1-metal-men.jpg;56,0/4/16347-2617-18221-1-metal-men.jpg"),
    "mm-93": _mmMapa("1,0/4/33943-4972-37899-1-metal-men.jpg;2,0/4/34076-4972-38050-1-metal-men.jpg;3,0/4/34215-4972-38207-1-metal-men.jpg;4,0/4/34428-4972-38453-1-metal-men.jpg"),
    "mm-07": _mmMapa("1,6/67663/1866763-01.jpg;2,6/67663/1866765-02.jpg;3,6/67663/1866766-03.jpg;4,6/67663/1866768-04.jpg;5,6/67663/1866769-05.jpg;6,1/19859/507900-metalmen6p01.jpg;7,6/67663/1866770-07.jpg;8,4/46406/880476-metal_men__8__of_8___2008____page_1.jpg"),
    "mm-19": _mmMapa("1,6/67663/7108510-01.jpg;2,6/67663/7152348-02.jpg;3,6/67663/7188219-03.jpg;4,6/67663/7219344-04.jpg;5,6/67663/7250280-05.jpg;6,6/67663/7372327-06.jpg;7,6/67663/7423190-07.jpg;8,6/67663/7465875-08.jpg;9,6/67663/7526594-09.jpg;10,6/67663/7568093-10.jpg;11,6/67663/7627129-11.jpg;12,6/67663/7693320-12.jpg")
};
const METALMEN_SERIES = [
    { vol: "mm-sc", nombre: "Showcase", anios: "1962", era: "pre-crisis", numeros: [37, 38, 39, 40], soloNombre: true, verificado: true },
    { vol: "mm-63", nombre: "Metal Men (1963)", anios: "1963-1978", era: "pre-crisis", rangos: [[1, 56]], soloNombre: true, verificado: true },
    { vol: "mm-93", nombre: "Metal Men (1993)", anios: "1993", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, verificado: true },
    { vol: "mm-07", nombre: "Metal Men (2007)", anios: "2007-2008", era: "post-crisis", rangos: [[1, 8]], soloNombre: true, verificado: false },
    { vol: "mm-19", nombre: "Metal Men (2019)", anios: "2019-2020", era: "renacimiento", rangos: [[1, 12]], soloNombre: true, verificado: false }
];
METALMEN_SERIES.forEach(s => { s.portadas = METALMEN_PORTADAS[s.vol]; });
const METALMEN_ENTRADAS = construirEntradasRun(METALMEN_SERIES, "metal-men-run-usa");
poblarBotonesVolumenRun("metal-men-run-usa", METALMEN_SERIES);
