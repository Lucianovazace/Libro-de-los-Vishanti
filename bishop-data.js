// ============================================================
// BISHOP (MARVEL) - RUN EN USA (miniseries y series propias del mutante del futuro: Bishop 1994, Bishop: XSE, Bishop: The Last X-Man, Gambit & Bishop, The Times & Life of Lucas Bishop, War College y Bishop 2026). Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver alpha-flight-data.js / havok-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "bi-"; constantes: BISHOP_*.
// Numeración de volúmenes = Comic Vine: Bishop 1994 (4050-5277), Bishop: XSE (4050-11200), Bishop: The Last X-Man (4050-6352), Gambit & Bishop (4050-10906), Gambit & Bishop: Alpha (4050-61164), The Times & Life of Lucas Bishop (4050-25714), Bishop: War College (4050-148091), Bishop 2026 (4050-172749).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload y a ojo).
// Sin cargar: Gambit & Bishop: Genesis (CV 61165, recopilatorio/TPB), Uncanny X-Men: The Coming of Bishop (reimpresión), True Believers: Bishop (reimpresión), Bishop: War Collage (CV 153505, variante), ediciones extranjeras (Panini), tomos, apariciones en X-Men / Uncanny X-Men / X-Factor / Deadpool.
// ============================================================
const _CLBI = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const BISHOP_PORTADAS_REL = {
    "bi-94":{"#1":"0/4/35936-5277-40119-1-bishop.jpg","#2":"0/4/36145-5277-40362-1-bishop.jpg","#3":"0/4/36260-5277-40491-1-bishop.jpg","#4":"0/4/36376-5277-40626-1-bishop.jpg"},
    "bi-xse":{"#1":"0/4/65076-11200-98073-1-bishop-xse.jpg","#2":"0/4/65077-11200-98074-1-bishop-xse.jpg","#3":"0/4/65078-11200-98075-1-bishop-xse.jpg"},
    "bi-lxm":{"#1":"0/4/50356-6352-65813-1-bishop-the-last-x-m.jpg","#2":"0/4/50357-6352-65814-1-bishop-the-last-x-m.jpg","#3":"0/4/50358-6352-65815-1-bishop-the-last-x-m.jpg","#4":"0/574/162139-6352-112324-1-bishop-the-last-x-m.jpg","#5":"0/4/40985-6352-46258-1-bishop-the-last-x-m.jpg","#6":"0/4/50359-6352-65816-1-bishop-the-last-x-m.jpg","#7":"0/4/50360-6352-65817-1-bishop-the-last-x-m.jpg","#8":"0/4/50361-6352-65818-1-bishop-the-last-x-m.jpg","#9":"0/4/50362-6352-65819-1-bishop-the-last-x-m.jpg","#10":"0/4/50363-6352-65820-1-bishop-the-last-x-m.jpg","#11":"0/4/50364-6352-65821-1-bishop-the-last-x-m.jpg","#12":"0/574/162140-6352-112325-1-bishop-the-last-x-m.jpg","#13":"0/4/50365-6352-65822-1-bishop-the-last-x-m.jpg","#14":"0/4/50366-6352-65823-1-bishop-the-last-x-m.jpg","#15":"0/4/50367-6352-65824-1-bishop-the-last-x-m.jpg","#16":"0/4/50368-6352-65825-1-bishop-the-last-x-m.jpg"},
    "bi-gb":{"#1":"0/4/61061-10906-94056-1-gambit-amp-bishop.jpg","#2":"0/4/61062-10906-94057-1-gambit-amp-bishop.jpg","#3":"0/4/61063-10906-94058-1-gambit-amp-bishop.jpg","#4":"0/4/61064-10906-94059-1-gambit-amp-bishop.jpg","#5":"0/4/61065-10906-94060-1-gambit-amp-bishop.jpg","#6":"0/4/61066-10906-94061-1-gambit-amp-bishop.jpg"},
    "bi-gba":{"#1":"2/26954/510280-2001_gtb_0__son_of_the_atom_alpha.jpg"},
    "bi-tl":{"#1":"2/28266/701825-x_men_bishop__001.jpg","#2":"0/9116/746773-2.jpg","#3":"0/9116/773871-3.jpg"},
    "bi-wc":{"#1":"11144/111442876/8812224-opiol.jpg","#2":"11144/111442876/8861555-bishopwarcollege2023002_preview-page-001-scaled.jpg","#3":"11143/111431054/8913489-bishop-warcollege03%28of05%29-000.jpg","#4":"11/110017/8953683-wwww.jpg","#5":"11/110017/8969829-wwww.jpg"},
    "bi-26":{"#1":"11161/111615891/10093817-cover.jpg","#2":"11161/111615891/10139929-cover.jpg","#3":"11161/111615891/10161981-cover.jpg","#4":"11161/111615891/10194862-cover.jpg","#5":"11161/111615891/10221549-cover.jpg"}
};
const BISHOP_PORTADAS = {};
Object.keys(BISHOP_PORTADAS_REL).forEach(v => { BISHOP_PORTADAS[v] = {}; Object.keys(BISHOP_PORTADAS_REL[v]).forEach(k => { BISHOP_PORTADAS[v][k] = _CLBI + BISHOP_PORTADAS_REL[v][k]; }); });
const BISHOP_EM1 = "marvel-edad-moderna-1", BISHOP_EM2 = "marvel-edad-moderna-2", BISHOP_EA = "marvel-actualidad";
// Bishop: The Last X-Man: #1-3 (oct.-dic. 1999) Moderna I; #4-16 (ene. 2000 - ene. 2001) Moderna II.
const BISHOP_LXM_NUMEROS = [];
for (let n = 1; n <= 16; n++) BISHOP_LXM_NUMEROS.push([n, n <= 3 ? BISHOP_EM1 : BISHOP_EM2]);
const BISHOP_SERIES = [
    {"vol":"bi-94","nombre":"Bishop Vol. 1","anios":"1994-1995","era":BISHOP_EM1,"rangos":[[1,4]],"alias":["Bishop (1994)"],"estricto":true,"verificado":true},
    {"vol":"bi-xse","nombre":"Bishop: XSE","anios":"1998","era":BISHOP_EM1,"rangos":[[1,3]],"alias":["Bishop: Xavier Security Enforcers"],"estricto":true,"verificado":true},
    {"vol":"bi-lxm","nombre":"Bishop: The Last X-Man","anios":"1999-2001","era":BISHOP_EM1,"numeros":BISHOP_LXM_NUMEROS,"estricto":true,"verificado":true},
    {"vol":"bi-gba","nombre":"Gambit & Bishop: Alpha","anios":"2001","era":BISHOP_EM2,"rangos":[],"extras":["#1"],"unico":true,"estricto":true,"verificado":false},
    {"vol":"bi-gb","nombre":"Gambit & Bishop","anios":"2001","era":BISHOP_EM2,"rangos":[[1,6]],"alias":["Gambit and Bishop","Gambit & Bishop: Sons of the Atom"],"estricto":true,"verificado":true},
    {"vol":"bi-tl","nombre":"X-Men: The Times & Life of Lucas Bishop","anios":"2009","era":BISHOP_EM2,"rangos":[[1,3]],"alias":["X-Men: The Times and Life of Lucas Bishop"],"soloNombre":true,"estricto":true,"verificado":true},
    {"vol":"bi-wc","nombre":"Bishop: War College","anios":"2023","era":BISHOP_EA,"rangos":[[1,5]],"estricto":true,"verificado":true},
    {"vol":"bi-26","nombre":"Bishop Vol. 2","anios":"2026","era":BISHOP_EA,"rangos":[[1,5]],"alias":["Bishop (2026)"],"estricto":true,"verificado":true}
];
BISHOP_SERIES.forEach(s => { s.portadas = BISHOP_PORTADAS[s.vol]; });
const BISHOP_ENTRADAS = construirEntradasRun(BISHOP_SERIES, "bishop-run-usa");
poblarBotonesVolumenRun("bishop-run-usa", BISHOP_SERIES);
