// ============================================================
// FLASH - RUN COMPLETO EN USA (Barry Allen + Wally West)
// Fuente de los rangos: Wikipedia "The Flash (comic book)" (dic. 2026). Cada serie genera una tarjeta por número.
// Campos de serie: vol (clave de filtro), nombre (prefijo del título; NO CAMBIAR: son claves del progreso del usuario),
//   anios, numeros: [{ n, extra }] generados por rangos. verificado:false => anuales/especiales a confirmar contra GCD/Whakoom.
// ============================================================
const FLASH_SERIES = [
    { vol: "showcase", nombre: "Showcase", anios: "1956-1958", numeros: [4, 8, 13, 14].map(n => ({ n: "#" + n })), verificado: true },
    { vol: "flash-v1", nombre: "The Flash Vol. 1", anios: "1959-1985", rangos: [[105, 350]], extras: ["Annual #1"], verificado: true },
    { vol: "flash-v2", nombre: "The Flash Vol. 2", anios: "1987-2009", rangos: [[1, 247]], extras: ["#0", "#1,000,000"].concat(Array.from({ length: 13 }, (_, i) => "Annual #" + (i + 1))), verificado: false },
    { vol: "flash-fastest-man-alive", nombre: "The Flash: The Fastest Man Alive", anios: "2006-2007", rangos: [[1, 13]], verificado: true },
    { vol: "flash-rebirth-2009", nombre: "The Flash: Rebirth", anios: "2009-2010", rangos: [[1, 6]], verificado: true },
    { vol: "flash-v3", nombre: "The Flash Vol. 3", anios: "2010-2011", rangos: [[1, 12]], verificado: true },
    { vol: "flash-v4", nombre: "The Flash Vol. 4 (Nuevos 52)", anios: "2011-2016", rangos: [[1, 52]], extras: ["#0", "#23.1 (Reverse-Flash)", "#23.2 (Grodd)", "#23.3 (The Rogues)", "Annual #1", "Annual #2", "Annual #3", "Annual #4"], verificado: false },
    { vol: "flash-v5", nombre: "The Flash Vol. 5 (Rebirth)", anios: "2016-2023", rangos: [[1, 88], [750, 800]], extras: ["Rebirth #1", "Annual #1 (2018)", "Annual #2 (2019)", "Annual #3 (2020)", "Annual 2021", "Annual 2022", "One-Minute War Special #1"], verificado: false },
    { vol: "flash-v6", nombre: "The Flash Vol. 6 (Dawn of DC)", anios: "2023-actualidad", rangos: [[1, 31]], extras: ["Bad Moon Rising Special #1", "2024 Annual #1"], verificado: false },
];
const FLASH_ENTRADAS = [];
FLASH_SERIES.forEach(s => {
    const nums = [];
    if (s.numeros) s.numeros.forEach(x => nums.push(x.n));
    (s.rangos || []).forEach(([a, b]) => { for (let i = a; i <= b; i++) nums.push("#" + i); });
    (s.extras || []).forEach(x => nums.push(x));
    nums.forEach(n => {
        const titulo = s.nombre + " " + n;
        FLASH_ENTRADAS.push({
            titulo, categoria: "flash-run-usa", subtipo: s.vol, tipo: "Cómic",
            poster: "https://placehold.co/300x450?text=" + encodeURIComponent(s.nombre + " " + n).replace(/%20/g, "+")
        });
    });
});
