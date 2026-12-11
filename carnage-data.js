// ============================================================
// CARNAGE (MARVEL) - RUN COMPLETO EN USA (parte C del run de Spider-Man). Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Series propias, Absolute Carnage y Extreme Carnage con sus tie-ins numerados. Maximum Carnage (crossover de 1993 dentro de ASM/Spectacular/Web) no se repite: ya está en la cartilla de Spider-Man.
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, extras, alias, unico, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado.
// Portadas: ediciones USA de Whakoom (dic. 2026); valor = ruta dentro de https://i1.whakoom.com/large/ (sin .jpg).
// ============================================================
const CARNAGE_PORTADAS = {
    "car-min-alpha": {"#1":"32/06/e502dab8682c4e1eb1abe2720ceaa593"},
    "car-superior": {"#1":"12/20/bb9f11f2813943e9a7c058a1282cac27","#2":"1c/33/18eb509b0ace4de8b422c220893542b4","#3":"33/16/85c90bceab6247d4ba4a1c00a930c034","#4":"31/30/b8a3004421604979b9f0c703a52641e5","#5":"27/34/dc1e06c64519444d93ff813d8f205cba"},
    "car-superior-annual": {"#1":"1b/3e/44fd5c5e1e5546cfb3eb0dd2b781cc0e"},
    "car-min-omega": {"#1":"2f/22/0c4d2b95e17741bdbb32353111632f1e"},
    "car-v1": {"#1":"3c/14/127e2699ee96497391c1714e3aaae9b6","#2":"32/02/485eb1f736a34f20af859af82a411405","#3":"3c/36/104e8d56964d47af9980aa09664e5bba","#4":"12/3f/7ad7bc4993664b679be5b2614c81cddf","#5":"14/1e/c517cd6247ad487da258df32193516d9"},
    "car-axis": {"#1":"0c/2d/416d75bc8ae9490ebf78fa2897a21eab","#2":"16/30/3d96d940d1074d40a8c2834e7b90d518","#3":"07/05/a5b7dc0c2f4a495db0ebbb6a0086815a"},
    "car-vs-deadpool": {"#1":"19/28/d67615a0fa8e417c9c61ce3a6238ebbe","#2":"26/2c/0ca85ac0332747d3b9754425169ae026","#3":"01/11/7a8d4f09defe4643bed5cdb695aaeb6d","#4":"34/2e/9c8d734c8e00487eb14e32bc66e9428e"},
    "car-v2": {"#1":"2a/0c/d0dac095e08d4688a111b58578b16ec0","#2":"23/3f/a2f11a54f8df4c54b37cacc332ff623e","#3":"20/2d/654d5213c9fe471e9cf848af8926b028","#4":"06/00/8ceb04b8d676470e8fc0c8059109042a","#5":"26/33/3221272563314b52806eee4815877cc3","#6":"2c/06/4414d2c591d048278e80b7d3ecd8b687","#7":"19/32/185b423f2e22498bbe09eb320816f9df","#8":"19/3a/5b63e56051f3425fbfbfbd1a0660c90c","#9":"27/11/e14ad6028bf54ee585c8e1a8d0ec373c","#10":"21/36/e63eb934f6794b7fbabe455feac2c334","#11":"05/2b/eb00c43e4a014a3facef970f0a780340","#12":"3a/2a/f69ae794d4f44df8aa5d4a3f0acb8d61","#13":"36/14/8e3efaa89fd8473fba377c7da10c9297","#14":"32/22/fd23a4dee9a24da78607e90011caa8fb","#15":"19/12/f6e931acf11742a5ac5aef4ce50b97b9","#16":"24/3e/c25c409e9a7c4dd295c76cb0fc944bbe"},
    "car-absolute": {"#1":"09/09/a695fa6651c14c62b76ec765a5dc41dd","#2":"0e/3a/a734d43e67dd445eb2e8507bdafd2bc0","#3":"08/11/508369cd33fd49858b086f72d2164108","#4":"16/32/7fcdf2d3ae5f4e798da661550ca1b6d5","#5":"1a/1f/1f821a0d2d9440f6b0496686537d96c7"},
    "car-ac-avengers": {"#1":"3a/08/d44d30f1f93a424bbe959dac21b3a32a"},
    "car-ac-separation": {"#1":"19/3e/677f11ea740740449473d3aa26e33f61"},
    "car-ac-hulk": {"#1":"0a/2b/825671471bd845a2a3f845d078c1a0dd"},
    "car-ac-weapon-plus": {"#1":"24/2f/2c717538eb4a4fa2a5279c438a067dd2"},
    "car-ac-scream": {"#1":"1a/2e/a1e48c1875214eeb8c66ce84a8b31b56","#2":"17/08/a9d26092feb54de1abef6fe7d09866cf","#3":"32/01/92dfc92dc2d445e08b808a4240a3848a"},
    "car-ac-captain-marvel": {"#1":"37/12/cc69bf38604c49aa8ca2738cc9daf1c0"},
    "car-ac-miles": {"#1":"01/07/0feac479a4e04d72936633ff224230c5","#2":"01/3a/135a453fe80d4ddca59471273ff2b567","#3":"11/0d/bc678931fe904ecb890b8195698cf6c6"},
    "car-ac-deadpool": {"#1":"2d/27/1ae8cdf8efac4b648953dc7a63d0694c","#2":"25/00/aabd12df7e6c4f16815dc00db19070a0","#3":"28/29/8c86120872194730b28fc6727c147130"},
    "car-ac-ghost-rider": {"#1":"28/32/2b31476ecf32489c92cb0f856eef762b"},
    "car-ac-symbiote-sm": {"#1":"2c/26/807f91b96a8e40709118c5da7252cb85"},
    "car-scream-curse": {"#1":"36/27/5756e0f6554c494c9e5a5209d06827ce","#2":"17/30/fe80798235594a8eafc35d4ea4ac93d0","#3":"12/13/9c44cde90eb549339ac37aebcda49f1c","#4":"22/3d/ec2dcfb574c5475387bd59120e24a8e2","#5":"3c/0c/4de8010344c747af99fdb534dca5bd13","#6":"0f/03/8344ae89d10f43af8f018fda852ce78e"},
    "car-ruins": {"#1":"0d/0d/7e98aa758e1d4acc98f08a266f41e939"},
    "car-wonderful-life": {"#1":"04/2d/5d854b953eea4a4dbf2d745412eade6e"},
    "car-mind-bomb": {"#1":"11/12/db7b88c8baee4861b35d274ba20ae65c"},
    "car-kib-gwenom": {"#1":"19/27/f1f89e1666e04a4cbe676843194e646f","#2":"2f/19/381382115bf04f398ba0fc83edeb1563","#3":"14/25/ed91ea0d3d8e461da341c56d2a2eeda4"},
    "car-bwb": {"#1":"35/2f/0ccc0c0f55ca491f9751f14a8888d080","#2":"38/02/f090de163c0242d194cbaa74a2b41b98","#3":"27/14/c4c7f2914d744b1c97a5f37ba989c3b3","#4":"0b/09/232c0ddc682d4d1b8b34f89c622023f8"},
    "car-ec-alpha": {"#1":"31/2a/fb13f67750d14c7eb261118b768a1a2c"},
    "car-ec-scream": {"#1":"1e/0f/2212902a14cf4d4e98648a95fc551535"},
    "car-ec-phage": {"#1":"1e/1b/a5059887e3e9465c82e77f118401fc20"},
    "car-ec-lasher": {"#1":"09/33/85551cc523d34d699e64efb0b6a57f5e"},
    "car-ec-riot": {"#1":"20/1a/584f2313b30d44aa9894ed20ff97a550"},
    "car-ec-toxin": {"#1":"36/3d/e4e4201ecc7b424e89fe120321ab38ae"},
    "car-ec-agony": {"#1":"18/29/eab0baa47dd849a08c9fb46b1e1241d5"},
    "car-ec-omega": {"#1":"23/3a/98d1b1190d34464aa05ee4b3206f73bc"},
    "car-forever": {"#1":"1f/0d/bedc23cc9b9b4157a0dd5c076b33a4e9"},
    "car-v3": {"#1":"27/10/680327d57f7249d48f27daf653472ab9","#2":"24/3c/f4a8f91808d847c5aa25c80e91cb5296","#3":"29/23/636783f159cc49e3bc8f33cd06326ec5","#4":"33/0e/12150df55f0647759ba820f36b2e96d5","#5":"06/3a/cfa0e9fc73094e72a925472ba849fe46","#6":"38/0a/bbce4879da4b418891e67e0d8044b297","#7":"3b/19/ae8b56547aa740ce91235ab489cfc2ff","#8":"14/1e/12ef1d469d2941a5b639cf9524132950","#9":"35/3a/e31248811e4a45e2b4f79804ffa5af5e","#10":"2b/2b/dfdcbb230e0b40f09457fd43ce43a834","#11":"2b/0a/c8d539a5bd0842d88c5f9df4beff86a7","#12":"3d/25/5be9009f20c24e1796f1e92cc18246a4","#13":"3f/1b/c6252f7bf1734b5bb834b14434533485","#14":"2b/27/f803622ce05c46e59ff6c49ccbb0dfe7"},
    "car-reigns-alpha": {"#1":"36/0b/83cf4b4c14714d9d8b823995842fecfb"},
    "car-reigns-omega": {"#1":"2f/13/d4ea782664784929a6b234af6d1714bd"},
    "car-cult-misery": {"#1":"38/2f/71ca11f83187432f8efc7a7e443cff4c","#2":"28/13/fb6c73ba267c47aba6818dd7970e55fc","#3":"26/3f/a52433dfdf1f48acb251621cab16cd07","#4":"24/2d/957fd838a7464405a474e6796f9d3b45","#5":"14/31/4b6deebbc63f42629c8859cfbbc13e75"},
    "car-web-of": {"#1":"23/37/417fede169cf49f6a757dfcadfc3ebf5"},
    "car-v4": {"#1":"36/14/62f08b3ac9b841998408d38d1653ab63","#2":"06/1c/86f3322233b64dd9a0fb3c1acda4ab88","#3":"2c/3a/acde4cdf2fc24a2faf9dc34a20c03f0f","#4":"1c/25/203abe272854464a8673c7937b1018b8","#5":"28/20/955812f310c5456eb6bfccf6c486d6a9","#6":"3f/21/c61cfa0e5d8843a7ba10f9ec73f58b3d","#7":"3c/1d/8807b88649834bc78a504a85c2a05aca","#8":"00/04/a4283dbda7874bcb98801a8c642e627c"},
    "car-eddie-brock": {"#1":"37/12/910992b3b066490c8e709931f1a95a8d","#2":"3a/06/3f28b0c465184c33aa0a684b8ae10a2c","#3":"19/14/1fbf478561694f028dd87b0cc43db7d0","#4":"3e/3a/5bc0e7a8866740429e22fd6f0cc7cf83","#5":"3e/2a/7c875d4e4e1c470285be96f5ed1c11b3","#6":"1c/15/54d621c685904f669312b8a792734440","#7":"39/2f/07d5d1dfb0c24935a34cadf50e474688","#8":"3d/33/b9824c287ae140a09187742b1bfec3ed","#9":"10/1f/79d0d32bca1742cdbb75c128ae33e721","#10":"17/36/456e683becd1474399a89536f3de8a16"}
};
const CARNAGE_SERIES = [
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "car-min-alpha", nombre: "Minimum Carnage: Alpha", anios: "2013", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "car-superior", nombre: "Superior Carnage", anios: "2013", era: "marvel-actualidad", rangos: [[1,5]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "car-superior-annual", nombre: "Superior Carnage Annual", anios: "2013", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "car-min-omega", nombre: "Minimum Carnage: Omega", anios: "2013", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
    { vol: "car-v1", nombre: "Carnage Vol. 1", anios: "2010-2011", era: "marvel-actualidad", rangos: [[1,5]], alias: ["Carnage Vol. 2010"], verificado: true },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "car-axis", nombre: "AXIS: Carnage", anios: "2014", era: "marvel-actualidad", rangos: [[1,3]], verificado: false },
    { vol: "car-vs-deadpool", nombre: "Deadpool vs. Carnage", anios: "2014", era: "marvel-actualidad", rangos: [[1,4]], verificado: true },
    { vol: "car-v2", nombre: "Carnage Vol. 2", anios: "2015-2016", era: "marvel-actualidad", rangos: [[1,16]], alias: ["Carnage Vol. 2015"], verificado: true },
    { vol: "car-absolute", nombre: "Absolute Carnage", anios: "2019", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "car-ac-avengers", nombre: "Absolute Carnage: Avengers", anios: "2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ac-separation", nombre: "Absolute Carnage: Separation Anxiety", anios: "2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ac-hulk", nombre: "Absolute Carnage: Immortal Hulk", anios: "2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ac-weapon-plus", nombre: "Absolute Carnage: Weapon Plus", anios: "2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ac-scream", nombre: "Absolute Carnage: Scream", anios: "2019", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "car-ac-captain-marvel", nombre: "Absolute Carnage: Captain Marvel", anios: "2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ac-miles", nombre: "Absolute Carnage: Miles Morales", anios: "2019", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "car-ac-deadpool", nombre: "Absolute Carnage vs. Deadpool", anios: "2019", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "car-ac-ghost-rider", nombre: "Absolute Carnage: Ghost Rider - Symbiote of Vengeance", anios: "2019", era: "marvel-actualidad", rangos: [[1,1]], alias: ["Absolute Carnage: Symbiote of Vengeance"], unico: true, verificado: true },
    { vol: "car-ac-symbiote-sm", nombre: "Absolute Carnage: Symbiote Spider-Man", anios: "2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "car-scream-curse", nombre: "Scream: Curse of Carnage", anios: "2019", era: "marvel-actualidad", rangos: [[1,6]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "car-ruins", nombre: "Ruins of Ravencroft: Carnage", anios: "2020", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "car-wonderful-life", nombre: "Carnage: It's a Wonderful Life", anios: "2020", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "car-mind-bomb", nombre: "Carnage: Mind Bomb", anios: "2020", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
    { vol: "car-kib-gwenom", nombre: "King in Black: Gwenom vs. Carnage", anios: "2021", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "car-bwb", nombre: "Carnage: Black, White & Blood", anios: "2021", era: "marvel-actualidad", rangos: [[1,4]], verificado: false },
    { vol: "car-ec-alpha", nombre: "Extreme Carnage Alpha", anios: "2021", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ec-scream", nombre: "Extreme Carnage: Scream", anios: "2021", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ec-phage", nombre: "Extreme Carnage: Phage", anios: "2021", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ec-lasher", nombre: "Extreme Carnage: Lasher", anios: "2021", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ec-riot", nombre: "Extreme Carnage: Riot", anios: "2021", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ec-toxin", nombre: "Extreme Carnage: Toxin", anios: "2021", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ec-agony", nombre: "Extreme Carnage: Agony", anios: "2021", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-ec-omega", nombre: "Extreme Carnage Omega", anios: "2021", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-forever", nombre: "Carnage Forever", anios: "2022", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-v3", nombre: "Carnage Vol. 3", anios: "2022-2023", era: "marvel-actualidad", rangos: [[1,14]], verificado: true },
    { vol: "car-reigns-alpha", nombre: "Carnage Reigns Alpha", anios: "2023", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-reigns-omega", nombre: "Carnage Reigns Omega", anios: "2023", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-cult-misery", nombre: "Cult of Carnage: Misery", anios: "2023", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "car-web-of", nombre: "Web of Carnage", anios: "2023", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "car-v4", nombre: "Carnage Vol. 4", anios: "2023-2024", era: "marvel-actualidad", rangos: [[1,8]], verificado: true },
    { vol: "car-eddie-brock", nombre: "Eddie Brock: Carnage", anios: "2025", era: "marvel-actualidad", rangos: [[1,10]], verificado: true },
];
CARNAGE_SERIES.forEach(s => { s.portadas = CARNAGE_PORTADAS[s.vol]; });
const CARNAGE_ENTRADAS = construirEntradasRun(CARNAGE_SERIES, "carnage-run-usa");
poblarBotonesVolumenRun("carnage-run-usa", CARNAGE_SERIES);
