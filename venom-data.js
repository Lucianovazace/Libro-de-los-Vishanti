// ============================================================
// VENOM (MARVEL) - RUN COMPLETO EN USA (parte C del run de Spider-Man). Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Series propias de Venom (Eddie Brock y herederos), minis, one-shots y Venom War. Maximum Carnage y los números de ASM/Spider-Man van en las otras cartillas.
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, extras, alias, unico, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado.
// Portadas: ediciones USA de Whakoom (dic. 2026); valor = ruta dentro de https://i1.whakoom.com/large/ (sin .jpg).
// ============================================================
const VENOM_PORTADAS = {
    "ven-lp1": {"#1":"1c/02/99b33fa0ee0a44a4a353884edd4685b1","#2":"24/29/22b38b562f794f9baf9b7b16d6454168","#3":"30/36/2d8d01e088644688a15c471c986231a2","#4":"16/25/0fcf254da9984d5c9dbbbdd6299a1910","#5":"38/09/6cfb2c5d7a3f42fca747602ac0a5b669","#6":"1d/0d/fe54403a2bd34ab0aecf255b7404557f"},
    "ven-funeral-pyre": {"#1":"17/17/ddbae9c391204db3b484d5d57a5c13c8","#2":"20/0f/e7e2b53b4c9a4f278df5dd6c27ebed3f","#3":"07/06/889bcc40b90e4257be0c6b68d81d7446"},
    "ven-madness": {"#1":"33/07/3bd0a70b622f4e73933c5ebddbb285c6","#2":"3f/03/ccaff32b3acd41849d1dfbd66df11891","#3":"14/00/239bffd42e4a4be497d5827d9f891108"},
    "ven-sep-anxiety": {"#1":"35/28/45851129b2bb459b8f24931f4b18b78c","#2":"08/0c/666e0881b3f0451aa2af055f8ed44fdd","#3":"07/02/bbea1777e0ca4454ab8276834241bf2b","#4":"17/2f/7d54cbc68ab141d4ae92b47eede22dbd"},
    "ven-enemy-within": {"#1":"22/37/f549d5cb98a540b690a30501b6b4b507","#2":"1f/39/55e7748f697247e28838c5c26b74de73","#3":"1b/0a/ffc7e3d1c5dd426eb5e599c368f38765"},
    "ven-mace": {"#1":"3c/00/d0b52e54c65e43478380287f3d011451","#2":"2f/21/63e12f2c8d294ef1a0c0202b1411d91a","#3":"34/09/e00c85235e79405eb5051c3e17c20f4a"},
    "ven-nights": {"#1":"2c/38/844b1f81ec7348b0b5e7b6c5b53e526e","#2":"1d/0f/f22e948347294865897fd6ef94e65c81","#3":"26/08/fcf5e826123c4e9b8e27137dac87ab28","#4":"1f/30/67e35c82197044568b433acc33ccd768"},
    "ven-carnage-unleashed": {"#1":"06/0b/0088c2018540490e8ba34afae6880529","#2":"30/3b/33508e15b20c42f8bd300af16bceb3c0","#3":"3f/0e/6fad3d7421404ce4b97905ea4b43d925","#4":"1c/36/4d2a12072cda475d8ddcd746d7e0cb60"},
    "ven-sinner": {"#1":"1d/14/55b890d9d8ab4a9f8be94dd5d065f2e7","#2":"2c/2b/fdf2ceeab117430ea311e0dc3495983c","#3":"18/3a/53199fb0e6ad483899911a0f3a61f262","#4":"29/3d/42f480c950be4eea9907e15a3d242758","#5":"06/00/1885784cbb9e4c4193a10c43acc5b481"},
    "ven-super-special": {"#1":"18/3e/86e7fdf9b1934f629c11268cff57e42d"},
    "ven-rune": {"#1":"0a/12/b7ada32cb3354bd2949a76df6e23a7b3"},
    "ven-hunger": {"#1":"2e/32/6473eec882a5474b8e4ac8f054916d45","#2":"25/1a/4eb06fdee3b34147b9574c4b442620e8","#3":"17/08/0e07a28e73404256866af2a45761a067","#4":"36/16/6a2471089c2c467eac24b8016eda794d"},
    "ven-tooth-claw": {"#1":"3a/2b/43035a7e268c4e8db604d8e265787459","#2":"1c/26/0804c090d2cf404b9bc145d91ccf59ea","#3":"0d/3b/9c5acec60cb4448788661726a0a585fd"},
    "ven-along-came": {"#1":"11/20/ad10c8e26811400a942d9b994bbac368","#2":"25/39/ab27ddc172fd4a7e80fd8ac8eedd6f5f","#3":"24/3b/5988bd219f43474e8fa12c1434f99649","#4":"33/14/e36bf3bcb47344e1a5cfbeeed69e2133"},
    "ven-hunted": {"#1":"1e/03/6df530a3ea3c40788979147404dfa1c1","#2":"15/1c/42008a607e1e4c9e9244baddd23b2bee","#3":"10/19/1b6a2cee59654a0b8859fcfa945b75e4"},
    "ven-on-trial": {"#1":"14/3e/8279f1d9d12f49dc8e708af7e650d1ec","#2":"28/2b/0740d55529b3420288b61df253251678","#3":"0f/07/769296687fb04a3e8cdee1e4e29c4101"},
    "ven-finale": {"#1":"2a/38/b0f4dfa4b06345138848bcad1fcf206d","#2":"0b/04/d6d1591b45cc4d9fb6f7e3cc9453ff57","#3":"20/0b/284b43cedde24864890bc799954f9ed1"},
    "ven-license": {"#1":"10/1a/72a90c32cfe241bc9f2a49b6b2ccf386","#2":"00/1c/82729121f38b470493c482f87ca665e8","#3":"2a/0d/aa79eb4cb51a4e7ba68f6680299d3124"},
    "ven-seed": {"#1":"00/2d/da3ccaa28e84457e9c1c2c37476cf80e"},
    "ven-v1": {"#1":"2a/2f/49a1d33bb92d42f9b97b1dbc9c8bfe32","#2":"2b/1a/2f8a94c9e7184966801cb772ba09ec86","#3":"34/3b/455a310de655410aaae7fceb8e9ca096","#4":"10/11/cc3c4309cd7143818c40868fca6b59c4","#5":"26/29/3470bdcdf92f428085546db90ff17c0a","#6":"05/2d/28461ad89f5a4ecaa66b26c7ea06cc29","#7":"3d/37/8efc9b60dd1544fc92306c1cc7bd3a05","#8":"11/05/56bcb696c62d4c6aa0df2916472bca53","#9":"18/08/4f3a311e42694b36a7028e5e39d2a89b","#10":"2e/02/f84ae65232b5419f8a11e21d679d97d3","#11":"0a/3a/6a6379067494411ab5ff081fbbf65cd8","#12":"20/36/9f3f3ad0e3c84de5a68f6fab71863939","#13":"07/11/8f70c0b9e0ca4d98aa7257fef82d13f7","#14":"1d/1c/6a156f63df44410180f08919236b5944","#15":"33/20/3cdc945ad4b0419e9fcd508c27e25ed9","#16":"24/20/b558214bf1de4c6a92756813f6a936ce","#17":"19/16/69a906b5f72b489ca0873a984115d27f","#18":"3a/17/2d514ef8d4374fc2ba7dacaecd9bbb8c"},
    "ven-vs-carnage": {"#1":"17/0b/85e483c77c8342fa82f5be5ca8d0eb47","#2":"18/28/d0d66fe45889448a8c41136ba4cc4163","#3":"2e/3d/4a17c9ebc3294afcb50b27cad8e13ace","#4":"08/24/d116529f9cd04020a331ea5fda8dc9d9"},
    "ven-dark-origin": {"#1":"34/12/5639aed63b214eb6bf3e0628211709ef","#2":"0b/04/36a5b2220628477482b8fc6f2481db60","#3":"39/1d/dcc362f91a734c71ba82bfaf430d9ebc","#4":"3b/3d/a0ca19055c724800bba73d27e8f5df89","#5":"0d/08/f12a104644f446e9b16d6e43a8750f77"},
    "ven-v2": {"#1":"27/36/1349c594b4374bd0b46b96d927fead0d","#2":"15/14/4283875b8b84438cb68e6206fb706c21","#3":"21/14/342bffb0834c473194c6c560932643c1","#4":"23/04/0455009733734f3fae4852336ce618a1","#5":"04/30/9d7d7d69525842b698d493ab5b385dbb","#6":"28/3b/669bdab0ec9c4671b2eb15d28f956485","#7":"0b/32/3c4f4246d79d449fbfe08e851ea2ad5d","#8":"2e/0a/e0c1675b263a47538fde2b57d905d264","#9":"0a/06/a2572bbadac9413bb5b1afa366313cea","#10":"17/08/863690bfb4634434bcef6c39ae08f137","#11":"13/28/3ff623008dfd406aa7281d2a8aceb366","#12":"2e/21/1ceef829c5ee41ed9a11e06356dc9841","#13":"30/15/21f0b0f54d024aacbd4542493391c16b","#13.1":"31/0c/cff8cb04ec674d679375a770283a73dc","#13.2":"11/0e/6d11d1135ff34aab9eab99d963b2ca80","#13.3":"36/00/a8e4c8295bd84b6c965bdfac87efeea5","#13.4":"03/00/c2c7268c86b348c78f6faa6317ecd1d7","#14":"35/32/ebfd0247f64a437aab5c720dc8f9de2b","#15":"0c/01/e3f3f6a052094179bef150457101495f","#16":"32/1d/83a3031085724aafb92e7e1116bde1f1","#17":"07/0e/efa9acad08c74d87a2c50763718582e0","#18":"34/26/545dde5e0484452992a5ca2e6e1cdaaf","#19":"0e/3c/b1b5056448184b0bbed6c15a8604c3a5","#20":"2b/03/3e965a5466dd45d1b4637d205878e91c","#21":"0f/29/ac8f5f382b3648b0a20f5cad93cca0dc","#22":"29/0b/1e5f770e46024ad79b7593eac53483f7","#23":"24/22/588be186686e4bb1a22a0855c00d2384","#24":"04/0a/7c1ace078a5945b898b74aa65aa3b6f4","#25":"2d/04/1f768b313b254bfe89b10b3ffdc256f2","#26":"32/12/2005d4ed880f4663acbc0fa486d49be3","#27":"13/0b/738a773433ef409b880f2003c02b1ed3","#27.1":"38/3d/8902b01471724eae8e938c9545674e2a","#28":"28/2c/d4eff63706c143e7817c34db25a5a27b","#29":"0c/13/3ced056304d7416589fa1762bcadf2ec","#30":"15/3c/b9e8101c14564128a5578a293c76885d","#31":"0d/08/a6bf6c62a4624839af0e4035dea1a6e5","#32":"3a/01/9c169eacae6d49a990d830e2bcec7db4","#33":"07/24/984faf18697846f197df55d1e237aec4","#34":"04/27/14dea24a96144246afd2d1d35f2d6725","#35":"3c/12/3d51fab01a394532841fb442c7b8844c","#36":"02/06/60eb363c4e5641879961a98d3e6282df","#37":"23/35/fa21f4fb9f494fbb8b0399ae9cd70f2f","#38":"3d/38/836441a313414ac082c72f79cbf6d977","#39":"3d/3d/a61cc89b46694a90bc39cc6d32978792","#40":"2a/27/6083b54f6b5f4299a2f4e02a4e38d77b","#41":"2a/28/72232b8abb444b1d9061df604121f8fe","#42":"2f/2c/27115eeea8d748fc8e4addeca7ea2c2d"},
    "ven-space-knight": {"#1":"2f/09/a0735a1b870945a0bb90fadd0968239e","#2":"39/1c/6e62d8bb72b3407c8228b799f72a82cc","#3":"08/1f/54c80da482274b5fa0092e0b46b317ca","#4":"2c/0e/d5a62fe840194aa48b13972c8400b04c","#5":"24/14/0174d4bae12440cbbb52c363e811ae71","#6":"27/3d/5e320e9beb18418dbd3f852ff90d248c","#7":"35/03/143404503aea453d80c6aa074d8c891d","#8":"3a/2f/93eab61d2ff5411abac6404dc0e39cc2","#9":"1f/30/738b2cf317ef45e985c9c5e1289c1327","#10":"0a/0f/4d7c2d9c5e5c4a95a1d8ce05b0278f6f","#11":"2a/1d/a5726647b0b241bbbd2c2fd78844d88b","#12":"0d/1b/6b835e6ee2ff40ebab43e2aa0e2b7c5a","#13":"03/13/18d422ec68ca436983afa50c2683a28d"},
    "ven-v3": {"#1":"3b/21/db78ddc147804452b7bade1b289dd7fe","#2":"1d/20/d93ba17abaa54055b7ca4162e083d478","#3":"1a/07/e9589a22acfd499fbd13c40be661fc57","#4":"39/13/e894d5ce8e5a4712ae93468768eb4763","#5":"12/0a/e514e9b1b2244e5f9a9451fa040e0134","#6":"24/2a/ab387e1fac2f4012b6d0ef4c0e53aa79","#150":"16/3e/60322a1a091b43dbb84de45fea02691b","#151":"14/1d/b2f370ed242643f79fc9fc33d865e808","#152":"28/01/029553094d544e93a659a605e739ecd1","#153":"22/11/7cffc60d21554bb187e9757e72896b96","#154":"1c/30/765c99b8f40f47c6a220bac8f55d21b6","#155":"0e/3a/abd7934a728f42d496a2be14115445fa","#156":"2b/3f/c1c9e21c40314f8fa023379c7a7bb145","#157":"38/04/72d6bc56b46e41b1ad0e7d1393184e5a","#158":"27/2d/f20ad31425e24d54a388528d9605c2b6","#159":"00/2f/d3de7099eb4a4244be8ef9e7905ea1e7","#160":"2f/24/d051fc8984724c56a878c0c760bae2c9","#161":"1c/37/738cb086175d436bb1c5b3475cb7be98","#162":"12/03/b6916ecef7524417b91dc99596c6ba9b","#163":"0e/03/d84a6e94e4f64f899864cd3f33da4d20","#164":"22/37/5b7bac1a88374064ae4832ec2b036a0b","#165":"11/3c/923d002d18a640df900805eedb4c2f45"},
    "ven-first-host": {"#1":"19/09/32ae1a6200544547829351b066e9f564","#2":"2d/0f/8f2f7f0d0e8c412bb9dc10227c88a89d","#3":"15/15/806b915e0ce041f69c3b54b085cefb44","#4":"3d/1b/c120e4bd986b4c11ac8a98ef1bd5e15a","#5":"0c/10/8515813bd10942bea7ad39691e6bdb65"},
    "ven-venomized": {"#1":"0b/07/fd096f27fe654488af755e3709cdd797","#2":"1e/1f/48b7a81a712142e2b44dd81a91803b09","#3":"26/15/3a1a03666a3b470480acf742ceb52abb","#4":"27/02/ea2e38ee74e64c2495d9b194d071867d","#5":"1a/21/178eafa9376d48bc86f8f5c20e8c71c5"},
    "ven-venomverse": {"#1":"0f/1b/7ac4fd5fe8c74daa8f5d806be6359dd9","#2":"19/3d/1efac0b5c934400bb1d5b96e95e1bec9","#3":"31/24/6c734255b254465f8906f69b963da936","#4":"28/07/9c71c3e4776148d2880f8e55db954fb2","#5":"02/29/be7f595c46cf45e2b99bf22c205fc031"},
    "ven-venomverse-ws": {"#1":"10/29/6192e6187f3a414596fd79266be6afcc"},
    "ven-edge-venomverse": {"#1":"21/14/444580ea3033402aaa9cd627d2195727","#2":"35/27/3fb00d7baaa24a689e24fe9ade117ee9","#3":"10/19/804db974481a4f95a51513beab23e69a","#4":"39/27/671d44bf18a744fca2f2915ecb65a2c1","#5":"08/20/93c723bc932d440f9516ef21349920df"},
    "ven-v4": {"#1":"0c/16/ea8f19f3a0464b46a63fccace6f6b3be","#2":"2f/3a/6e1d5b7e87ea4d2bb65b32bbe6dfa107","#3":"17/3e/3a06520316354c5ca7dc5f334b2e16fb","#4":"16/2b/bf24a059485a499bbeb13bc06e0db104","#5":"1e/2d/5a9252f5309d4a8d8a586fead88a8747","#6":"36/00/5eaaa39252a84d7882e712bc1a20ca69","#7":"1a/17/74ee8329c35047a9a4438a5a416f7dd7","#8":"1e/0a/d74dea3504e24c73ab074fd9f83ab5ae","#9":"18/2c/71790bff7a3e48efbcd24e6d7b96d062","#10":"0d/31/fe3d37dee3894bb688a140ac5c5c9050","#11":"27/0c/358a2b7c4bc946ea899b052d302d19d1","#12":"29/15/44778f587bd84ef78342f6a4c77f4867","#13":"3d/0b/539b84258e0541e48dc736f8cc1ac044","#14":"39/12/b63f50e9538d46cb97c289766969d396","#15":"11/2c/30579b2b5912462a88b03a023808ab62","#16":"02/0f/e334fdb4059243fb98589f599eeb1cb3","#17":"09/02/78f430fa2ef14038a4351685c499f1de","#18":"09/0d/72a3d372105145a4a740ad7dda496334","#19":"3f/11/be64ddd1c6fb425b890f122010e0f671","#20":"0f/2f/8285645ce7b642b3bbe7a4702c376dbc","#21":"32/3f/627ef17fc4804700b76a6e5af06a4739","#22":"0b/3f/94c818db05b4456181b6504782a6982a","#23":"1a/1d/ee926a3603ce44bcad7f44cbb2bc810a","#24":"2c/15/b31fda282f844976949fe41c87d0926e","#25":"3b/36/4a5864eb7964446386d0566b5326d6ed","#26":"39/1a/15dcf597bce24c28a0179067ed80c512","#27":"1e/2e/c67d282c3fae4fb69361e0949d8adcd3","#28":"07/25/3e444bba819b4eecac92b858e6fa2479","#29":"23/26/6044c41f2d234f65acf02ee49efe0001","#30":"20/03/0795db0f9e4949209d0f651e6dd4d886","#31":"28/3c/3f95a3d9eafd485ea0baa8b2a3b2637d","#32":"2a/2d/e9e3fef3423a4199960ed22aadc4b3f6","#33":"09/11/c8b383b4c31d426f83b5268b7e9229f8","#34":"01/0b/cebb21fb481f4ac0ad36e3707a4a7e02","#35":"23/18/5fcc49ff9f404227ae4bd7f4db16c26c"},
    "ven-annual-2018": {"#1":"31/1f/813a8b434d4949c7ace00d5579811842"},
    "ven-wov-venam": {"#1":"3a/18/aaf9cb178e1045d397f871a27f430923"},
    "ven-wov-carnage-born": {"#1":"1f/28/a2a25eb5505342a7839b0a077a386b47"},
    "ven-wov-unleashed": {"#1":"36/18/3985319a06a741218ed733eb5ecd727d"},
    "ven-wov-cult": {"#1":"0c/19/46b6fd9c3e9e45dda7705588b960b4d6"},
    "ven-wov-funeral": {"#1":"3b/13/b810281ca2bd45a7a85a06450dfbeef0"},
    "ven-annual-2019": {"#1":"3a/25/a71aa80722404569aac5a58afbb3dc98"},
    "ven-double-trouble": {"#1":"02/3d/57ba491a7a554c0496b5f5cc79af2f15","#2":"34/3a/e9efb0a7074e42a78fbe95cfd42ffcb0","#3":"23/02/3364847f2a7c4143be860b4700a23f81","#4":"20/33/818c5fe386a14daa825ce8aa95735b37"},
    "ven-wov-wraith": {"#1":"28/1a/f9166103970345af95d33c0adeb593bb"},
    "ven-wov-good-son": {"#1":"04/1e/a4a26910143046288ac2c5461e7d4c81"},
    "ven-wov-empyre": {"#1":"15/2e/10085d8ade0c43b1adf16ea29635a340"},
    "ven-the-end": {"#1":"2b/1a/fbf3f629e1764871850ae344f8d6b26d"},
    "ven-v5": {"#1":"10/17/2c30f00770054590a12deb00c2190240","#2":"33/37/45e604f446124dfeb53717112679bbbc","#3":"1a/06/5aae9270d8a04436835b263bccd23472","#4":"3c/31/a782942e85be40b8867e895212d6f9fc","#5":"2e/1a/1fe97e44c37a45bd99a32f44ee37a5d5","#6":"36/3b/193be93bb4584eb4a8c5c3fa44df177d","#7":"27/1b/56780e5da2154b239c83e00dfd1c4958","#8":"0c/30/7aec95cc82214c1cb586cfee2e56d84e","#9":"3c/3a/88b150743da24f03a4c29cec4651f858","#10":"35/0d/eaba960177334401a5f83891c27c55d6","#11":"37/3d/809e2d280e1545ad8472d3a59faef68d","#12":"35/3a/3a68ca6118af4121bc89f04b8270852a","#13":"35/17/40e2786539114fa497acb68a5e214e21","#14":"0b/31/11a477619f3c404cbb8c375a9ca1ab6b","#15":"28/07/6f0e14c338c041cfaf05017cd85119d4","#16":"14/0d/7e78be63f53e40bda4774ae3540bcd9d","#17":"12/25/0686dfba5e9b47ecbe115016ea8a76eb","#18":"3e/03/776e814b30d145949b11b515ab9c961f","#19":"35/3a/69c56f0cbac4416888d7167692b3f09c","#20":"18/11/c9c97e79bc4f4f5e975340a557ff8b7c","#21":"04/16/641abdc3726d49bba78a900bdb5ae679","#22":"06/18/39d329a6534c43f8b62a63faaed1b497","#23":"34/2d/0e81fb2013c04ad3b8988437592e8ea0","#24":"01/1b/4ec6049488aa4201bad6e5d63e7de492","#25":"3e/30/bb0ed5c9730944c5837dd35f4b032821","#26":"20/24/f9cda3ed42294869939c1ca04adacdd4","#27":"3a/1b/47742b1d9eba419b8cfe97e023cb55bb","#28":"3f/18/6a47e48b7ab6411a9b6d3f1113b7398e","#29":"2d/26/b5bf595eebb64a1f83960bc83972aefd","#30":"2d/17/285b0b871a64443081d8395eb24967a9","#31":"09/04/82c5b7e4f9dd45619ebf88ef99915706","#32":"35/11/41135e15d4e444df981e5fa430e8f009","#33":"0d/1c/7cb2c7211f7a4e5aa56a4aefd512e8a6","#34":"3c/19/[card number redacted]b4e67cb7b78c9377","#35":"2a/09/99624c86b7e24171b8a138bfd9cdf5b5","#36":"1f/38/7d07e760fe3640fea73eae1ba20d5ac2","#37":"1a/34/f8d21b76ce064416b7424279ad63e334","#38":"2e/29/ff9594e4882b447babd67e099f1e3297","#39":"12/21/8e9608a707184cf79eecc3cd282ed2c2"},
    "ven-lp2": {"#1":"1c/17/e77831d5c54a4b8fa7900ad0a567e785","#2":"0e/35/488616ad62b84bc2be6f2f50caeacadb","#3":"0b/25/002784e79d594de4819802027787ac3e","#4":"22/30/aeb6175e461740ec9195d5c0b9b718dd","#5":"2c/3f/62b9940474b543b990bc8b113400b0e9"},
    "ven-annual-2023": {"#1":"05/20/e6eb2c6c3bfb42968dd62c1526f600fc"},
    "ven-extreme-venomverse": {"#1":"29/03/2ed8d67b90884400964d140107b89b86","#2":"36/33/4b44257df86a4db9867b8c298bb72fd7","#3":"1c/18/9b441fb0cb9442499caa6af1721ade7c","#4":"05/29/1b4cdf280d074fc885643275ca334c27","#5":"38/20/51fa0d774ce043a3b078c930476ae9af"},
    "ven-venomverse-reborn": {"#1":"16/3c/94da75bdec46440d8ef65a7674ded62a","#2":"0e/33/616fb45e937e441d8c1d7fb45e87acf5","#3":"0f/38/2be3c8ee8f0b479dad21fb98b9d7f291","#4":"26/2e/1f723306a4af4e51a86c8353489f70e6"},
    "ven-war": {"#1":"0f/33/2aa380badcfa4c07af8f331e4dcc780d","#2":"26/37/b7ed4e82e20f4a8986c734bfa93c622f","#3":"37/21/e6fa33d5a1af458db60c8ce56c072e2d","#4":"1a/22/f81c4768650149c99e5be04e9d903f5f","#5":"27/12/df51fe801043477a829ba91d7ffd9f79"},
    "ven-war-deadpool": {"#1":"10/33/9cbb62044638480e8ee6bfea703350a6","#2":"06/07/bf0d8e6aa12945f4a781c6bd1444abf3","#3":"15/19/a8f0fe12e05642a18158e68e2afeca45"},
    "ven-war-daredevil": {"#1":"18/0e/cadc641254b4440cbcd9da01019fe81c"},
    "ven-war-wolverine": {"#1":"07/2f/00af00976c4e4ab69c10e753005ff006","#2":"02/07/147be2603afc40afb7e056a35e46ded2","#3":"12/20/907e0ce2c9304fac8747d798503b7307"},
    "ven-war-carnage": {"#1":"17/00/9acfc3fe974047c090b1c1e499ede23d","#2":"37/12/b0f363b7ac544e75a6eedcf225284493","#3":"10/20/948a18d230314f5194873a0e84bc7947"},
    "ven-war-zombiotes": {"#1":"07/17/1ee39c23adfb4a938ec9f487f91ad277","#2":"2a/29/ee6eb64b3703458db8ad95d0b98f9c1e","#3":"36/04/a9ad059d183845359859c9cacdf97f54"},
    "ven-war-venomous": {"#1":"18/14/c41e3e5bb00f4414bbe02a490377626f","#2":"2f/11/4978b9f93112421b92f1139a06d98bf3","#3":"03/37/c12f9d3a8dd445648270f52e68a46446"},
    "ven-war-spiderman": {"#1":"36/0d/e89a31512a2b4728a00601a9c07ebf6c","#2":"3e/25/949ef913c4b44115b114e8b2c056b981","#3":"2e/05/b7dfe41e57a64b4a9677ebf5707e0775","#4":"20/15/971b4949511e4dcc94b1007138e731b5"},
    "ven-war-lethal": {"#1":"16/04/992a7e0a5b494b9f94b0b78b5e24460d","#2":"17/26/f884ddf7127f4984af4a4e5b69bef3fc","#3":"01/33/0db9fc0a16574786947f95f3583e8f23"},
    "ven-war-ff": {"#1":"3f/26/e034491344874e118904d37b8aa3d8c8"},
    "ven-war-jeff": {"#1":"04/3e/d724e559554a45249c98a1120591b1ce"},
    "ven-all-new": {"#1":"05/22/d1ab1135abdc4ede96e924fc4b0abdef","#2":"35/3a/c3da66e62baf49e1a59e2bdcb6a62518","#3":"37/1b/620583d18d1248d79dcffa52acf02f30","#4":"03/3a/f7566b0a1f044840aa69149bbea02f30","#5":"25/2f/57ceb9ffd790495a8d267c39eecaa95c","#6":"09/29/54e17a240d9c478586678b347a8f3943","#7":"0b/16/4a21dfc610a74b069c0ed8d42aeaca4d","#8":"3a/0c/b4958be608394f51bbfa16ed9cab0fcc","#9":"35/1b/1e78d99ad739423b9688d83bedf656bd","#10":"3c/09/ebb52cda40ec40898efeedad581def70"},
    "ven-original-sin": {"#1":"05/3f/52da2666a4104fbcae6cdf9d56d582d1"},
    "ven-bwb": {"#1":"10/27/7ecb8ad7a1f146978ec94f08aace84c7","#2":"2f/3b/d36669c4158b4239b1d3e6b31442ca8f","#3":"12/3f/81d5a1affd8449f18005182ea07be1a8","#4":"2c/24/6f98b74e8b6e42af8d3ca38484a9671f"},
    "ven-v6": {"#250":"33/04/690f78909441416da46e61cb7b46b77a","#251":"38/00/84799e49fecf4dc3999edaaa9859db97","#252":"2c/23/949d3f2f77a543448c05cdbbef230640","#253":"1a/1f/42d56353c9ad421fbb34ab5a08ffd06a","#254":"0a/2e/775a9b406b734843b0eb1c5a22503fee","#255":"38/13/6cdece3289664972a3bea501348923fb","#256":"3f/30/17e5b94511e84eada4fe6f58db819c87","#257":"1a/13/2c6a5b670f2c46828bbf19d09d1ce7f7","#258":"30/2b/3e7f5c6ef9aa42afa7f17b61dc1c768d","#259":"25/09/994930bd84eb4a2db271fe74779b4012","#260":"22/04/16e01bebc0f44a78afffdecaddf2a953","#261":"07/16/0f1ea97d4fef451f854bb1adf5658df5","#262":"1d/1a/cc4d8c09daf54ca79e3d6a9d96a44774"},
    "ven-v7": {"#1":"0e/22/9d3c4f85d5b5456f9a821fb56f398f86","#2":"21/1b/eca77c23001b4a7a9618feb31fe4d652","#3":"22/0f/d5501144e98144bdad9cbfd506666db2","#4":"3b/08/f470acec953c4a18a69b40c6faa54438"},
    "ven-amazing-venom": {"#1":"05/31/77e7a630de1c4b56a0759f998b924704","#2":"00/18/74ba52ba15a742d98e263e0f2ee48df9","#3":"13/00/c017422092814cbbaa7f1d728affd1c2","#4":"05/28/8ffecb92f8b44b94a8a034aee1cf90f7","#5":"15/21/b366587844ff4e3b9fd74694074cf194"},
    "ven-queen-in-black": {"#1":"02/24/37870a02d7e14d3998df76f754da15f1","#2":"35/06/7ce14bcc76fb481a94a21233ec3aa3fd","#3":"2a/3b/d6082e8e43054204929fc99036d048b9"},
    "ven-pov": {"#1":"39/15/82c91d2b81d8432baecddec84b2a732c","#2":"14/0f/fe6bb00c5283454ba3bebdb9796f9d76","#3":"1e/04/f7228a2892b44b42b255d18bc651ebba"},
    "ven-wov-2026": {"#1":"20/2d/bb7958b5a9fd491f84b78f4f4677ca9c"}
};
const VENOM_SERIES = [
    { vol: "ven-lp1", nombre: "Venom: Lethal Protector Vol. 1", anios: "1992-1993", era: "marvel-edad-moderna-1", rangos: [[1,6]], verificado: true },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-funeral-pyre", nombre: "Venom: Funeral Pyre", anios: "1993", era: "marvel-edad-moderna-1", rangos: [[1,3]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-madness", nombre: "Venom: The Madness", anios: "1993-1994", era: "marvel-edad-moderna-1", rangos: [[1,3]], verificado: false },
    { vol: "ven-sep-anxiety", nombre: "Venom: Separation Anxiety", anios: "1994-1995", era: "marvel-edad-moderna-1", rangos: [[1,4]], verificado: true },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-enemy-within", nombre: "Venom: The Enemy Within", anios: "1994", era: "marvel-edad-moderna-1", rangos: [[1,3]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-mace", nombre: "Venom: The Mace", anios: "1994", era: "marvel-edad-moderna-1", rangos: [[1,3]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-nights", nombre: "Venom: Nights of Vengeance", anios: "1994", era: "marvel-edad-moderna-1", rangos: [[1,4]], verificado: false },
    { vol: "ven-carnage-unleashed", nombre: "Venom: Carnage Unleashed", anios: "1995", era: "marvel-edad-moderna-1", rangos: [[1,4]], verificado: true },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-sinner", nombre: "Venom: Sinner Takes All", anios: "1995", era: "marvel-edad-moderna-1", rangos: [[1,5]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-super-special", nombre: "Venom Super Special", anios: "1995", era: "marvel-edad-moderna-1", rangos: [[1,1]], unico: true, verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-rune", nombre: "Rune vs. Venom", anios: "1995", era: "marvel-edad-moderna-1", rangos: [[1,1]], unico: true, verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-hunger", nombre: "Venom: The Hunger", anios: "1996", era: "marvel-edad-moderna-1", rangos: [[1,4]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-tooth-claw", nombre: "Venom: Tooth and Claw", anios: "1996", era: "marvel-edad-moderna-1", rangos: [[1,3]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-along-came", nombre: "Venom: Along Came a Spider...", anios: "1996", era: "marvel-edad-moderna-1", rangos: [[1,4]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-hunted", nombre: "Venom: The Hunted", anios: "1996", era: "marvel-edad-moderna-1", rangos: [[1,3]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-on-trial", nombre: "Venom on Trial", anios: "1997", era: "marvel-edad-moderna-1", rangos: [[1,3]], verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-finale", nombre: "Venom: Finale", anios: "1997", era: "marvel-edad-moderna-1", rangos: [[1,3]], verificado: false },
    { vol: "ven-license", nombre: "Venom: License to Kill", anios: "1997", era: "marvel-edad-moderna-1", rangos: [[1,3]], verificado: true },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-seed", nombre: "Venom: Seed of Darkness", anios: "1997", era: "marvel-edad-moderna-1", rangos: [[1,1]], unico: true, verificado: false },
    { vol: "ven-v1", nombre: "Venom Vol. 1", anios: "2003-2004", era: "marvel-edad-moderna-2", rangos: [[1,18]], verificado: true },
    { vol: "ven-vs-carnage", nombre: "Venom vs. Carnage", anios: "2004", era: "marvel-edad-moderna-2", rangos: [[1,4]], verificado: true },
    { vol: "ven-dark-origin", nombre: "Venom: Dark Origin", anios: "2008", era: "marvel-edad-moderna-2", rangos: [[1,5]], verificado: true },
    // Vol. 2 (2011-13): #1-42 más los números punto #13.1-13.4 y #27.1.
    { vol: "ven-v2", nombre: "Venom Vol. 2", anios: "2011-2013", era: "marvel-actualidad", rangos: [[1,42]], extras: ["#13.1","#13.2","#13.3","#13.4","#27.1"], verificado: true },
    { vol: "ven-space-knight", nombre: "Venom: Space Knight", anios: "2015-2016", era: "marvel-actualidad", rangos: [[1,13]], verificado: true },
    // Vol. 3: #1-6 y luego la numeración histórica #150-165 (Whakoom).
    { vol: "ven-v3", nombre: "Venom Vol. 3", anios: "2016-2018", era: "marvel-actualidad", rangos: [[1,6],[150,165]], alias: ["Venom Vol. 2016","Venom Vol. 2017"], verificado: true },
    { vol: "ven-first-host", nombre: "Venom: First Host", anios: "2018", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "ven-venomized", nombre: "Venomized", anios: "2018", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "ven-venomverse", nombre: "Venomverse", anios: "2017", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    // Año de la serie según el autor.
    { vol: "ven-venomverse-ws", nombre: "Venomverse: War Stories", anios: "2017", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
    // Años de la serie según el autor (no figuran en Whakoom): confirmar contra GCD.
    { vol: "ven-edge-venomverse", nombre: "Edge of Venomverse", anios: "2017", era: "marvel-actualidad", rangos: [[1,5]], verificado: false },
    // Vol. 4: #1-35. El #35 es también el #200 de la numeración histórica (Whakoom lo lista como #35/200).
    { vol: "ven-v4", nombre: "Venom Vol. 4", anios: "2018-2021", era: "marvel-actualidad", rangos: [[1,35]], alias: ["Venom Vol. 2018"], verificado: true },
    { vol: "ven-annual-2018", nombre: "Venom Annual (2018)", anios: "2018", era: "marvel-actualidad", rangos: [[1,1]], alias: ["Venom Annual Vol. 1"], unico: true, verificado: true },
    // Web of Venom (2018-2020): one-shots numerados #1 en Whakoom.
    { vol: "ven-wov-venam", nombre: "Web of Venom: Ve'Nam", anios: "2018-2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "ven-wov-carnage-born", nombre: "Web of Venom: Carnage Born", anios: "2018-2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "ven-wov-unleashed", nombre: "Web of Venom: Unleashed", anios: "2018-2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "ven-wov-cult", nombre: "Web of Venom: Cult of Carnage", anios: "2018-2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "ven-wov-funeral", nombre: "Web of Venom: Funeral Pyre", anios: "2019", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "ven-annual-2019", nombre: "Venom Annual (2019)", anios: "2019", era: "marvel-actualidad", rangos: [[1,1]], alias: ["Venom Annual Vol. 2"], unico: true, verificado: true },
    // Año deducido del orden de carga en Whakoom; confirmar.
    { vol: "ven-double-trouble", nombre: "Spider-Man & Venom: Double Trouble", anios: "2019", era: "marvel-actualidad", rangos: [[1,4]], verificado: false },
    { vol: "ven-wov-wraith", nombre: "Web of Venom: Wraith", anios: "2020", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "ven-wov-good-son", nombre: "Web of Venom: The Good Son", anios: "2020", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    { vol: "ven-wov-empyre", nombre: "Web of Venom: Empyre's End", anios: "2020", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    // Año deducido del orden de carga en Whakoom; confirmar.
    { vol: "ven-the-end", nombre: "Venom: The End", anios: "2020", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
    { vol: "ven-v5", nombre: "Venom Vol. 5", anios: "2021-2024", era: "marvel-actualidad", rangos: [[1,39]], alias: ["Venom Vol. 2021","Venom Vol. 2023"], verificado: true },
    { vol: "ven-lp2", nombre: "Venom: Lethal Protector II", anios: "2022-2023", era: "marvel-actualidad", rangos: [[1,5]], alias: ["Venom: Lethal Protector Vol. 2"], verificado: true },
    { vol: "ven-annual-2023", nombre: "Venom Annual (2023)", anios: "2023", era: "marvel-actualidad", rangos: [[1,1]], alias: ["Venom Annual Vol. 3"], unico: true, verificado: true },
    { vol: "ven-extreme-venomverse", nombre: "Extreme Venomverse", anios: "2023", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "ven-venomverse-reborn", nombre: "Venomverse Reborn", anios: "2024", era: "marvel-actualidad", rangos: [[1,4]], verificado: true },
    { vol: "ven-war", nombre: "Venom War", anios: "2024", era: "marvel-actualidad", rangos: [[1,5]], verificado: true },
    { vol: "ven-war-deadpool", nombre: "Venom War: Deadpool", anios: "2024", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "ven-war-daredevil", nombre: "Venom War: Daredevil", anios: "2024", era: "marvel-actualidad", rangos: [[1,1]], verificado: true },
    { vol: "ven-war-wolverine", nombre: "Venom War: Wolverine", anios: "2024", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "ven-war-carnage", nombre: "Venom War: Carnage", anios: "2024", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "ven-war-zombiotes", nombre: "Venom War: Zombiotes", anios: "2024", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "ven-war-venomous", nombre: "Venom War: Venomous", anios: "2024", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "ven-war-spiderman", nombre: "Venom War: Spider-Man", anios: "2024", era: "marvel-actualidad", rangos: [[1,4]], verificado: true },
    { vol: "ven-war-lethal", nombre: "Venom War: Lethal Protectors", anios: "2024", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    // Año deducido; confirmar.
    { vol: "ven-war-ff", nombre: "Venom War: Fantastic Four", anios: "2024", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
    // Año deducido; confirmar.
    { vol: "ven-war-jeff", nombre: "Venom War: It's Jeff!", anios: "2024", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: false },
    { vol: "ven-all-new", nombre: "All-New Venom", anios: "2024-2025", era: "marvel-actualidad", rangos: [[1,10]], verificado: true },
    { vol: "ven-original-sin", nombre: "Venom: Original Sin", anios: "2025", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
    // Año deducido del orden de carga en Whakoom; confirmar.
    { vol: "ven-bwb", nombre: "Venom: Black, White & Blood", anios: "2025", era: "marvel-actualidad", rangos: [[1,4]], verificado: false },
    // Vol. 6: numeración histórica #250-262 (Whakoom).
    { vol: "ven-v6", nombre: "Venom Vol. 6", anios: "2025-2026", era: "marvel-actualidad", rangos: [[250,262]], verificado: true },
    // Whakoom lista solo #1-4 (serie en curso); actualizar.
    { vol: "ven-v7", nombre: "Venom Vol. 7", anios: "2026-actualidad", era: "marvel-actualidad", rangos: [[1,4]], verificado: false },
    // Serie en curso: Whakoom lista #1-5.
    { vol: "ven-amazing-venom", nombre: "The Amazing Venom", anios: "2026", era: "marvel-actualidad", rangos: [[1,5]], verificado: false },
    { vol: "ven-queen-in-black", nombre: "Queen in Black: Venom Unchained", anios: "2026", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "ven-pov", nombre: "Venom: P.O.V.", anios: "2026", era: "marvel-actualidad", rangos: [[1,3]], verificado: true },
    { vol: "ven-wov-2026", nombre: "Web of Venom (2026)", anios: "2026", era: "marvel-actualidad", rangos: [[1,1]], unico: true, verificado: true },
];
VENOM_SERIES.forEach(s => { s.portadas = VENOM_PORTADAS[s.vol]; });
const VENOM_ENTRADAS = construirEntradasRun(VENOM_SERIES, "venom-run-usa");
poblarBotonesVolumenRun("venom-run-usa", VENOM_SERIES);
