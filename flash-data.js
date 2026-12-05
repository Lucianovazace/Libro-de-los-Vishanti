// ============================================================
// RUNS COMPLETOS EN USA (Flash y Green Arrow): una tarjeta por número.
// Serie: { vol, nombre, anios, era, rangos:[[desde,hasta,eraOpcional]], numeros:[n], extras:[texto], verificado }
// era: pre-crisis | post-crisis | nuevos-52 | renacimiento | infinite-frontier | dawn-of-dc
// nombre + numero forman el título (clave del progreso del usuario: NO CAMBIAR una vez publicado).
// verificado:false => anuales/especiales o cortes de era a confirmar contra GCD/Whakoom.
// Flash: rangos según Wikipedia "The Flash (comic book)" (dic. 2026).
// ============================================================
function construirEntradasRun(series, categoria, etiquetaPoster) {
    const out = [];
    series.forEach(s => {
        const items = [];
        (s.numeros || []).forEach(n => items.push({ t: "#" + n, era: s.era }));
        (s.rangos || []).forEach(([a, b, e]) => { for (let i = a; i <= b; i++) items.push({ t: "#" + i, era: e || s.era }); });
        (s.extras || []).forEach(x => items.push({ t: x, era: s.era }));
        items.forEach(it => {
            const titulo = s.nombre + " " + it.t;
            out.push({
                titulo, categoria, subtipo: s.vol + "," + it.era, tipo: "Cómic",
                poster: "https://placehold.co/300x450?text=" + encodeURIComponent(titulo).replace(/%20/g, "+")
            });
        });
    });
    return out;
}
const FLASH_SERIES = [
    { vol: "showcase", nombre: "Showcase", anios: "1956-1958", era: "pre-crisis", numeros: [4, 8, 13, 14], verificado: true },
    { vol: "flash-v1", nombre: "The Flash Vol. 1", anios: "1959-1985", era: "pre-crisis", rangos: [[105, 350]], extras: ["Annual #1"], verificado: true },
    { vol: "flash-v2", nombre: "The Flash Vol. 2", anios: "1987-2009", era: "post-crisis", rangos: [[1, 247]], extras: ["#0", "#1,000,000"].concat(Array.from({ length: 13 }, (_, i) => "Annual #" + (i + 1))), verificado: false },
    { vol: "flash-fastest-man-alive", nombre: "The Flash: The Fastest Man Alive", anios: "2006-2007", era: "post-crisis", rangos: [[1, 13]], verificado: true },
    { vol: "flash-rebirth-2009", nombre: "The Flash: Rebirth", anios: "2009-2010", era: "post-crisis", rangos: [[1, 6]], verificado: true },
    { vol: "flash-v3", nombre: "The Flash Vol. 3", anios: "2010-2011", era: "post-crisis", rangos: [[1, 12]], verificado: true },
    { vol: "flash-v4", nombre: "The Flash Vol. 4 (Nuevos 52)", anios: "2011-2016", era: "nuevos-52", rangos: [[1, 52]], extras: ["#0", "#23.1 (Reverse-Flash)", "#23.2 (Grodd)", "#23.3 (The Rogues)", "Annual #1", "Annual #2", "Annual #3", "Annual #4"], verificado: false },
    { vol: "flash-v5", nombre: "The Flash Vol. 5 (Rebirth)", anios: "2016-2023", era: "renacimiento", rangos: [[1, 88], [750, 760], [761, 800, "infinite-frontier"]], extras: ["Rebirth #1", "Annual #1 (2018)", "Annual #2 (2019)", "Annual #3 (2020)", "Annual 2021", "Annual 2022", "One-Minute War Special #1"], verificado: false },
    { vol: "flash-v6", nombre: "The Flash Vol. 6 (Dawn of DC)", anios: "2023-actualidad", era: "dawn-of-dc", rangos: [[1, 31]], extras: ["Bad Moon Rising Special #1", "2024 Annual #1"], verificado: false },
];
const FLASH_ENTRADAS = construirEntradasRun(FLASH_SERIES, "flash-run-usa");

// Botones por volumen para los runs nuevos (la fila de eras está en el HTML; los volúmenes salen de la lista de series).
function poblarBotonesVolumenRun(idRun, series) {
    const caja = document.querySelector('#seccion-' + idRun + ' .filtros-seccion');
    if (!caja) return;
    series.forEach(s => {
        const b = document.createElement('button');
        b.className = 'btn-filtro-run';
        b.setAttribute('data-tipo', s.vol);
        b.textContent = s.nombre + (s.anios ? ' (' + s.anios + ')' : '');
        caja.appendChild(b);
    });
}
