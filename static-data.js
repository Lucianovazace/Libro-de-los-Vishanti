// ============================================================
// STATIC (Virgil Hawkins; DC / Milestone) - RUN EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Antes de cargar se chequeó título por título contra listaMedia y todos los *-data.js: no había nada de Static cargado
// (tampoco Milestone Forever ni Static Shock).
// Cargado (Whakoom: existencia, numeración y portadas), orden de publicación:
//   Static Vol. 1 (Milestone, 1993-97) #1-45; Static Shock: Rebirth of the Cool (2001) #1-4; Milestone Forever (2010) #1-2;
//   Static Shock (2011-12, Nuevos 52) #1-8; Static: Season One (2021-22) #1-6; Static: Shadows of Dakota (2023-24) #1-7.
// NO CARGADO: Static Shock Special #1 (Whakoom no da fecha ni contenido; sin confirmar), tomos (Trial by Fire, Supercharged, Up All Night,
// DC Finest: Static, Rebirth of the Cool TPB, Season One HC) y apariciones en Icon, Hardware, Blood Syndicate, Worlds Collide, JLA, Teen Titans, etc.
// Alias: Vol. 1 usa el alias por defecto ("Static", desambiguado por año); el resto va soloNombre.
// Eras: Vol. 1, Rebirth y Milestone Forever = post-crisis; Static Shock 2011 = nuevos-52; Season One = infinite-frontier; Shadows of Dakota = dawn-of-dc.
// Fuentes: Whakoom (portadas y numeración), Wikipedia (Static (comics)) y Comic Vine, dic. 2026.
// ============================================================
const STATIC_PORTADAS = {
    "st-v1": {"#1":"0b/10/1ae0653eccfa498a805af9ba2e8d759e","#2":"3a/38/ac36f33c31014ce5bcbe4571db9b0600","#3":"33/10/f594cf948aae4ddbada660def72f6cca","#4":"1d/30/04553a458ac64fa38cac65f1bb332ba9","#5":"04/36/cbb2fbc77dc94dbebe1b159b83e9ccb1","#6":"2b/11/22d7a5500e474f3d8fa1a6df57c014cf","#7":"08/0a/81b84b43254f4a048f849229f68218c6","#8":"36/00/20b5353567784831bd0b915c3dab9d58","#9":"0b/08/c442efd5155947e7bdc15d67e5ad3126","#10":"3a/0b/e38c75ed6d9443a5aa8389b1152c321e","#11":"09/07/a341479022cb48b1b8c829cd987359af","#12":"39/03/06c29ce211a74d41a63c26b766937d74","#13":"34/21/b99dc760cc33410990b7e9c35f633cbb","#14":"31/1b/ac35fbfc68e541988ce1305773715dc2","#15":"22/10/8e4edbe70f644a2686a22fbb84aaa88f","#16":"2a/26/37b09763ebeb417c9af3824f00670de0","#17":"3b/32/e038f4f40800459d8fe7eb04ab1f5dbb","#18":"1c/37/598e26d072cb47db89a5783de84c670a","#19":"26/3a/fde8917917f44ec58cf469d7474aaa93","#20":"01/0b/328bca9d6d024f66aa835deae489f25d","#21":"0d/32/11c85296130949f1839953c82d05178a","#22":"03/1e/f93631a056c24c27ae3d9bfc36e0b999","#23":"03/30/ccbe7757c85341459da9072ade3cbe02","#24":"0b/17/e0dacac70b77445d865b48b90aecb09c","#25":"2e/1c/fa77d2a461884604b180a717e17788e0","#26":"07/2a/533ee4148fcd44878fa69a74a4ee2080","#27":"14/1d/608a458053d34f7db9d4e739a943646e","#28":"1f/07/3eb9a3e3d92440798be42b657fbc4123","#29":"31/14/0e19a30a22c149f6b1ff191b2a6f8bcf","#30":"32/01/c60e907c4f1449f0a2d39e4a44043b70","#31":"3f/28/6e9d1a5f532448999874a63a956d2934","#32":"3f/2c/8edb9237e65f4968bbc02db36fc91225","#33":"10/17/f2c09af0b1b64665be76ee88bc35968d","#34":"1e/19/d26b1ac41a5546a6965c276acd5347f5","#35":"2d/38/8fc517e3539740ff9d06aa845217f167","#36":"22/08/271bda642cbd4ec1af899f714f1b9771","#37":"34/39/4558fd080f6a4f24938ceb6ab2d4541f","#38":"15/32/5da4b4deb020439faa924d091f5a0408","#39":"0c/36/9f51359cc95647e88c3ef1e25434224b","#40":"05/22/7913dd728da24c669cb3073ba863b329","#41":"34/18/cdc5ee33aadc470980528f861eb6eeaa","#42":"2d/0f/580fc9e9d5d94d2c86349e6bdf5d34c9","#43":"3f/3b/bf53f5eb0c4a469aab69d9d00851bfa9","#44":"07/1d/d62e2f3cc67a4899a8deaf4dfd277793","#45":"38/18/cf32ffbf4caf481583563d9cb3191da2"},
    "st-rebirth": {"#1":"21/37/7c51d9d0138f4461a7e8774961785c88","#2":"1e/27/9f85fb38ff744d19ba5a8a7081a5368d","#3":"2c/27/2add86ba75cb4f8f9c4b817f6149b667","#4":"0a/05/877967452e084097a47377b6c7fe6d43"},
    "st-forever": {"#1":"06/32/432970c6e63d45fdb33684fb954647c3","#2":"0c/18/3779c60dc18047b3b236d316292f389e"},
    "st-n52": {"#1":"14/0a/c4e55e3a7f7c4fe8ac65abd0653bf231","#2":"38/0d/7db8b62e7b81420fa1dcc51d5fff10f8","#3":"0a/16/2b46f092cfe84e0ab2bdafaaa336a287","#4":"2f/2d/c5f215b4850f471abde1c05a24ea22b2","#5":"0f/2a/905aafa5e1e6452c91a1da8794b8372e","#6":"2f/39/438eacbf7f8e4bebb2856c608063a739","#7":"28/01/653aa689c3a64e209ceced84288dc6ea","#8":"1d/0f/076c00bc39ba49feb6180449e36c63fc"},
    "st-season-one": {"#1":"33/0c/866873a797c04d26b00f10a31624c265","#2":"1f/04/92eeef6dfadc43ff80a961e1af449fa1","#3":"07/02/b3d717cbde744da0b28a301a80e1d120","#4":"10/33/b0e1aea1c53049d3aacb1befd11d40b4","#5":"07/21/6f983e6f649246eb8738f7a404f462e7","#6":"0b/06/55fea70fff364315b4bdf0ad7f49645b"},
    "st-dakota": {"#1":"1b/15/abe43f03e6254d6cb61b7d58c32be489","#2":"2e/0f/fe0df6a26be54d4f86f9081e8a416d13","#3":"0b/17/5fa6492bccbe46f0b09d024829bb5f61","#4":"3f/2d/4c43cc1d83034bacaa108ec9e0a3776f","#5":"22/32/7f7af52524eb40299ce0378cdac21564","#6":"11/12/d0e8cd1911824fe79b3e5d3538392d69","#7":"32/37/fb479061fd344c4dab21d5a2e68ad8aa"}
};
const STATIC_SERIES = [
    { vol: "st-v1", nombre: "Static Vol. 1", anios: "1993-1997", era: "post-crisis", rangos: [[1, 45]], verificado: true },
    { vol: "st-rebirth", nombre: "Static Shock: Rebirth of the Cool", anios: "2001", era: "post-crisis", rangos: [[1, 4]], soloNombre: true, verificado: true },
    { vol: "st-forever", nombre: "Milestone Forever", anios: "2010", era: "post-crisis", rangos: [[1, 2]], soloNombre: true, verificado: true },
    { vol: "st-n52", nombre: "Static Shock (2011)", anios: "2011-2012", era: "nuevos-52", rangos: [[1, 8]], soloNombre: true, verificado: true },
    { vol: "st-season-one", nombre: "Static: Season One", anios: "2021-2022", era: "infinite-frontier", rangos: [[1, 6]], soloNombre: true, verificado: true },
    { vol: "st-dakota", nombre: "Static: Shadows of Dakota", anios: "2023-2024", era: "dawn-of-dc", rangos: [[1, 7]], soloNombre: true, verificado: false },
];
STATIC_SERIES.forEach(s => { s.portadas = STATIC_PORTADAS[s.vol]; });
const STATIC_ENTRADAS = construirEntradasRun(STATIC_SERIES, "static-run-usa");
poblarBotonesVolumenRun("static-run-usa", STATIC_SERIES);
