// ============================================================
// SCARLET WITCH (MARVEL) - RUN COMPLETO EN USA. Una tarjeta por número, series en orden de publicación.
// Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js (cargar después de flash-data.js y antes de script.js).
// Formato y sincronización con tomos: ver spiderman-data.js / x-force-data.js.
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "sw-"; constantes: SW_*.
// Numeración y portadas: ediciones USA de Whakoom (dic. 2026).
// ============================================================
const SW_PORTADAS = {
    "sw-v1": {"#1":"12/39/e568a8b2730142e6a288d6d92b464ed8","#2":"38/32/02554752c65c42ee823a63165248323d","#3":"30/33/b9f4e25b61d34d949ab8d7b22ee19c9c","#4":"33/38/b2ef8a00bc7f45bb85a551db767be5d0"},
    "sw-v2": {"#1":"29/36/6951d48b5a854c01917270263bf7ece2","#2":"37/34/9f0aadac75ee43eda1521fb824743cb2","#3":"34/12/f6a7fd57eb5c4e65981e0782bc557f11","#4":"2f/11/7c1d0a733e244db3b4d1209e4ee67ecd","#5":"32/1f/bc7a6a02f68045c19ebfbf273806e414","#6":"00/0a/602f40e2b9e84c4dad76c0c409e256eb","#7":"3c/1e/92cb1fbeb606435580f92fa41282f3de","#8":"0c/3e/7b219696c3454fc18baa2788ee5d5304","#9":"09/14/0cf2d55a1ca5419a944e9f0c2c2dc0e4","#10":"26/39/a7776a78d5a14be78afc1677169e02cf","#11":"37/30/b566e6906d10491c8b7e17731eb247b2","#12":"29/02/c03142dc31e849bfb337f8f68ab21876","#13":"2e/0f/688dd4f03571449ea81194f068ec1984","#14":"36/2c/b93e49c30ea64023affae6da073f77d2","#15":"05/2a/df260365541743179cdece61125ff558"},
    "sw-v3": {"#1":"25/15/da6feec0ad5b4c40ab437378481cf651","#2":"2c/09/f7febff6458645a4935eedc201db5dc9","#3":"13/28/0c6deb19e56a48e69174f0882ad70618","#4":"31/32/cbf176f3b5104f339fb8634af3178002","#5":"34/14/919f29095cd2464bb0eb7ce154e01f26","#6":"10/33/95aba138550e4214be7ced8a9b1eebcc","#7":"0f/3d/4303d83a04b7460292cf218556c0037c","#8":"0f/1e/0c3d8189430945da8a1a940e439ef736","#9":"01/03/1dff273a527c4867bb9987580b4215a9","#10":"2f/04/9f9cf58ebf9641a4b5f26c9450326c20"},
    "sw-ann": {"#1":"39/0b/38684c5b2b3c462f87117084479fb95c"},
    "sw-swq": {"#1":"25/3a/8b99eb83973b4b4589cf96d557c690e9","#2":"34/24/0801201620034fb2ab0a986a33c36c09","#3":"0e/1a/cda8810091d4482d9ed04fef3b75384c","#4":"06/3d/3cf3c12408c94c96a4237af545cdd218"},
    "sw-v4": {"#1":"14/1e/ce852634da174aa3b486bedf4ee7ce7d","#2":"28/29/fd86e8831bc64008bc6c462bbc733267","#3":"12/3d/6c68f528e29c42509843048b422f12c5","#4":"0f/07/18e33b6b96194536bd9c9bf9286af3a0","#5":"0b/34/5449fbc4db76421f9caa49bd57903b60","#6":"17/26/eb32c00a14bb4cf49d589e24ed07d67e","#7":"1d/10/8140f1f0ebab4400a787020592257030","#8":"24/3c/32f128ee5d6e4885b3df831f919b69d5","#9":"1b/11/a47d689ade044c8fa0eee1f82d17b5fb","#10":"03/02/a55dbe9cdddb479abfc41631a6050c97"}
};
const SW_SERIES = [
    {"vol":"sw-v1","nombre":"Scarlet Witch Vol. 1","anios":"1994","era":"marvel-edad-moderna-1","rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"sw-v2","nombre":"Scarlet Witch Vol. 2","anios":"2015-2017","era":"marvel-actualidad","rangos":[[1,15]],"estricto":true,"verificado":true},
    {"vol":"sw-v3","nombre":"Scarlet Witch Vol. 3","anios":"2023","era":"marvel-actualidad","rangos":[[1,10]],"estricto":true,"verificado":true},
    {"vol":"sw-ann","nombre":"Scarlet Witch Annual (2023)","anios":"2023","era":"marvel-actualidad","rangos":[[1,1]],"estricto":true,"verificado":true},
    {"vol":"sw-swq","nombre":"Scarlet Witch & Quicksilver","anios":"2024","era":"marvel-actualidad","rangos":[[1,4]],"estricto":true,"verificado":true},
    {"vol":"sw-v4","nombre":"Scarlet Witch Vol. 4","anios":"2024-2025","era":"marvel-actualidad","rangos":[[1,10]],"estricto":true,"verificado":true}
];
SW_SERIES.forEach(s => { s.portadas = SW_PORTADAS[s.vol]; });
const SW_ENTRADAS = construirEntradasRun(SW_SERIES, "scarlet-witch-run-usa");
poblarBotonesVolumenRun("scarlet-witch-run-usa", SW_SERIES);
