// ============================================================
// MOON GIRL (LUNELLA LAFAYETTE) (MARVEL) - RUN EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver psylocke-data.js / colossus-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "mg-"; constantes: MOONGIRL_*.
// Numeración de volúmenes = Comic Vine: Moon Girl and Devil Dinosaur 2015 (4050-86245, #1-47, cover dates ene. 2016 - nov. 2019), Moon Girl and Devil Dinosaur 2023 (4050-146733, #1-5).
// Portadas: Comic Vine (hotlink scale_medium; verificadas con Image.onload). Sin portada en CV (imagen "blank"): 2015 #21 y 2023 #5 -> placeholder explícito.
// Complemento: "Miles Morales: Spider-Man and Moon Girl" (2022) ya está en miles-morales-data.js (no se duplica).
// Sin cargar: TPB (BFF 2016, Girl-Moon 2017, The Beginning 2019, Full Moon 2020), Devil Dinosaur (1978, con Moon-Boy: otro personaje), apariciones en Totally Awesome Hulk, Marvel Team-Up, Ms. Marvel, etc. (quedan en esos runs).
// ============================================================
const _CLMG = "https://comicvine.gamespot.com/a/uploads/scale_medium/";
const MOONGIRL_PORTADAS_REL = {
    "mg-15":{"#1":"6/67663/4923795-01.jpg","#2":"6/67663/4964853-02.jpg","#3":"6/67663/5020690-03.jpg","#4":"6/67663/5064597-04.jpg","#5":"6/67663/5121920-05.jpg","#6":"6/67663/5173934-06.jpg","#7":"6/67663/5226226-07.jpg","#8":"6/67663/5279595-08.jpg","#9":"6/67663/5342787-09.jpg","#10":"6/67663/5396619-10.jpg","#11":"6/67663/5456970-11.jpg","#12":"6/67663/5501310-12.jpg","#13":"6/67663/5544911-13.jpg","#14":"6/67663/5614009-14.jpg","#15":"6/67663/5665596-15.jpg","#16":"6/67663/5712138-16.jpg","#17":"6/67663/5760993-17.jpg","#18":"6/67663/5820783-18.jpg","#19":"6/67663/5864498-19.jpg","#20":"6/67663/5923782-20.jpg","#22":"6/67663/6029746-22.jpg","#23":"6/67663/6076620-23.jpg","#24":"6/67663/6114092-24.jpg","#25":"6/67663/6155603-25.jpg","#26":"6/67663/6204743-26.jpg","#27":"6/67663/6255283-27.jpg","#28":"6/67663/6303606-28.jpg","#29":"6/67663/6352585-29.jpg","#30":"6/67663/6397225-30.jpg","#31":"6/67663/6458238-31.jpg","#32":"6/67663/6489009-32.jpg","#33":"6/67663/6529673-33.jpg","#34":"6/67663/6572705-34.jpg","#35":"6/67663/6624955-35.jpg","#36":"6/67663/6658481-36.jpg","#37":"6/67663/6695430-37.jpg","#38":"6/67663/6713294-38.jpg","#39":"6/67663/6771030-39.jpg","#40":"6/67663/6819210-40.jpg","#41":"6/67663/6864498-41.jpg","#42":"6/67663/6904579-42.jpg","#43":"6/67663/6939285-43.jpg","#44":"6/67663/6984438-44.jpg","#45":"6/67663/7017553-45.jpg","#46":"6/67663/7054356-46.jpg","#47":"6/67663/7084682-47.jpg"},
    "mg-23":{"#1":"11144/111442876/8745443-tykiti%C3%A8%28ie.jpg","#2":"11144/111442876/8780167-moongirl2022002_preview-1.jpg","#3":"11144/111442876/8812200-fh%2Cfhnbf.jpg","#4":"11144/111442876/8861584-izhwmgfh.jfif.jpg"}
};
const MOONGIRL_PORTADAS = {};
Object.keys(MOONGIRL_PORTADAS_REL).forEach(v => { MOONGIRL_PORTADAS[v] = {}; Object.keys(MOONGIRL_PORTADAS_REL[v]).forEach(k => { MOONGIRL_PORTADAS[v][k] = _CLMG + MOONGIRL_PORTADAS_REL[v][k]; }); });
// Números sin portada en Comic Vine: placeholder explícito (que no herede la del #1)
MOONGIRL_PORTADAS["mg-15"]["#21"] = "https://placehold.co/300x450?text=Moon+Girl+and+Devil+Dinosaur+(2015)+%2321";
MOONGIRL_PORTADAS["mg-23"]["#5"] = "https://placehold.co/300x450?text=Moon+Girl+and+Devil+Dinosaur+(2023)+%235";
const MOONGIRL_EA = "marvel-actualidad";
const MOONGIRL_SERIES = [
    {"vol":"mg-15","nombre":"Moon Girl and Devil Dinosaur (2015)","anios":"2015-2019","era":MOONGIRL_EA,"rangos":[[1,47]],"alias":["Moon Girl and Devil Dinosaur"],"estricto":true,"soloNombre":true,"verificado":true},
    {"vol":"mg-23","nombre":"Moon Girl and Devil Dinosaur (2023)","anios":"2023","era":MOONGIRL_EA,"rangos":[[1,5]],"estricto":true,"soloNombre":true,"verificado":false}
];
MOONGIRL_SERIES.forEach(s => { s.portadas = MOONGIRL_PORTADAS[s.vol]; });
const MOONGIRL_ENTRADAS = construirEntradasRun(MOONGIRL_SERIES, "moon-girl-run-usa");
poblarBotonesVolumenRun("moon-girl-run-usa", MOONGIRL_SERIES);
