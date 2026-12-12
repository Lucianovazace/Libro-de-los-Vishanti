// ============================================================
// DEADPOOL (MARVEL) - RUN COMPLETO EN USA. Usa construirEntradasRun() y poblarBotonesVolumenRun() de flash-data.js
// (cargar después de flash-data.js y antes de script.js). Una tarjeta por número de las series USA protagonizadas por Deadpool.
// Formato y sincronización: ver spiderman-data.js (series con vol, nombre, anios, era, rangos, extras, alias, unico, estricto, verificado).
// nombre + " " + número = título de la tarjeta y CLAVE del progreso del usuario: NO CAMBIAR una vez publicado. Prefijo de vol: "dpl-".
// Numeración: Marvel Database / "Contiene" de RECOPILA_MARVEL, comicbookherald, denofgeek, mycomicscollection, ComicVine (dic. 2026).
// Wikipedia y Marvel Database no se pudieron abrir en esta tarea (permiso de lectura no concedido): lo no cotejado va con verificado:false.
// Portadas: pendientes (placeholder); Whakoom casi no tiene ediciones USA de Deadpool encontrables por su buscador.
// (Vol. 2 se llama "Deadpool Vol. 2 (1997)" porque "Deadpool Vol. 2 #1-18" ya existe como título de tomos argentinos en script.js.)
// NUMERACIÓN DE VOLÚMENES (la del pedido): Vol. 1 = 1994 (Sins of the Past), Vol. 2 = 1997, Vol. 3 = 2008, Vol. 4 = 2012, Vol. 5 = 2015,
//   Vol. 6 = 2018 (Skottie Young), Vol. 7 = 2019 (Kelly Thompson), Vol. 8 = 2022 (Alyssa Wong), Vol. 9 = 2024. Los tomos argentinos (RECOPILA_MARVEL)
//   usan la de Marvel Database (+1 hasta el Vol. 9: 1994 = "Vol. 2", 1997 = "Vol. 3", 2008 = "Vol. 4", 2012 = "Vol. 5", 2015 = "Vol. 6", 2018 = "Vol. 7"), cubierta en `alias`.
// REGLA DE CRONOLOGÍA: series ordenadas por año/mes de inicio de publicación (sin reordenar números dentro de una serie). Cronología interna distinta:
//   The New Mutants #98 (1991): primera aparición de Deadpool. Deadpool Kills the Marvel Universe (2011), ... Again (2017), Killustrated y Kills Deadpool (2013),
//   Night/Return of the Living Deadpool y Deadpool the Duck: realidades alternativas (era marvel-realidades-alternativas, fuera de la continuidad principal).
//   Mrs. Deadpool and the Howling Commandos y Deadpool's Secret Secret Wars (2015): tie-ins de Secret Wars (Battleworld), van en Actualidad.
//   Deadpool Max (Max imprint, 2010-11): continuidad propia, fuera de la 616.
// Omitido: reimpresiones (Deadpool Classic, World's Greatest, Omnibus, etc.), Wolverine y X-Force (cartillas aparte), y los que ya están en otra cartilla:
//   Deadpool vs. Carnage y Absolute Carnage vs. Deadpool (carnage-data.js), Venom War: Deadpool (venom-data.js), Wolverine/Deadpool: The Decoy (wolverine-data.js),
//   Black Panther vs. Deadpool (black-panther-data.js). Gwenpool, Uncanny X-Force, 5 Ronin y apariciones de Deadpool como secundario.
// Del pedido sin ficha confirmada (no cargados): Deadpool: Samurai, Deadpool: Dead Presidents, Deadpool: The Gauntlet (infinity comic), Deadpool/Wolverine: Hell's Bells
//   y "Deadpool: Sins of the Past" como serie aparte (es la miniserie de 1994 = Vol. 1).
// Deadpool Team-Up (2009): numeración retroactiva #883-899 (#900 pertenece a Deadpool Vol. 3). Deadpool Vol. 3: #900 (dic. 2009) y #1000 (oct. 2010) según ComicVine.
// Cortes de era (año de portada): hasta 1985 Edad de Bronce; 1986-1999 Moderna I; 2000-2009 Moderna II; 2010 en adelante Actualidad.
// ============================================================
const _DP1 = "marvel-edad-moderna-1", _DP2 = "marvel-edad-moderna-2", _DPA = "marvel-actualidad", _DPR = "marvel-realidades-alternativas";
const _dp1 = (vol, nombre, anios, era, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, 1]], unico: true, alias: alias || [], verificado: verificado !== false });
const _dpn = (vol, nombre, anios, era, n, alias, verificado) => ({ vol, nombre, anios, era, rangos: [[1, n]], alias: alias || [], verificado: verificado !== false });
const DEADPOOL_PORTADAS = {
    "dpl-nm": {},
    "dpl-v1": {"#1":"35/1e/811d203bf6e04b82a2a82ea8b687e8d9","#2":"35/17/bf183f309aa34086bb15142a581d0eff","#3":"30/36/7702969ac56d4fbca0f2c4b16158f2cc","#4":"3c/12/7427b6828e6546adb74b7d88761a0e6a"},
    "dpl-v2": {"#-1":"0e/30/c942e61a8fcf433ebb150b2178ea15bb","#0":"2b/25/43fa0a7eadd3475ba1723b03e7fc468d","#1":"0d/08/c9d733523a1949ba9e556c09e5f95ea1","#2":"2c/02/63b8836a39c442638a44fd1548d2ba93","#3":"1e/14/151e07790e9b45f9ab96a446be26b289","#4":"2d/20/73a53b7615ed49b9bc3f9852ae2ab32c","#5":"0f/2b/4c23a72653b342bcbc09989284d779e8","#6":"09/1a/d2e0fdfb865543e98e9a81f8711abfc9","#7":"02/2c/80c53572333e4d38a9e3a5d2b9a678de","#8":"38/2b/d122c2f6d9ec4770b0e0b14b920f589d","#9":"1f/25/9642386d38b34b1285760ae2b991cb08","#10":"21/10/8407d91ac84c47dd91b3a84c8cdbbac7","#11":"04/3b/0b28fa2c9b484afb9531dfd014245d00","#12":"1b/36/1e0c37f4de90433cac234210554dd4f3","#12.1":"37/1b/d4616e09ca544c6fa60778f0bfc28df0","#13":"13/21/e215377da1364fe88776c141aa2e378d","#14":"0c/03/fb0b6c61b3bc460590e64d70f06711b2","#15":"10/18/f5bee51d840b450e9f5ad096e5d73d46","#16":"0c/1f/35a11a31e52d41d297e77bc1534ad4d4","#17":"00/21/61004a4c7dcf47ffbf00b77814d73177","#18":"31/0e/0872ca9c66b342dc8da1f48f09dd349e","#19":"36/0e/3ba7a7218cab4061914e676e00e9b293","#20":"27/21/c01cd451a39e4e5bb87919ea2e9678b1","#21":"09/27/fbeab25fd8964790a6a655b6a2de9d81","#22":"21/34/5b47160aecb64df7a2019944a3d38593","#23":"2f/09/ff67e93798d840c5ba20c0da7a371e80","#24":"36/23/7ee4ff7be246465e903afa6052aa35d7","#25":"0f/2a/62cc40afbce04b0597f06140e67c9138","#26":"04/14/dd028192713e49b7916886e7a052f1b0","#27":"3b/36/e423e4719f674928b2a7b0b055bef2ec","#28":"02/20/7be3a73260724250b82e5ab17268f7ef","#29":"30/04/12f556af395b4d5ca5501f6716c68c58","#30":"3d/20/639db7507f264c21a7b148cab685596a","#31":"24/3d/9977540cd90149409a84c927aec4137e","#32":"06/1a/3d3ac017750c4bd8ae63901235a3a164","#33":"1d/24/742ec208a8a248c4bf97071819c893b9","#34":"34/2c/9f3f97f8542a4fc5b94320bf6cbd63f2","#35":"2c/29/aa3582f35e7f4a52b3d507e8724b6800","#36":"02/02/f74cb9fc90074b5ead89aa59d582f714","#37":"2f/3e/46c18350cd8f4a338d6a905b037fd612","#38":"00/15/e7848e18a97e4061bc4c55a96f98bf18","#39":"10/2e/fc85e0b893634759b380cad39f880231","#40":"3f/0c/1335ec6135994098a1f1e21ad91386f3","#41":"34/2a/06d728eabcf54ea0bb0e4820f01c8da4","#42":"14/16/779481c7f2264be4b346b7c6e2c15710","#43":"08/0e/abce185952564c6ca5bc84dc16d0e550","#44":"27/0a/05460469e0634ebc967775924d005014","#45":"09/37/79f5a425382d4bb2beb1524fc288a373","#46":"02/02/e3dc487d26504ecb962a4bf7343684ae","#47":"25/3b/587e6245c3334f95a2a44f16ed296077","#48":"1f/21/06ebce38866c4b6baf66ea47654f9303","#49":"2c/21/b35fc0c6856346ea83cc2cb6289cc15a","#50":"37/2d/517b80f7ea8041ddadee776aa2d9a38d","#51":"0c/17/bf1523a1bb0d4c03b21a2822cbdbd318","#52":"2a/17/38ecadf4cfd1432e964ef5e018d3ad01","#53":"0f/02/b1611526dbde436dacf5a24103777aa3","#54":"1b/18/51939b63de0a4b17b5bd5443baee6303","#55":"06/18/35862b312d5d40e6a8333daed54a19a7","#56":"38/17/3fcadb3699fa451aa5eae7e1c130ca2b","#57":"38/05/a9d7ef4b46f944a08b07a9424f44626c","#58":"37/22/60250010568a442b9a2671b611a288e9","#59":"0e/29/0257254dc4fa40f193bc120f1b46e494","#60":"0d/0c/a667d41e932d4239ac9a667e908fd077","#61":"1b/1b/1d11d1046e0c44c5968b3d0aeb384c61","#62":"13/30/99a59a3fa98f4aca8fa2e8e25bf461e8","#63":"0d/01/cdbb7c8fcffc4d119cdcd301ee065d79","#64":"18/2b/475ee260e27b4695937b2aed200f19ae","#65":"01/1f/5c68d08cf74144858347c58c8d9e91a8","#66":"00/0f/b573ec2683cd4d36a4ed5e13dc5f673c","#67":"08/30/ecef761590d84f72acfd2b0c69f02d9c","#68":"39/3d/9c7ebbe100ba43039bb99c42ca2a60a2","#69":"29/32/d2e264e47e1c49a5914c62af201ef6df"},
    "dpl-agentx": {"#1":"02/1d/a00c9a6005a543a3843b3f73dd7a84a4","#2":"35/01/d8d1bbf7d3164b769bf8133307d02a5c","#3":"2d/30/fcfa5fa9aa684356a5d303eed30b76f4","#4":"14/26/97c480d36d164844a20a063f59134625","#5":"2c/2b/8aa59fe08bf446668a52b41f771f4534","#6":"02/15/7cd889a2b9d34e6bb44968c7e46744e1","#7":"02/34/6301d233c30a4c508ec61fed5ae4c2a3","#8":"28/0d/7518093ff50a4fe1933190e21bad61c1","#9":"1b/0d/3486c17fcc934135b8c55a87e76ac74a","#10":"0a/27/319b78aa799444a3bedc0cca453c3c56","#11":"1c/1f/5ea86d0131fb4b1eb37e31ef01d7b2e1","#12":"35/3d/e20f14ba7916474abb809e7c4491249b","#13":"2c/32/1ea4ac5e157b4569a2c116a3a65914d9","#14":"06/13/31951c80222c482a96c2226685c3fac6","#15":"06/35/6febf6b2c7d340c085fe81557b8da29b"},
    "dpl-cd": {},
    "dpl-v3": {"#1":"07/2a/410f33449f4f4874aedc955b361dc83f","#2":"10/1b/155e4269855445978041d8cf030bbd2c","#3":"03/03/103729b397c449e4b4202bf514ae4feb","#4":"14/21/79e4d0309cff4b7a8f84e9cf01c2b149","#5":"39/0e/dca9151275d348a99b883a0c9000f7c0","#6":"04/03/5e05850f4b374fd5ad4a1079b802e784","#7":"04/2a/cd280af9b1334d28ad82f9d3514210ce","#8":"1f/11/b231ef8a403e41edb127b41057460762","#9":"30/26/bcc9d7f563944977835f19bc46d2fd67","#10":"25/21/b03fdddac6bf41fd99522ec4bf4c24ae","#11":"2d/3f/113f703f5d544a7e8d6088a481d3ec1a","#12":"0e/03/58890f4576874cb68de36ddf619e230b","#13":"18/01/ba8f2a308b8049a399f6d71832c6a017","#14":"25/0e/f888251d1e444e6b8f25b044f9144355","#15":"09/17/ee1642d454e94f2cb80e1f3eaad3b8c9","#16":"18/03/d67bc65262e54825ab343e3d98de79d6","#17":"12/17/f4d09c3b678f46e2bdd76934ed7110cc","#18":"0b/06/ee8171d32299491c8664a147fbcbfeeb","#19":"21/11/757870961a24408c96b8786ce410d9f0","#20":"12/15/d75f614bcc94406596672c0b8c705b7c","#21":"24/19/bb82282ccf694ba4942300c663c25118","#22":"00/2f/57da8e2806a144728d5c42f9bff72fdb","#23":"02/1c/b2d00cea7e3345b391eb794e15464b7e","#24":"38/14/cea2720beae545e2baa2a19765e45b6a","#25":"30/1f/a04f43aedcb54ff0a8c89427d89f0083","#26":"0b/13/1930485b7aaa40a0bca3b9f6960f1d20","#27":"2a/08/fc4f6e4f07b0434eb1a4c5119194110b","#28":"3d/2b/def4bcb455b4423e89ead6ff3bf8c50a","#29":"1c/03/4dd1309166ac4f4c911435ce99f66ba6","#30":"12/32/8799b78f3ac64d56a035fc9f9004c1f6","#31":"28/2d/1328818f405640cc8846fedf7c72d33c","#32":"0f/2a/68514f43b3da48baa69bd431f9120500","#33":"0d/03/b5c15d83fef54ceea95853341b2b0380","#33.1":"10/11/6fab26a5e03a492d9aba91ea7d386052","#34":"32/19/6aaca7381c464921a68fd62997e22e23","#35":"21/05/ad513659ad2e47dca4c18238322354bb","#36":"02/35/efebe8cb9a534b5c9c370ee309c3ccb2","#37":"23/3d/253a04924a3a4ea09eb6774280d1e6f2","#38":"2e/06/f428308bdac843c69a0890bed3a9ee21","#39":"27/37/a801aad0503f411eaa9a2c52c80ccb20","#40":"2e/3c/5477fab3caf641d58ca40919a49b9c1a","#41":"36/0e/78f9c57b8e6c45dc84a502ac92358bee","#42":"1a/2f/8fb50cc013b8414a8092b48f1a6f1bc3","#43":"11/2b/26ac3f80ef3143dd81f8e9cde4691d02","#44":"17/24/2b266ba9b26e4e359c7e9ce5b6218562","#45":"1a/17/b3499eacbb254f7f98645d62698a0f83","#46":"3b/2d/a06c9aefb85e49dba3611eaebc857857","#47":"00/1a/dc66ad9420fa4846aab783408568a294","#48":"29/12/f08c36993df8402d8d8ba5080fdbe508","#49":"1c/32/10aa3281769d4c3daebb5e03acda3f59","#49.1":"25/17/6c09d26462fe4018906a8d5676786049","#50":"33/07/d24cd12f984b4256962b81088a7d71b9","#51":"2a/04/f4497152c0dc4474b3ab0ee10eb09677","#52":"07/33/757cfd85f9f6404da056af6946d7dd98","#53":"1e/25/ed34c9c876e6404c87be2b7ee174043b","#54":"37/0c/befa874bbf044992a912ba37cd9b95ca","#55":"14/15/19faafd599c74801a49ee380898c5414","#56":"15/19/f758994144b14fd9bdb8461993ebc9a7","#57":"3f/24/4255390b27d54752a916441e9c723252","#58":"1d/3c/a5fc7986e377466fa9885c6ac61ed946","#59":"02/08/bca61967dbea4f41bfd6f056f4f0d749","#60":"00/1f/872b7a037ba0428ebc78379e518b3843","#61":"3a/09/c7aee10b084741078f133a22b2c3d015","#62":"3f/1c/952a6488f19b4ae5adfb66d085fb8ebc","#63":"15/09/ecfdcea1198c4fbf99f0434efd0f9923"},
    "dpl-suicide": {},
    "dpl-merc": {},
    "dpl-tu09": {},
    "dpl-max": {},
    "dpl-max2": {},
    "dpl-v4": {"#1":"05/2e/8f2b60a93cf549f092cd15aac888b890","#2":"36/30/2b15c6fda4744f5aa7a4394cbf2b6ef2","#3":"0c/12/6020683829414ca28e0058ed53becc2a","#4":"38/39/5ce24bbc8c134721925fcb98c30a4426","#5":"13/0a/73e8973dc6d84ee89017137b460c3428","#6":"22/17/7a9e3229806d487bac89ed81433c69de","#7":"20/0b/f64f1f4713974e7c80ceb63ba4eb71b3","#8":"18/1e/325bd5014feb4b4ca743a3acf161b3e6","#9":"34/2e/6daf7ad0cc6041288f5fdbac2e0a514a","#10":"21/3f/bbda067462ab472482947d41ae3485f9","#11":"3a/22/3070da011a2244f59e00d0e0fea302dc","#12":"39/00/521cac81cf044e71b83469251a2dd9c5","#13":"1a/19/83f74783e3ce4f1391d0dac0d272bfe3","#14":"02/29/8593f7da058842d493f310cad7c7ff99","#15":"09/1f/dc94177f1a164ec6bbe86c576ed2b87b","#16":"3e/3e/c6262b9848bd41d6bc8982696dc0f9fd","#17":"32/16/6ca6a8a5e78348f9a0653908b29565f7","#18":"2c/21/9c46be21a2dd484a9c9fe3f5ff4636dc","#19":"06/32/a1fa8585e15e4ccb8e9a267c47e6d0ae","#20":"31/2f/fe350b95db504c9d90403e9c4b80f164","#21":"26/2e/b7318ba8fc7d4f6d94219d0130cecf9f","#22":"09/33/5f28662762b34a45a21513eecc743995","#23":"24/2a/2c25b89d0f0e43f4ba97f31949f35d86","#24":"0a/00/228f80d1e3d04d689b4370c87212c6a8","#25":"02/2b/200ab3dbec9c421fb23d199d53db80f8","#26":"2a/07/6f088e6e671544d68b88c4d5a28530d6","#27":"15/1c/552a8f5e38a5461bbe8018b1ba79abd1","#28":"09/11/78ac7e33da514973912886db5e02b08a","#29":"12/34/51d08e4056e24341b66f25c30a12e17b","#30":"01/1f/8fc3b0e82def41958cda6d11bcb4f07d","#31":"03/3f/8bd43e2e3fe9458ca7377f5fb113f4f9","#32":"2f/01/c34874c0db594f23b66671560890f595","#33":"0d/15/4f169e06c5bc4c1d9eb655172b766133","#34":"37/3d/5cd75e597ad74e8ab1cb9d3fc5dffb12","#35":"00/00/ed056c8b4d714c0eb7a04d59b1004a38","#36":"03/1a/3e090918ae72464ba26796516d0f6fca","#37":"0a/3b/f6480281d96741ff80834cef804e65e5","#38":"0d/3d/26a304e47e2f4e0aa169eaf0e62028a2","#39":"36/1d/414c106ad17644ae937114aaf75fd262","#40":"13/35/f5c6563d8038473aa0403f0650f2a426","#41":"05/2b/a45314fb122e48a69be0d0c52dc23a20","#42":"2f/08/e6ca27e887b0440cb43e410ae27f72d6","#43":"28/12/44b5d84f2fcc403b85752aa1a50f3659","#44":"02/35/a9fb24eb35be4e8c9c30e9cef865ec92","#250":"00/15/737853e053544d78956b4ef9d43cd53c"},
    "dpl-hawkeye": {},
    "dpl-v5": {"#1":"04/1b/2635b5cf47d14456b5539ff222399d4f","#2":"18/24/8a63ead71bb64ac790f826c690a09834","#3":"27/33/9f2dd897123042a3b3e70c356cbad58a","#3.1":"09/11/ac4af2869abb40d7a959b95cd9f66c35","#4":"33/34/6267bd7db31648d0b108ccc21e73109f","#5":"0e/3a/a97394694b064045b92eb1a071f367f7","#6":"04/25/dc48ec4675184f9db3b5541e5fa3b09e","#7":"2c/1c/2b4f0a824ef1409a931cf206fc37989b","#8":"14/29/aa9b55dd0b0147438e328b55b3083641","#9":"31/35/40c189b506ce4960a01a60d1ee472b79","#10":"15/32/c67f4eb814924f5888250ca44be29978","#11":"01/09/117be0c004ae44398cf0e03af4f5ef2f","#12":"2c/0c/db0f4a2cee4f48d3b53c1ebb5b620be0","#13":"02/06/83347736bf3b495ead896a8003af401b","#14":"3e/04/62feee944c1b43aebe3c0bb155ffc4ea","#15":"0f/17/73199a8956a14091b65e23b817da1a46","#16":"3e/23/379d7a326c5c45298fb1e360dc436f59","#17":"2c/21/40f3f85a42774868965771f0f5e928df","#18":"1a/2f/5f54210475154e72ad0f9d2869bafc89","#19":"2d/3a/b674882cea89453b9953f2f9faa2f8be","#20":"2f/2a/411be323343f42f1a46121a7ab0d65fd","#21":"2e/0c/99e3240097d24fc8aea326f8a68ce0b6","#22":"17/0c/2199c5b1dddd4d1f8d418cb1a0b65f3f","#23":"1a/27/d2f7c4c6fd49478187c06e935a565a41","#24":"03/10/b5d392e6c65845c7b52a75b7f0a663a0","#25":"07/09/161b9328ea664dc6bb6f13b6e19872d3","#26":"07/38/36d78b2e1b424f469640eb7f131b52ae","#27":"15/3b/ae688efc2bc74d469570b5ad082d4324","#28":"06/33/3cc202e7b35e4679b7cf6bd27b314abd","#29":"3e/02/aa825350e9874c8b9173f86836685275","#30":"2c/05/22c5aeabf0e54e06b199e357c60fedb9","#31":"0e/01/be5698ff11ea426ea088c33c2174e538","#32":"0d/3a/92cc050aa22d43108c4069c996c8f448","#33":"10/2a/9834897b078f464a8977576ce1aef080","#34":"2d/18/a3918086bf7b46908483a07666172e8b","#35":"23/13/e22b4b2b07d7453e9ebb646f5ed182e8","#36":"1d/0c/097cf52e7a744308a4dbf63cb884e3cd"},
    "dpl-mfm1": {},
    "dpl-mfm2": {},
    "dpl-smdp": {},
    "dpl-despicable": {},
    "dpl-v6": {},
    "dpl-v7": {},
    "dpl-v8": {},
    "dpl-v9": {},
};
const DEADPOOL_SERIES = [
    // 1991-1994: primera aparición y primeras miniseries.
    { vol: "dpl-nm", nombre: "The New Mutants", anios: "1991", era: _DP1, rangos: [[98, 98]], alias: ["New Mutants", "The New Mutants"], verificado: true },
    _dpn("dpl-cc", "Deadpool: The Circle Chase", "1993", _DP1, 4, ["The Circle Chase", "Deadpool Circle Chase"]),
    // Vol. 1 (1994): Mark Waid / Ian Churchill, "Sins of the Past" (Marvel Database la cuenta como Vol. 2).
    { vol: "dpl-v1", nombre: "Deadpool Vol. 1", anios: "1994-1995", era: _DP1, rangos: [[1, 4]], alias: ["Deadpool", "Deadpool Vol. 2", "Deadpool (Vol. 2)", "Deadpool: Sins of the Past", "Sins of the Past", "Deadpool Vol. 1994", "Deadpool (1994)"], verificado: true },
    // Vol. 2 (1997-2002, Joe Kelly / Priest / Simone): #1-69, #-1 (jul. 1997) y #0. Corte de era aproximado: #37 = ene. 2000.
    { vol: "dpl-v2", nombre: "Deadpool Vol. 2 (1997)", anios: "1997-2002", era: _DP1, rangos: [[1, 36, _DP1], [37, 69, _DP2]], extras: ["#-1", "#0"], alias: ["Deadpool", "Deadpool Vol. 3", "Deadpool (Vol. 3)", "Deadpool Vol. 1997", "Deadpool (1997)"], verificado: true },
    _dp1("dpl-dd-annual97", "Daredevil/Deadpool Annual (1997)", "1997", _DP1, ["Daredevil/Deadpool Annual", "Daredevil/Deadpool '97"], true),
    _dp1("dpl-death-annual98", "Deadpool & Death Annual (1998)", "1998", _DP1, ["Deadpool/Death Annual", "Deadpool & Death Annual", "Deadpool/Death '98"], false),
    _dp1("dpl-tu98", "Deadpool Team-Up (1998)", "1998", _DP1, [], false),
    // Agent X (2002-04): Alex Hayden toma el manto de Deadpool; el pedido lo incluye.
    { vol: "dpl-agentx", nombre: "Agent X", anios: "2002-2004", era: _DP2, rangos: [[1, 15]], alias: ["Agent X"], verificado: true },
    { vol: "dpl-cd", nombre: "Cable & Deadpool", anios: "2004-2008", era: _DP2, rangos: [[1, 50]], alias: ["Cable/Deadpool", "Cable and Deadpool", "Cable & Deadpool"], verificado: true },
    // Vol. 3 (2008-12, Daniel Way): #1-63, #33.1, #49.1, #900 (dic. 2009) y #1000 (oct. 2010) + Annual #1 (Games of Death, 2009). #13 = ene. 2010.
    { vol: "dpl-v3", nombre: "Deadpool Vol. 3", anios: "2008-2012", era: _DP2, rangos: [[1, 12, _DP2], [13, 63, _DPA]], extras: [["#900", _DP2], ["#1000", _DPA], ["#33.1", _DPA], ["#49.1", _DPA], ["Annual #1", _DP2]], alias: ["Deadpool", "Deadpool Vol. 4", "Deadpool (Vol. 4)", "Deadpool Vol. 2008", "Deadpool Vol. 2009", "Deadpool (2008)"], verificado: true },
    { vol: "dpl-suicide", nombre: "Deadpool: Suicide Kings", anios: "2009", era: _DP2, rangos: [[1, 5]], alias: ["Suicide Kings"], estricto: true, verificado: true },
    // Merc with a Mouth (2009-10): #1-13; corte de era estimado (#5 = ene. 2010).
    { vol: "dpl-merc", nombre: "Deadpool: Merc with a Mouth", anios: "2009-2010", era: _DP2, rangos: [[1, 4, _DP2], [5, 13, _DPA]], alias: ["Merc with a Mouth", "Deadpool Merc with a Mouth"], verificado: false },
    { vol: "dpl-tu09", nombre: "Deadpool Team-Up (2009)", anios: "2009-2011", era: _DP2, rangos: [[883, 899]], alias: ["Deadpool Team-Up"], estricto: true, verificado: true },
    _dpn("dpl-wws", "Deadpool: Wade Wilson's War", "2010", _DPA, 4, ["Wade Wilson's War"]),
    _dpn("dpl-pulp", "Deadpool Pulp", "2010-2011", _DPA, 4, ["Deadpool: Pulp", "Pulp"], false),
    { vol: "dpl-max", nombre: "Deadpool Max", anios: "2010-2011", era: _DPA, rangos: [[1, 12]], alias: ["Deadpool MAX", "Deadpool: Max"], verificado: false },
    _dpn("dpl-prelude", "Prelude to Deadpool Corps", "2010", _DPA, 5, [], false),
    _dpn("dpl-corps", "Deadpool Corps", "2010-2011", _DPA, 12, ["Deadpool Corps"]),
    _dpn("dpl-fear", "Fear Itself: Deadpool", "2011", _DPA, 3, [], false),
    { vol: "dpl-max2", nombre: "Deadpool Max 2", anios: "2011-2012", era: _DPA, rangos: [[1, 6]], alias: ["Deadpool MAX 2"], verificado: false },
    _dp1("dpl-max-xmas", "Deadpool Max X-Mas Special", "2011", _DPA, ["Deadpool MAX X-Mas Special", "Deadpool Max Xmas Special"], false),
    // Deadpool Kills the Marvel Universe y variantes: realidades alternativas (Tierra-12041 y otras).
    _dpn("dpl-kmu", "Deadpool Kills the Marvel Universe", "2011-2012", _DPR, 4, []),
    // Vol. 4 (Marvel NOW!, 2012-15, Posehn/Duggan): #1-45 + Annual #1-2 (2013-14). Legacy #250 no confirmado, no cargado.
    { vol: "dpl-v4", nombre: "Deadpool Vol. 4", anios: "2012-2015", era: _DPA, rangos: [[1, 45]], extras: ["Annual #1", "Annual #2"], alias: ["Deadpool", "Deadpool Vol. 5", "Deadpool (Vol. 5)", "DEADPOOL Vol. 5", "Deadpool Vol. 2012", "Deadpool Vol. 2013", "Deadpool Vol. 2014", "Deadpool (2012)"], verificado: true },
    _dpn("dpl-killustrated", "Deadpool Killustrated", "2013", _DPR, 4, ["Classic Killustrated"]),
    _dpn("dpl-kdp", "Deadpool Kills Deadpool", "2013", _DPR, 4, ["Deadpool kills Deadpool"]),
    _dpn("dpl-vsxf", "Deadpool vs. X-Force", "2014", _DPA, 4, ["Deadpool vs X-Force"]),
    _dpn("dpl-aow", "Deadpool's Art of War", "2014", _DPA, 4, ["DEADPOOL’S ART OF WAR", "Deadpool: Art of War", "Deadpool Art of War"]),
    _dpn("dpl-notld", "Night of the Living Deadpool", "2014", _DPR, 4, []),
    { vol: "dpl-hawkeye", nombre: "Hawkeye vs. Deadpool", anios: "2014-2015", era: _DPA, rangos: [[1, 4]], extras: ["#0"], alias: ["Hawkeye vs Deadpool"], verificado: true },
    _dpn("dpl-gauntlet", "Deadpool: Dracula's Gauntlet", "2014", _DPA, 7, ["Dracula's Gauntlet"]),
    // Vol. 5 (2015-17, Gerry Duggan): fuentes dan #1-27 y hasta #36. Legacy no confirmado.
    { vol: "dpl-v5", nombre: "Deadpool Vol. 5", anios: "2015-2017", era: _DPA, rangos: [[1, 36]], extras: ["Annual #1"], alias: ["Deadpool", "Deadpool Vol. 6", "Deadpool (Vol. 6)", "Deadpool (Vol. 4)", "Deadpool Vol. 2015", "Deadpool Vol. 2016", "Deadpool Vol. 2017", "Deadpool (2015)"], verificado: false },
    _dpn("dpl-thanos", "Deadpool vs. Thanos", "2015", _DPA, 4, ["Deadpool vs Thanos"]),
    _dpn("dpl-sss", "Deadpool's Secret Secret Wars", "2015", _DPA, 4, ["Secret Secret Wars"]),
    _dpn("dpl-mrs", "Mrs. Deadpool and the Howling Commandos", "2015", _DPA, 4, [], true),
    _dpn("dpl-rotld", "Return of the Living Deadpool", "2015", _DPR, 4, []),
    _dpn("dpl-split", "Deadpool & Cable: Split Second", "2015-2016", _DPA, 3, ["Deadpool and Cable: Split Second", "Split Second"], false),
    _dpn("dpl-bib", "Deadpool: Back in Black", "2016", _DPA, 5, ["Deadpool Back in Black", "Back in Black"], false),
    _dpn("dpl-soon", "Deadpool: Too Soon?", "2016", _DPA, 4, ["Too Soon?"]),
    { vol: "dpl-mfm1", nombre: "Deadpool & the Mercs for Money Vol. 1", anios: "2016", era: _DPA, rangos: [[1, 5]], alias: ["Deadpool & The Mercs for Money", "Deadpool and the Mercs for Money", "Mercs for Money"], estricto: true, verificado: false },
    { vol: "dpl-mfm2", nombre: "Deadpool & the Mercs for Money Vol. 2", anios: "2016-2017", era: _DPA, rangos: [[1, 10]], extras: ["Annual #1"], alias: ["Deadpool & the Mercs for Money Vol. 2", "Deadpool and the Mercs for Money Vol. 2", "the Mercs for Money", "Mercs for Money Vol. 2"], estricto: true, verificado: false },
    _dpn("dpl-gambit", "Deadpool v Gambit", "2016", _DPA, 5, ["Deadpool vs Gambit", "Deadpool vs. Gambit"]),
    _dp1("dpl-lastdays", "Deadpool: Last Days of Magic", "2016", _DPA, ["Last Days of Magic"], false),
    { vol: "dpl-smdp", nombre: "Spider-Man/Deadpool", anios: "2016-2019", era: _DPA, rangos: [[1, 50]], extras: ["#1.MU"], alias: ["Spider-Man / Deadpool", "Spider-Man/Deadpool"], estricto: true, verificado: true },
    _dpn("dpl-duck", "Deadpool the Duck", "2017", _DPR, 5, [], false),
    _dpn("dpl-oml", "Deadpool vs. Old Man Logan", "2017", _DPA, 5, ["Deadpool vs Old Man Logan", "Deadpool Vs. Old Man Logan"]),
    _dpn("dpl-punisher", "Deadpool vs. The Punisher", "2017", _DPA, 5, ["Deadpool Versus The Punisher", "Deadpool vs The Punisher", "Deadpool Vs. The Punisher"]),
    _dpn("dpl-badblood", "Deadpool: Bad Blood", "2017", _DPA, 4, ["Bad Blood"], false),
    _dpn("dpl-kmu2", "Deadpool Kills the Marvel Universe Again", "2017", _DPR, 5, []),
    // Despicable Deadpool (2017-18): numeración legacy #287-300.
    { vol: "dpl-despicable", nombre: "Despicable Deadpool", anios: "2017-2018", era: _DPA, rangos: [[287, 300]], alias: ["The Despicable Deadpool", "Despicable Deadpool"], verificado: true },
    // Vol. 6 (2018-19, Skottie Young): #1-15 (legacy no cargado).
    { vol: "dpl-v6", nombre: "Deadpool Vol. 6", anios: "2018-2019", era: _DPA, rangos: [[1, 15]], alias: ["Deadpool", "Deadpool Vol. 7", "Deadpool (Vol. 7)", "Deadpool Vol. 2018", "Deadpool (2018)"], verificado: true },
    _dpn("dpl-assassin", "Deadpool: Assassin", "2018", _DPA, 6, ["Assassin"], true),
    // Vol. 7 (2019-20, Kelly Thompson): #1-10 + Annual #1 (2019).
    { vol: "dpl-v7", nombre: "Deadpool Vol. 7", anios: "2019-2020", era: _DPA, rangos: [[1, 10]], extras: ["Annual #1"], alias: ["Deadpool", "Deadpool Vol. 8", "Deadpool (Vol. 8)", "Deadpool Vol. 2019", "Deadpool (2019)"], verificado: true },
    _dpn("dpl-bwb", "Deadpool: Black, White & Blood", "2021", _DPA, 4, ["Deadpool Black White & Blood", "Black, White & Blood"], false),
    _dp1("dpl-nerdy", "Deadpool: Nerdy 30", "2021", _DPA, ["Nerdy 30", "Deadpool Nerdy 30"], false),
    // Vol. 8 (2022-23, Alyssa Wong): #1-10.
    { vol: "dpl-v8", nombre: "Deadpool Vol. 8", anios: "2022-2023", era: _DPA, rangos: [[1, 10]], alias: ["Deadpool", "Deadpool Vol. 9", "Deadpool (Vol. 9)", "Deadpool Vol. 2022", "Deadpool (2022)"], verificado: true },
    _dp1("dpl-seven", "Deadpool: Seven Slaughters", "2023", _DPA, ["Seven Slaughters"], false),
    _dpn("dpl-badder", "Deadpool: Badder Blood", "2023", _DPA, 5, ["Badder Blood"], false),
    // Vol. 9 (2024-, Cody Ziglar): ~15 números a dic. 2026 (sin cotejar; numeración legacy #350 no cargada).
    { vol: "dpl-v9", nombre: "Deadpool Vol. 9", anios: "2024-actualidad", era: _DPA, rangos: [[1, 15]], alias: ["Deadpool", "Deadpool Vol. 10", "Deadpool (Vol. 10)", "Deadpool Vol. 2024", "Deadpool (2024)"], verificado: false },
    _dpn("dpl-wwiii", "Deadpool & Wolverine: WWIII", "2024", _DPA, 3, ["Deadpool/Wolverine: WWIII", "Deadpool and Wolverine: WWIII", "WWIII"], false),
];
DEADPOOL_SERIES.forEach(s => { s.portadas = DEADPOOL_PORTADAS[s.vol]; });
const DEADPOOL_ENTRADAS = construirEntradasRun(DEADPOOL_SERIES, "deadpool-run-usa");
poblarBotonesVolumenRun("deadpool-run-usa", DEADPOOL_SERIES);
