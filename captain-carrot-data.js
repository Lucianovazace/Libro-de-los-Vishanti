// ============================================================
// CAPTAIN CARROT AND HIS AMAZING ZOO CREW - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "cc-"; constantes: CAPCARROT_*.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Captain Carrot / Zoo Crew no tenía ninguna serie cargada.
// Cargado (numeración y portadas = Comic Vine): Captain Carrot and His Amazing Zoo Crew! (1982-84, vol. 4050-3112) #1-20; The Oz-Wonderland War (1986, 4050-3613) #1-3;
//   Captain Carrot and the Final Ark (2007, 4050-19670) #1-3.
// Era: 1982-86 pre-crisis; 2007 post-crisis.
// Sin cargar: Special Captain Carrot Preview (1982, promo), Captain Carrot and the Final Ark (2008, 1 número recopilatorio), Showcase Presents: Captain Carrot (2014, TPB),
//   Convergence: Zoo Crew (2015, no listado en Comic Vine), apariciones en New Teen Titans, DC Comics Presents, Superman/Batman, etc. (quedan en esos runs).
// verificado:false: ninguna.
// ============================================================
const _CLCC = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _ccMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLCC + p.slice(i + 1); }); return o; };
const CAPCARROT_PORTADAS = {
    "cc-v1": _ccMapa("1,0/4/19689-3112-21974-1-captain-carrot-and-h.jpg;2,0/4/19757-3112-22047-1-captain-carrot-and-h.jpg;3,0/4/19827-3112-22126-1-captain-carrot-and-h.jpg;4,1/15776/9455141-captaincarrotandhisamazingzoocrew4.jpg;5,0/4/19956-3112-22269-1-captain-carrot-and-h.jpg;6,0/4/20018-3112-22339-1-captain-carrot-and-h.jpg;7,0/4/20084-3112-22413-1-captain-carrot-and-h.jpg;8,1/15776/9456944-captaincarrot8.jpg;9,1/15776/9457011-captaincarrot9.jpg;10,0/4/20289-3112-22637-1-captain-carrot-and-h.jpg;11,0/4/20397-3112-22758-1-captain-carrot-and-h.jpg;12,1/15776/9457098-captaincarrot12.jpg;13,1/15776/9457100-captaincarrot13.jpg;14,0/4/20609-3112-22995-1-captain-carrot-and-h.jpg;15,0/4/20691-3112-23083-1-captain-carrot-and-h.jpg;16,1/15776/9457676-captaincarrot16.jpg;17,1/15776/9457845-captaincarrot17.jpg;18,1/15776/9457840-captaincarrot18.jpg;19,1/15776/9457883-captaincarrot19.jpg;20,0/4/21146-3112-23582-1-captain-carrot-and-h.jpg"),
    "cc-oz": _ccMapa("1,1/15776/9459607-oz-wonderland1.jpg;2,1/15776/9459608-oz-wonderland2.jpg;3,1/15776/9459609-oz-wonderland3.jpg"),
    "cc-fa": _ccMapa("1,6/67663/2952667-01.jpg;2,6/67663/2952668-02.jpg;3,6/67663/2952669-03.jpg")
};
const CAPCARROT_SERIES = [
    { vol: "cc-v1", nombre: "Captain Carrot and His Amazing Zoo Crew!", anios: "1982-1984", era: "pre-crisis", rangos: [[1, 20]], soloNombre: true, verificado: true },
    { vol: "cc-oz", nombre: "The Oz-Wonderland War", anios: "1986", era: "pre-crisis", rangos: [[1, 3]], soloNombre: true, verificado: true },
    { vol: "cc-fa", nombre: "Captain Carrot and the Final Ark", anios: "2007", era: "post-crisis", rangos: [[1, 3]], soloNombre: true, verificado: true }
];
CAPCARROT_SERIES.forEach(s => { s.portadas = CAPCARROT_PORTADAS[s.vol]; });
const CAPCARROT_ENTRADAS = construirEntradasRun(CAPCARROT_SERIES, "captain-carrot-run-usa");
poblarBotonesVolumenRun("captain-carrot-run-usa", CAPCARROT_SERIES);
