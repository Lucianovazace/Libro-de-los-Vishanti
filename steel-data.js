
// ============================================================
// STEEL (John Henry Irons; DC) - RUN EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Antes de cargar se chequeó título por título contra listaMedia y todos los *-data.js: no había nada de la serie propia de Steel cargado
// (solo "Superman: The Man of Steel" y "The Man of Steel" en superman-data.js, que son otra cosa).
// Cargado (Whakoom: existencia, numeración y portadas), orden de publicación:
//   Steel Vol. 1 (1994-98, Louise Simonson / Chris Batista) #0-52 (el #0 es de Zero Hour); Steel Annual (1994-95) #1-2;
//   Steel: The Official Comic Adaptation (1997, prestige de la película con Shaquille O'Neal); Steel Vol. 2 (2011) #1 (Reign of Doomsday, parte 1: Full Circle).
// NO CARGADO: no existe un Steel 2023-24 / Dawn of DC ni una serie propia de Steel en Nuevos 52 o Renacimiento (Whakoom no la tiene; lo de esos años son
// apariciones en Action Comics, Superman y Justice League). Steel Annual #3 no existe (Whakoom: 2 números). Tomos (Steel: The Forging of a Hero,
// Steel: A Celebration of 30 Years), Reign of the Supermen y The Adventures of Superman: Steel (no es una serie del personaje) no se cargan.
// Eras: todo post-crisis (Steel Vol. 2 sale en enero de 2011, antes de Flashpoint/Nuevos 52).
// Alias: Vol. 1 usa el alias por defecto ("Steel", desambiguado por año); el resto va soloNombre.
// Fuentes: Whakoom (portadas, numeración y fechas), dic. 2026; la ausencia de series posteriores se contrastó con búsquedas web (Wikipedia, dc.fandom).
// ============================================================
const STEEL_PORTADAS = {
    "stl-v1": {"#0":"38/0a/26a925d5e211468da66721ee696bf7c8","#1":"39/18/9f2537253a764fe6b19c9ab3dd6c93ba","#2":"18/33/b685bf9c0c0b4fe183b876e5f89e2274","#3":"15/2e/e57085cf4fa746a38ec91429cd52a9fe","#4":"09/1d/f36c518d59be477bbc7e37701e283749","#5":"22/16/357a8c333b0c47a99627ed82c1157ce7","#6":"37/28/5a043ccb8ed14b4db7fc4df12819905c","#7":"0a/0f/8aa607fe9477430c9e6ad49235d1f218","#8":"18/19/e9826a027fc44987863f0c46c94d4d45","#9":"33/00/6a2b8fa69ad84c639bae112871caad18","#10":"11/16/9ba59d67a763476aa14b614d496e0453","#11":"31/2e/475b3970f2c14ba686da790866fc513c","#12":"1c/28/23a4b5d23c7843479b03ae51299606e1","#13":"28/16/1de00af6716a4a7c8f0911a32c8069ee","#14":"3a/08/16fbd380c6dd467ba38a1285688b4ada","#15":"05/3d/ac3d24566aac4f1abdcba41ebddbfeca","#16":"13/01/3426bd3d01474408b3f201f0b8382035","#17":"37/14/58768f2fbb0747258e953a2e4983f906","#18":"04/14/e314f75bd74d4c959ba7d92659f50348","#19":"1a/13/11238ddd6019402eb82e916577e48c01","#20":"36/0f/688bba21c474450a906143b82ce0c1f3","#21":"0c/00/c75f8c1ed20f4ccbae464c8be146af2f","#22":"12/31/eb741b2ecb404e16adc73536021556ed","#23":"34/36/4f7fb04eae5d453b9b20794431eccada","#24":"02/2b/1ec03a8a79a547e5b14c079fbb16881f","#25":"1b/0e/af79e840ab4f4129b40bb9641dc60b1b","#26":"17/0c/d32483c6ead34ad8a952113a84a33d85","#27":"39/2b/93ed22c144794cc790760d434f80ee15","#28":"32/29/f32f5b02a68442b0b4cdcd6865ce657f","#29":"0f/0a/fce8b2ec3d194882bfd2f1897d462909","#30":"15/0b/2b8ee839c0e14e2fa0e0d55c87a9917c","#31":"1b/06/d861215d6f294745b3632b96d2c580f9","#32":"0c/09/7a309ea0c8604a54b497a736ff5867d8","#33":"2f/1d/36674dff4d2245a499d2e1327f0a7c3c","#34":"21/30/2dbd5244fdb647c9a97666bcbf81ac4b","#35":"3c/17/f138bca71f4745869961e63053c4e458","#36":"36/31/4f6903341db54579a88285239969e5a7","#37":"35/13/3cd3fadaecab44a5b9debd147e8e7b16","#38":"36/2a/3f163e6164dd4b1a90b38d2e2d5991ee","#39":"2f/2a/9ae24bfaf7b44cb7acc987b6c994bf6e","#40":"38/3f/0a3c9a4da22c4f658cab06df82051b8b","#41":"2e/2a/a7dc45c60b644fde8a20d7ccd0f8bb9f","#42":"3a/21/903d099bcd1c43b4a2f8fc584dda5786","#43":"2b/1e/95ec6628b4f24bba913f1ef6de71b3c0","#44":"2d/13/1d3ffda5fa1b4be2b5fa788034397c42","#45":"3d/24/f4e453df9d7347e7a62cce4f186afb99","#46":"3c/08/41e81dc3377148a59d3038a979e45582","#47":"21/26/3fa167b64edf4fc3a065cb8f40274fd1","#48":"32/3d/da2bc365ab424a348ef1f4bcde9b92fc","#49":"39/35/6aa2267394994b06ab4d7d601b7aa20d","#50":"32/23/5e850858fcfe408398569204969d2820","#51":"0c/28/8fd3effc15174e7293318a437716999d","#52":"02/30/63f3149f2b1341a0a8facec917accad7"},
    "stl-annual": {"#1":"3e/23/0da88dd051894cc0bbc8696b6063fc2b","#2":"2a/3b/c4fc989d0f744ea7a5d0ca02ae9e7a9f"},
    "stl-film": {"#1":"1a/1d/b07ee3ed3e0a4295b056e05eaeef02a1"},
    "stl-v2": {"#1":"0c/2a/4c54c489a3024d7784a477c34399300e"}
};
const STEEL_SERIES = [
    { vol: "stl-v1", nombre: "Steel Vol. 1", anios: "1994-1998", era: "post-crisis", rangos: [[0, 52]], verificado: true },
    { vol: "stl-annual", nombre: "Steel Annual", anios: "1994-1995", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, verificado: true },
    { vol: "stl-film", nombre: "Steel: The Official Comic Adaptation", anios: "1997", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "stl-v2", nombre: "Steel Vol. 2", anios: "2011", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
];
STEEL_SERIES.forEach(s => { s.portadas = STEEL_PORTADAS[s.vol]; });
const STEEL_ENTRADAS = construirEntradasRun(STEEL_SERIES, "steel-run-usa");
poblarBotonesVolumenRun("steel-run-usa", STEEL_SERIES);
