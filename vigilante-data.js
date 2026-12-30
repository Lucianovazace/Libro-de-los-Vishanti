// ============================================================
// VIGILANTE (ADRIAN CHASE) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "vg-"; constantes: VIGILANTE_*, _CLVG.
// Antes de cargar se chequeó contra listaMedia, script.js, index.html y todos los *-data.js: Vigilante no tenía ninguna serie cargada
// (solo menciones en Contiene de tomos argentinos de RECOPILA_DC, ficha de la película y el tomo de Salvat).
// Cargado (numeración y portadas = Comic Vine, volúmenes 3208, 3469, 11168, 22282, 25216, 95247), orden de publicación:
//   Vigilante (1983-88, Marv Wolfman / Keith Pollard / Paris Cullins) #1-50; Vigilante Annual (1985-86) #1-2;
//   Vigilante: City Lights, Prairie Justice (1995-96) #1-4; Vigilante (2005-06, Bruce Jones) #1-6;
//   Vigilante (2009-10, Marv Wolfman) #1-12; Vigilante: Southland (2016-17) #1-3.
// Era: la serie de 1983 empieza pre-crisis (como Deadman 1985) y se deja entera en pre-crisis; 1995-2010 = post-crisis; 2016-17 = renacimiento.
// Sin cargar: tomos (Vigilante by Marv Wolfman Vol. 1, Vigilante: Southland TPB 2018, City Lights, Prairie Justice TPB 2009), el tomo argentino de Salvat,
//   The New Teen Titans (1980) #23 y Annual #2, Action Comics / Crisis / Alan Moore (Vigilante #17-18 ya están en la serie de 1983) y apariciones de Greg Saunders (Western Heroes, JSA) o de Adrian Chase en otros runs.
// verificado:false: Vigilante (2009) (año final y cantidad solo por Comic Vine) y Vigilante: Southland (2016).
// citas: el Contiene de Salvat "Vigilante #1-7, #17-18" marca también #17-18 (el segundo rango no repite el nombre).
// Alias: solo la serie de 1983 usa el alias por defecto "Vigilante" (así los Contiene "Vigilante #1-7, #17-18" no chocan con 2005/2009); el resto soloNombre.
// ============================================================
const _CLVG = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const _vgMapa = (s) => { const o = {}; s.split(";").forEach(p => { const i = p.indexOf(","); o["#" + p.slice(0, i)] = _CLVG + p.slice(i + 1); }); return o; };
const VIGILANTE_PORTADAS = {
    "vg-83": _vgMapa("1,0/4/21166-3208-23602-1-vigilante-the.jpg;2,0/4/21388-3208-23849-1-vigilante-the.jpg;3,0/4/21480-3208-23953-1-vigilante-the.jpg;4,0/4/21579-3208-24069-1-vigilante-the.jpg;5,0/4/21669-3208-24173-1-vigilante-the.jpg;6,0/4/21763-3208-24279-1-vigilante-the.jpg;7,0/4/21849-3208-24377-1-vigilante-the.jpg;8,0/4/21939-3208-24479-1-vigilante-the.jpg;9,0/4/22022-3208-24573-1-vigilante-the.jpg;10,0/4/22113-3208-24675-1-vigilante-the.jpg;11,0/4/22190-3208-24762-1-vigilante-the.jpg;12,0/4/22280-3208-24861-1-vigilante-the.jpg;13,0/4/22371-3208-24962-1-vigilante-the.jpg;14,11112/111120209/3885469-vigilante%20%2314.jpg;15,11112/111129651/6428254-vigilante%20%20%20-%20unknown%20v1%20%2315%20-%20page%201.jpg;16,0/4/22730-3208-25359-1-vigilante-the.jpg;17,0/4/22825-3208-25463-1-vigilante-the.jpg;18,0/4/22910-3208-25556-1-vigilante-the.jpg;19,0/4/23005-3208-25659-1-vigilante-the.jpg;20,0/4/23093-3208-25756-1-vigilante-the.jpg;21,0/4/23184-3208-25854-1-vigilante-the.jpg;22,0/4/23271-3208-25948-1-vigilante-the.jpg;23,0/4/23368-3208-26053-1-vigilante-the.jpg;24,0/4/23465-3208-26158-1-vigilante-the.jpg;25,0/4/23655-3208-26370-1-vigilante-the.jpg;26,0/4/23753-3208-26474-1-vigilante-the.jpg;27,0/4/23852-3208-26578-1-vigilante-the.jpg;28,0/4/23939-3208-26669-1-vigilante-the.jpg;29,0/4/24026-3208-26766-1-vigilante-the.jpg;30,0/4/24114-3208-26859-1-vigilante-the.jpg;31,0/4/24211-3208-26962-1-vigilante-the.jpg;32,0/4/24266-3208-27020-1-vigilante-the.jpg;33,0/4/24398-3208-27156-1-vigilante-the.jpg;34,0/4/24484-3208-27247-1-vigilante-the.jpg;35,0/4/24585-3208-27353-1-vigilante-the.jpg;36,0/4/24681-3208-27456-1-vigilante-the.jpg;37,0/4/24859-3208-27648-1-vigilante-the.jpg;38,0/4/24958-3208-27756-1-vigilante-the.jpg;39,0/4/25061-3208-27867-1-vigilante-the.jpg;40,0/4/25162-3208-27976-1-vigilante-the.jpg;41,0/4/25262-3208-28088-1-vigilante-the.jpg;42,0/4/25358-3208-28191-1-vigilante-the.jpg;43,0/4/25462-3208-28302-1-vigilante-the.jpg;44,0/4/25578-3208-28427-1-vigilante-the.jpg;45,0/4/25676-3208-28534-1-vigilante-the.jpg;46,0/4/25789-3208-28653-1-vigilante-the.jpg;47,0/4/25893-3208-28768-1-vigilante-the.jpg;48,0/4/26008-3208-28892-1-vigilante-the.jpg;49,0/4/26212-3208-29110-1-vigilante-the.jpg;50,0/4/26324-3208-29232-1-vigilante-the.jpg"),
    "vg-an": _vgMapa("1,0/4/22460-3469-25057-1-vigilante-annual.jpg;2,0/4/23565-3469-26271-1-vigilante-annual.jpg"),
    "vg-95": _vgMapa("1,6/67663/4405208-01.jpg;2,6/67663/4405209-02.jpg;3,6/67663/4405210-03.jpg;4,6/67663/4405211-04.jpg"),
    "vg-05": _vgMapa("1,1/13657/460719-vigilante.jpg;2,1/13657/460724-vigilante2.jpg;3,0/574/723090-v_03.jpg;4,6/61252/1152967-vigilante_4_of_6_00fc.jpg;5,6/61252/1152969-vigilante5_001.jpg;6,6/61252/1152970-vigilante6_001.jpg"),
    "vg-09": _vgMapa("1,1/15776/9928208-vigilante1a.jpg;2,0/574/708841-v_02.jpg;3,1/15776/9928336-vigilante3a.jpg;4,1/15776/9928340-vigilante4.jpg;5,0/9241/768565-001.jpg;6,0/9241/809380-001.jpg;7,0/9116/841302-7.jpg;8,0/9116/879487-8.jpg;9,3/31666/923604-vigilante.jpg;10,1/15776/9928846-vigilante10a.jpg;11,1/15776/9928850-vigilante11a.jpg;12,1/15776/9928853-vigilante12.jpg"),
    "vg-sl": _vgMapa("1,6/67663/5501871-01.jpg;2,6/67663/5549293-02.jpg;3,6/67663/5613989-03.jpg")
};
const VIGILANTE_SERIES = [
    { vol: "vg-83", nombre: "Vigilante (1983)", anios: "1983-1988", era: "pre-crisis", rangos: [[1, 50]], citas: { "Vigilante #1-7, #17-18": ["Vigilante (1983) #17", "Vigilante (1983) #18"] }, verificado: true },
    { vol: "vg-an", nombre: "Vigilante Annual (1985)", anios: "1985-1986", era: "pre-crisis", rangos: [[1, 2]], soloNombre: true, verificado: true },
    { vol: "vg-95", nombre: "Vigilante: City Lights, Prairie Justice (1995)", anios: "1995-1996", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, verificado: true },
    { vol: "vg-05", nombre: "Vigilante (2005)", anios: "2005-2006", era: "post-crisis", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "vg-09", nombre: "Vigilante (2009)", anios: "2009-2010", era: "post-crisis", rangos: [[1, 12]], soloNombre: true, verificado: false },
    { vol: "vg-sl", nombre: "Vigilante: Southland (2016)", anios: "2016-2017", era: "renacimiento", rangos: [[1, 3]], soloNombre: true, verificado: false }
];
VIGILANTE_SERIES.forEach(s => { s.portadas = VIGILANTE_PORTADAS[s.vol]; });
const VIGILANTE_ENTRADAS = construirEntradasRun(VIGILANTE_SERIES, "vigilante-run-usa");
poblarBotonesVolumenRun("vigilante-run-usa", VIGILANTE_SERIES);
