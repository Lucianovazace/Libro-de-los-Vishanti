// ============================================================
// LOBO (DC) - RUN EN USA (complemento). Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// NO SE DUPLICA lo ya cargado en otros runs (eventos-dc-data.js): Omega Men #1-38 (incluye la primera aparición, #3), Lobo #1-4 (1990, The Last Czarnian),
// Lobo's Back #1-4 (1992), Lobo: Unbound #1-6 (2003-04) y DC K.O.: Wonder Woman vs. Lobo #1 (2025).
// Este run carga el complemento confirmado en Whakoom (existencia, numeración y portadas): Lobo Vol. 2 (1993-99, #0-64 + #1,000,000), anuales, miniseries,
// especiales y cruces (Batman/Lobo, Superman vs. Lobo, Crush & Lobo, Authority/Lobo, Hitman/Lobo...), Lobo Vol. 3 (2014-15 Nuevos 52) y Lobo Vol. 4 (2026).
// Orden de publicación (la cronología interna de Lobo no difiere).
// NO CARGADO: Lobo (Dell, western de 1965) y The Legend of Lobo (Gold Key) por ser otro personaje; Lobo the Duck (Amalgam Marvel/DC); Lobo Facsimile Edition (reimpresión);
// tomos y colecciones (Greatest Hits, Bounty Hunting for Fun and Profit TPB, Portrait of a Bastich, etc.); Lobo (2017) Rebirth / "Bad Ass": no existe como serie
// o especial en Whakoom ni Wikipedia/dcuguide (solo apariciones en Justice League vs. Suicide Squad y Hal Jordan and the GLC), pendiente de confirmar.
// Alias: Lobo Vol. 2 usa el alias "Lobo" (Contiene que citan "Lobo #N"); la desambiguación con Lobo (1990, eventos-dc) la hace el año del Contiene.
// Fuentes: Whakoom (existencia, numeración y portadas), dcuguide.com/Lobo_Chronology y Wikipedia (fechas), dic. 2026.
// ============================================================
const LOBO_PORTADAS = {
    "lb-xmas": {"#1":"3f/17/7b370e7f9a954665a97e19c90b108bbd"},
    "lb-blazing": {"#1":"14/01/fe81de53fe754a2e9c282ed6cc6e1344"},
    "lb-infanticide": {"#1":"1a/2d/138e87deacb54352a0152e9d0ea89055","#2":"23/20/6bcdf61482db4b089f681b0e78047092","#3":"02/0f/3efa1fdfa6f84e7799d3883c03a33882","#4":"32/2b/58a0700758f64db480f64f8108f576aa"},
    "lb-conv": {"#1":"10/36/34a609c8f4124ccbadb0f9acce6fa9fa"},
    "lb-gladiators": {"#1":"36/15/27c0ebebd3714f5f888462b64b7aedcd","#2":"11/01/8e64488a0292428eaef18f5563985e15","#3":"3f/3b/811a19b6c7fb406b928d470b3331a7d1","#4":"10/31/8d091177dab8436a8d80cbb88298895d"},
    "lb-portrait": {"#1":"38/1b/d1a5d67cfdbb412c828a4f09be9860ad"},
    "lb-annual": {"#1":"05/01/577901b7305e4c12aed2ac84ce00dc28","#2":"17/02/7420dc447d9145eea8c0b6bdef01c392","#3":"32/2b/b2b799efc78f4fb59dec19e52462bdea"},
    "lb-v2": {"#0":"32/39/3c6db8460b25481d813b9a0007c21a1c","#1":"0d/1e/4eefdf006d1743bc8411f8177d1cf381","#2":"14/32/0b4a9dd14a51492a811a2a650859319b","#3":"05/1f/f1ef7eaf16be41df953e0863d0b91bae","#4":"3a/01/189e899c82fe4ebab7a8f675fa0443e2","#5":"28/34/dcf63fe1b12946bc8b1af1d4c94a3d51","#6":"3e/22/1e7e3a7d17b047ba99f0b162f5690635","#7":"0e/0c/1e48b3af83dc413aa8485b8c89ad14cb","#8":"22/3b/291e010deab7459ea615f300d15a169f","#9":"17/1b/02d4fe07a1c542a795ac7b1f66c29700","#10":"0c/2d/48047b0562b94f2a82a036d7c1496166","#11":"33/13/a44586ca7fed4461897aacfeebec4831","#12":"0e/24/5733e0ab164344a6a047a8cf4c5b2eeb","#13":"14/09/4b481acdb9bc416a8ac28858e0f25af4","#14":"1c/0b/c1f04c9d877143cbb0cece627c5c7681","#15":"3b/0c/43e511114e464c2abf48ecff4c87cb62","#16":"0b/1a/19d6e54334ba4e52be036ff086cc8cc6","#17":"1f/28/7afb05dcc0804bd9a05ca447c1662b3d","#18":"00/1c/88c9cb7720cb4b919e1eb98c831dbb01","#19":"26/11/af9b264be7f5496aa4c2a17158e776f3","#20":"02/1e/a5998866f9f34b7da6b84b1477e0a94e","#21":"30/00/9996d0a37d67416baf45aee2f894dc1d","#22":"35/2d/a0a73ecf6b4940429c1a81d188e7ebc4","#23":"28/27/46f7f98e53744ee5a569f4627e429fec","#24":"17/22/8fa061e3d2374ad8ab6c26d07a680ebc","#25":"13/1f/7d5c2f87f8e44fee9f1cedbff12e5cd5","#26":"03/0a/879f2c7ba9304d92a5111841a33539d8","#27":"15/11/41b6c3ef046246e18d56c72b7405f3bd","#28":"00/19/bfb814b21d354ef9974e6c56a2c45b3f","#29":"0a/06/d9e2995526154c5e8636a749b604ea30","#30":"20/08/be5a2d3159db4104b12b61afc9098542","#31":"2d/00/850297b5f8844cfaa162343bafc4d9ef","#32":"32/12/538c6ce4c2884788904863088e1898f2","#33":"28/01/53d8cdccd9f24c8a9188e07edf6e1c2a","#34":"04/3c/77b8f38af1f7457eb58a1f4da77c1c0a","#35":"02/31/bd658e436c9f404bae0cb7dc530ac9f1","#36":"14/02/236f2e354e134d66bad8b655f0e3525f","#37":"3e/27/73bbf5ed2f6e4587a2895f65ff4e51d7","#38":"1d/26/7a77f68278a64e628025b77aabcd0c95","#39":"11/2e/c04d1d1132d544ec99eb1e23b29157f7","#40":"32/3f/20d35e9593b740628e60d73d8393b0f6","#41":"38/23/18ec845b80fa4aacb5cc7f06c60e777f","#42":"1a/3d/75456b6f99d44a229603ff7f3cb76be4","#43":"34/24/18e512463c1d41cebc7125e582d64590","#44":"0a/08/5eff8f90415847d990c5133e03b5d8e3","#45":"3e/00/e113c7b98bc043df9d726c2cfbe7e9b6","#46":"25/12/f664e28b5a8345a5971cc5c840e0c8fc","#47":"11/3b/ce449094c4f14cf197621e132bd5b44b","#48":"3b/1d/d2d6f304580a4d79a5fcd80cf2a8aa01","#49":"0a/3c/1ccc8f6e4bd14dd593aedbc864162663","#50":"3b/38/01a687851cdd4a58b2d02db3e812a9d5","#51":"15/13/a07bfae723e74528b7ce23d35f987176","#52":"03/30/2dc41cdb75144c618b5d8d7b539c90bc","#53":"3e/39/d072efcd224d4f77ba5754c1ab8c7448","#54":"14/13/3449b59b5b86491ab2c1ffd0a9bda553","#55":"33/19/9b0b1a77b6c14395aa6ffb46ea89452d","#56":"38/23/a044fe1972ad408687d7d9824c060c41","#57":"3f/17/e0c0259f262944c186e27f0f6f3648ec","#58":"37/0e/0969bec9ea6d4439b8790b3c0d07e28b","#59":"1d/28/41f040c2a847443b854918b4393b9d7a","#60":"04/01/f0a3f567bc014fa29f8757b43d53ff29","#61":"31/07/ea47bd52c935456b85361f38c0374687","#62":"09/3e/4ab74c39af3546478391318a27b29171","#63":"30/36/99240dd70b774a3289b2346f1a5f8cdd","#64":"01/0d/c710ff852ae54c80bda8d57865240264","#1,000,000":"38/07/474321baa2a44b3f8ff46b3633d63f62"},
    "lb-gawd": {"#1":"37/19/55d8d094b83c45a8a54f0a068d6d13a3","#2":"2f/17/28e26f9a19e44ad8992354e870bf9c85","#3":"00/05/c6f31c9100da475783af3a585f9383fe","#4":"2f/2a/7fbcc16dad18445aa75972dd425b375b"},
    "lb-chair": {"#1":"1e/35/ff688c32c6a146a698bd43f5c7e77a7f"},
    "lb-deadman": {"#1":"03/0b/7aea4f7c8e1848b8ac2b4f5db36c8af9"},
    "lb-babe": {"#1":"31/3f/57baaeacadd14cff9e245c291cde3174"},
    "lb-bounty": {"#1":"21/27/8f58e8ff2e6d4149b07436fc4c112106"},
    "lb-gallery": {"#1":"0d/36/3a296a13416a4a82ae6cbd3de7a2378b"},
    "lb-roadrunner": {"#1":"17/2a/98ca7eb52bb142099e476d33510ae9c3"},
    "lb-quit": {"#1":"3b/0c/102fbc36c59d45e785d4ce6706b57038"},
    "lb-hollywood": {"#1":"05/1e/19c2e323a06d4b6681debef6e77cbb49"},
    "lb-demon": {"#1":"28/25/c2d70f2bd63d40e98b859b7eefa951fa"},
    "lb-taxes": {"#1":"0f/26/e0b15a609e4648afb0fcdd2c774bf828","#2":"14/36/f984c0b5b1e24970b1f4e18492870fca","#3":"15/10/b8c9a92468cd4cc796b06a026e9317c1","#4":"2d/0e/dc8a164bd29d43b3b2af278022efa1c7"},
    "lb-chained": {"#1":"0e/38/5cf01da903ff4ac0a72bd1531425ef1b"},
    "lb-fragtastic": {"#1":"08/33/30f791e5b06c49028034ed9e20c11adf"},
    "lb-supadv": {"#1":"2f/0b/5eb4b9151f7848649a3bd6af4a963c9f"},
    "lb-hitman": {"#1":"3c/16/2af8544e79ae4e09a680e56af572115e"},
    "lb-auth-jingle": {"#1":"06/0d/d4bc3e7c81b94e36bc4be001ece681c8"},
    "lb-auth-spring": {"#1":"08/30/b8627300cce54d33bd694f768d3e24ed"},
    "lb-batman": {"#1":"21/0e/f720ffda56d84d89878b1c8000ecc337","#2":"3a/02/3cf5458162f84a6d9279d7b4cfec4a14"},
    "lb-highway": {"#1":"2d/0d/ae47fc2462014dbf9a233b14b7071aa2"},
    "lb-v3": {"#1":"30/2f/cfdd4ceaf5974fccbb16483425033182","#2":"17/32/d077fa8fba1f4ae287bf57905ff4bc78","#3":"14/0e/e2bb7f2eb5a14cf79100288be68d7329","#4":"0e/3a/81c347a8b024435c88db9067a1a53e14","#5":"3d/23/396c76ab9c864e4eaf93107255da3197","#6":"14/08/fc5e571ab66744dc8d2914568b7a2d16","#7":"38/31/b1b90e7dc0ed4fcd97decb7d5409eabf","#8":"3b/3a/2da3c8d503cb43f5be23006dd2cd2244","#9":"32/0e/9ca4dadc0acd4e3c8b6143fb3737b6e0","#10":"0c/0a/f7e0d36c853d47429f576421b0e58f4b","#11":"38/30/cccd5c57acb347e0938c91a73dc5450a","#12":"02/2b/71b14e7f80534a9fbbd7d4cd2a57ed87","#13":"3b/1d/0a6cf89b782e485b9d05e9c8cac277a5"},
    "lb-annual3": {"#1":"38/18/fa9fe9d709d846d981cfa13683dd4136"},
    "lb-crush": {"#1":"17/3c/346fe6a3cd6d43e0adbd6380fef98196","#2":"18/06/6a240ffa8f84453994ecbbb33131a140","#3":"1c/03/eb438184ff2b4326a693a519ae788c15","#4":"36/36/4faa8c97ebd24694bb1556beea629e00","#5":"04/05/0323a9edc47f4c06ac8ef5c61491ddcf","#6":"25/2b/b27e2a62aa1547f2a82c1aa13102e97c","#7":"23/2b/4c87b486fd7a4e34b8e720797192cb3a","#8":"35/2b/07ef778fc4a0415a9e8820510ab361c7"},
    "lb-supervs": {"#1":"3e/16/4bd89c36bd4f420fbf871ad747a85686","#2":"14/1b/818c7bc326b0465597539045f2d0effb","#3":"33/3d/c28f31b627844fe19bf7c270ce394e6a"},
    "lb-cancel": {"#1":"2e/23/b5210e2745004d1db78b54990d8f45bb"},
    "lb-v4": {"#1":"21/1f/7c543ddfdcdf4a508408c4d495a66977","#2":"3f/3e/35ae3b807bed47789ed9240c23af378e","#3":"2e/03/c594cee59df648559754975a77524c51","#4":"2a/1c/71c6467e60634bee9679a2effc5e2661","#5":"16/04/a73577982f274672a85a901c3e30dee3","#6":"3d/23/70ceec6f57c04ab79686680d77969e8d","#7":"31/0a/ca8f711caf91498faf1a32fe86b935d4","#8":"15/17/ddc0e348499b4a7ba856283628e3e485","#9":"0a/2f/bd55538680b64d1f9b7d4d4652a2db93","#10":"22/16/a7622ba2d65a40a1886626aed542d16f","#11":"25/0a/03b8ddff618b472f9651aa3713de8e62","#12":"13/29/82a2dcff98954f289e48278b90ec62f9"}
};
const LOBO_SERIES = [
    { vol: "lb-xmas", nombre: "Lobo Paramilitary Christmas Special", anios: "1991", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo: Paramilitary Christmas Special", "The Lobo Paramilitary Christmas Special"], verificado: true },
    { vol: "lb-blazing", nombre: "Lobo: Blazing Chain of Love", anios: "1992", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo Blazing Chain of Love"], verificado: true },
    { vol: "lb-infanticide", nombre: "Lobo: Infanticide", anios: "1992-1993", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, alias: ["Lobo Infanticide"], verificado: true },
    { vol: "lb-conv", nombre: "Lobo Convention Special", anios: "1993", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "lb-gladiators", nombre: "Lobo: Unamerican Gladiators", anios: "1993", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, alias: ["Lobo Unamerican Gladiators"], verificado: true },
    { vol: "lb-portrait", nombre: "Lobo: Portrait of a Victim", anios: "1993", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo Portrait of a Victim"], verificado: true },
    { vol: "lb-annual", nombre: "Lobo Annual Vol. 2", anios: "1993-1995", era: "post-crisis", rangos: [[1, 3]], alias: ["Lobo Annual"], verificado: true },
    { vol: "lb-v2", nombre: "Lobo Vol. 2", anios: "1993-1999", era: "post-crisis", rangos: [[0, 64]], extras: ["#1,000,000"], verificado: true },
    { vol: "lb-gawd", nombre: "Lobo: A Contract on Gawd", anios: "1994", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, alias: ["Lobo A Contract on Gawd"], verificado: true },
    { vol: "lb-chair", nombre: "Lobo in the Chair", anios: "1994", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo: In the Chair"], verificado: true },
    { vol: "lb-deadman", nombre: "Lobo & Deadman: The Brave and the Bald", anios: "1995", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo/Deadman: The Brave and the Bald", "Lobo/Deadman"], verificado: true },
    { vol: "lb-babe", nombre: "Lobo's Big Babe Spring Break Special", anios: "1995", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "lb-bounty", nombre: "Lobo Bounty Hunting for Fun and Profit", anios: "1995", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo: Bounty Hunting for Fun and Profit"], verificado: true },
    { vol: "lb-gallery", nombre: "The Lobo Gallery. Portrait of a Bastich", anios: "1995", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["The Lobo Gallery: Portrait of a Bastich"], verificado: true },
    { vol: "lb-roadrunner", nombre: "Lobo/Road Runner Special", anios: "1995", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: false },
    { vol: "lb-quit", nombre: "Lobo I Quit!", anios: "1995", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo: I Quit!"], verificado: true },
    { vol: "lb-hollywood", nombre: "Lobo goes to Hollywood", anios: "1996", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo Goes to Hollywood"], verificado: true },
    { vol: "lb-demon", nombre: "Lobo / Demon: Helloween", anios: "1996", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo/Demon: Helloween", "Lobo/Demon"], verificado: true },
    { vol: "lb-taxes", nombre: "Lobo: Death and Taxes", anios: "1996-1997", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, alias: ["Lobo Death and Taxes", "Lobo: Death & Taxes"], verificado: true },
    { vol: "lb-chained", nombre: "Lobo: Chained", anios: "1997", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: false },
    { vol: "lb-fragtastic", nombre: "Lobo: Fragtastic Voyage", anios: "1997", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo Fragtastic Voyage"], verificado: true },
    { vol: "lb-supadv", nombre: "Superman Adventures Special - Superman vs. Lobo", anios: "1998", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Superman Adventures Special"], verificado: true },
    { vol: "lb-hitman", nombre: "Hitman Lobo That Stupid Bastich!", anios: "2000", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Hitman/Lobo: That Stupid Bastich!", "Hitman/Lobo"], verificado: true },
    { vol: "lb-auth-jingle", nombre: "The Authority / Lobo: Jingle Hell!", anios: "2003", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["The Authority/Lobo: Jingle Hell", "Authority/Lobo: Jingle Hell"], verificado: true },
    { vol: "lb-auth-spring", nombre: "The Authority / Lobo: Spring Break Massacre!", anios: "2005", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["The Authority/Lobo: Spring Break Massacre", "Authority/Lobo: Spring Break Massacre"], verificado: true },
    { vol: "lb-batman", nombre: "Batman/Lobo: Deadly Serious", anios: "2007", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, alias: ["Batman/Lobo"], verificado: true },
    { vol: "lb-highway", nombre: "Lobo: Highway To Hell", anios: "2010", era: "post-crisis", rangos: [[1, 1]], unico: true, soloNombre: true, alias: ["Lobo: Highway to Hell", "Lobo Highway to Hell"], verificado: true },
    { vol: "lb-v3", nombre: "Lobo Vol. 3", anios: "2014-2015", era: "nuevos-52", rangos: [[1, 13]], verificado: true },
    { vol: "lb-annual3", nombre: "Lobo Annual Vol. 3", anios: "2015", era: "nuevos-52", rangos: [[1, 1]], alias: ["Lobo Annual"], verificado: true },
    { vol: "lb-crush", nombre: "Crush & Lobo", anios: "2021-2022", era: "infinite-frontier", rangos: [[1, 8]], soloNombre: true, alias: ["Crush and Lobo"], verificado: true },
    { vol: "lb-supervs", nombre: "Superman vs. Lobo", anios: "2021", era: "infinite-frontier", rangos: [[1, 3]], soloNombre: true, alias: ["Superman vs Lobo"], verificado: true },
    { vol: "lb-cancel", nombre: "Lobo Cancellation Special", anios: "2024", era: "dawn-of-dc", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: true },
    { vol: "lb-v4", nombre: "Lobo Vol. 4", anios: "2026-actualidad", era: "dawn-of-dc", rangos: [[1, 12]], verificado: true },
];
LOBO_SERIES.forEach(s => { s.portadas = LOBO_PORTADAS[s.vol]; });
const LOBO_ENTRADAS = construirEntradasRun(LOBO_SERIES, "lobo-run-usa");
poblarBotonesVolumenRun("lobo-run-usa", LOBO_SERIES);
