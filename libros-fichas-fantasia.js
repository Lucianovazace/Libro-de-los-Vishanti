// Fichas de la tanda 2 de fantasía (generado por tools/cargar-tanda2.js). Mismo formato que libros-fichas.js.
(function () {
    'use strict';
    const D = (window.LIBROS_FICHAS = window.LIBROS_FICHAS || {});
    const VV = (window.LIBROS_VINCULOS = window.LIBROS_VINCULOS || {});
    function F(autor, filas) {
        const o = (D[autor] = D[autor] || {});
        filas.forEach(([titulo, saga, n, s]) => { o[titulo] = { s: s, saga: saga || null, n: n || null }; });
    }
    F("J.R.R. Tolkien", [
        [
            "El Hobbit",
            "El Hobbit y El Señor de los Anillos",
            1,
            "Bilbo Bolsón, un hobbit apegado a su comodidad, recibe la visita inesperada del mago Gandalf y de trece enanos que lo reclutan para recuperar un tesoro custodiado por un dragón. Un viaje lleno de trasgos, trolls y criaturas extrañas que cambiará para siempre a su protagonista."
        ],
        [
            "La comunidad del anillo",
            "El Hobbit y El Señor de los Anillos",
            2,
            "Frodo Bolsón hereda un anillo que resulta ser el arma más temida del Señor Oscuro. Una compañía de nueve miembros parte desde la Comarca con la misión de llevarlo hasta el único lugar donde puede ser destruido. Primera parte de El Señor de los Anillos."
        ],
        [
            "Las dos torres",
            "El Hobbit y El Señor de los Anillos",
            3,
            "La Comunidad se ha roto. Mientras Frodo y Sam avanzan hacia Mordor guiados por una criatura ambigua, el resto de los compañeros se ve arrastrado a la guerra que se abate sobre los reinos de los hombres. Segunda parte de El Señor de los Anillos."
        ],
        [
            "El retorno del rey",
            "El Hobbit y El Señor de los Anillos",
            4,
            "Las fuerzas de Sauron se lanzan sobre Gondor mientras la misión del Anillo entra en su tramo más difícil. Aliados antiguos y nuevos se reúnen para una última batalla, y los héroes deberán afrontar lo que los espera al final del camino. Cierre de El Señor de los Anillos."
        ],
        [
            "El Silmarillion",
            "Legendarium de la Tierra Media",
            null,
            "Recopilación de los mitos y leyendas de las Edades antiguas de la Tierra Media: la creación del mundo, el despertar de los elfos, la forja de los Silmarils y la guerra por su posesión. Es el trasfondo histórico sobre el que se apoyan El Hobbit y El Señor de los Anillos. Edición póstuma de Christopher Tolkien."
        ],
        [
            "Cuentos inconclusos",
            "Legendarium de la Tierra Media",
            null,
            "Relatos y fragmentos de distintas épocas de la Tierra Media que su autor no llegó a terminar, con notas de Christopher Tolkien: la historia de Tuor, los hijos de Húrin, los jinetes de Rohan o los magos istari, entre otros."
        ],
        [
            "Los hijos de Húrin",
            "Legendarium de la Tierra Media",
            null,
            "Una de las grandes tragedias de la Primera Edad: la maldición que Morgoth arroja sobre Húrin y su familia, y el destino de Túrin Turambar y su hermana Niënor. Texto reconstruido por Christopher Tolkien a partir de los manuscritos de su padre."
        ],
        [
            "Beren y Lúthien",
            "Legendarium de la Tierra Media",
            null,
            "La historia de amor entre el mortal Beren y la elfa Lúthien, núcleo del legendarium de Tolkien, reunida con las distintas versiones que el autor fue escribiendo a lo largo de su vida. Edición de Christopher Tolkien."
        ],
        [
            "La caída de Gondolin",
            "Legendarium de la Tierra Media",
            null,
            "El relato de la ciudad élfica oculta de Gondolin, su rey Turgon y el héroe Tuor, y de la ofensiva de Morgoth contra ella. Uno de los tres grandes cuentos de la Primera Edad, presentado con sus distintas versiones."
        ],
        [
            "La caída de Arturo",
            null,
            null,
            "Poema narrativo en verso aliterativo inglés antiguo que Tolkien dejó inconcluso: los últimos días del rey Arturo, la traición en Britania y la campaña contra los sajones. Incluye ensayos de Christopher Tolkien sobre el origen y las fuentes del texto."
        ],
        [
            "Cuentos desde el Reino Peligroso",
            null,
            null,
            "Antología de relatos y poemas breves de fantasía de Tolkien, entre ellos Egidio, el granjero de Ham, El herrero de Wootton Mayor, y los poemas de Las aventuras de Tom Bombadil. Pensada para lectores de todas las edades."
        ],
        [
            "Árbol y hoja",
            null,
            null,
            "Reúne el ensayo «Sobre los cuentos de hadas», donde Tolkien reflexiona sobre el género fantástico, y el relato «Hoja de Niggle», una breve alegoría sobre la creación artística."
        ],
        [
            "Cartas de Papá Noel",
            null,
            null,
            "Las cartas ilustradas que Tolkien escribió cada Navidad a sus hijos, firmadas por Papá Noel, con las aventuras del oso polar y los duendes del Polo Norte. Un libro íntimo y humorístico."
        ],
        [
            "Roverandom",
            null,
            null,
            "Un perro convertido en juguete por un mago viaja a la Luna y al fondo del mar en este cuento que Tolkien inventó para consolar a su hijo por la pérdida de un juguete. Publicado muchas décadas después."
        ],
        [
            "La leyenda de Sigurd y Gudrún",
            null,
            null,
            "Versión en verso de la saga nórdica de Sigurd el matador de dragones y de Gudrún, escrita por Tolkien con comentarios de Christopher Tolkien sobre la tradición de la Edda y la leyenda de los Volsungos."
        ],
        [
            "La caída de Númenor",
            "Legendarium de la Tierra Media",
            null,
            "Reúne los textos de Tolkien sobre la Segunda Edad: la isla de Númenor, el ascenso de Sauron, los Anillos de Poder y la caída del reino. Edición de Brian Sibley."
        ],
        [
            "Cartas de J.R.R. Tolkien",
            null,
            null,
            "Selección de la correspondencia de Tolkien con editores, familiares y lectores, preparada por Humphrey Carpenter con Christopher Tolkien. Explica el origen de sus obras y su idea del mito y la lengua."
        ],
        [
            "La historia de Kullervo",
            null,
            null,
            "Primer relato extenso de Tolkien, inspirado en el Kalevala finlandés, que anticipa el trasfondo de Túrin. Edición de Verlyn Flieger con notas y manuscritos."
        ],
        [
            "Los monstruos y los críticos",
            null,
            null,
            "Recopilación de ensayos de Tolkien sobre filología, literatura medieval y creación, incluido el célebre «Beowulf: los monstruos y los críticos» y «Sobre los cuentos de hadas»."
        ],
        [
            "Beowulf",
            null,
            null,
            "Traducción en prosa del poema anglosajón, con el comentario crítico del profesor Tolkien, el cuento Sellic Spell y su poema Lay of Aotrou. Edición de Christopher Tolkien."
        ],
        [
            "La naturaleza de la Tierra Media",
            "Legendarium de la Tierra Media",
            null,
            "Escritos tardíos de Tolkien sobre la metafísica y la naturaleza de la Tierra Media: la vida de elfos y enanos, el tiempo, la geografía y la cultura. Edición de Carl F. Hostetter."
        ]
    ]);
    F("Brandon Sanderson", [
        [
            "Elantris",
            "Cosmere",
            null,
            "Elantris era la ciudad de los dioses, hasta que una catástrofe la convirtió en un lugar maldito. Años después, el príncipe Raoden es arrojado allí y tendrá que descubrir qué ocurrió, mientras desde fuera su prometida Sarene busca salvar el reino de Arelon."
        ],
        [
            "El imperio final (Nacidos de la bruma 1)",
            "Nacidos de la bruma (Mistborn)",
            1,
            "En un mundo cubierto de ceniza, el Lord Legislador gobierna hace mil años. Vin, una joven ladrona, descubre que posee poderes de alomancia y se une a una banda que planea derrocarlo. Primera novela de Nacidos de la bruma."
        ],
        [
            "El pozo de la ascensión (Nacidos de la bruma 2)",
            "Nacidos de la bruma (Mistborn)",
            2,
            "Con el imperio en crisis y varios ejércitos acercándose a Luthadel, Elend y Vin deben sostener un frágil gobierno mientras una leyenda antigua amenaza con cambiarlo todo."
        ],
        [
            "El héroe de las eras (Nacidos de la bruma 3)",
            "Nacidos de la bruma (Mistborn)",
            3,
            "La niebla se vuelve más mortal y la ceniza cae sin descanso. Vin y Elend buscan la respuesta que pueda salvar al mundo antes de que sea tarde. Cierre de la trilogía original de Nacidos de la bruma."
        ],
        [
            "El aliento de los dioses",
            "Cosmere",
            null,
            "Dos princesas hermanas, un dios que no desea serlo y un reino atravesado por el color y la magia del aliento. Una novela independiente del Cosmere sobre matrimonio, política y poder."
        ],
        [
            "El camino de los reyes (El Archivo de las Tormentas 1)",
            "El Archivo de las Tormentas",
            1,
            "En Roshar, donde las tormentas moldean el mundo, un soldado esclavizado, una joven erudita y un general guerrero se ven atrapados en una guerra por las legendarias Hojas Esquirladas. Primera entrega de la saga épica más ambiciosa del autor."
        ],
        [
            "Aleación de ley (Wax & Wayne 1)",
            "Wax & Wayne (Mistborn, Era 2)",
            1,
            "Tres siglos después de Nacidos de la bruma, el mundo vive una era de trenes, armas de fuego y electricidad. Waxillium Ladrian, un antiguo alguacil de la frontera, regresa a la ciudad para asumir su título nobiliario y se ve arrastrado de nuevo a la acción."
        ],
        [
            "Palabras radiantes (El Archivo de las Tormentas 2)",
            "El Archivo de las Tormentas",
            2,
            "Mientras la guerra por las Llanuras Quebradas continúa, Shallan viaja en busca de una ciudad legendaria y Kaladin enfrenta sus propias dudas sobre lo que significa proteger a los demás."
        ],
        [
            "Sombras de identidad (Wax & Wayne 2)",
            "Wax & Wayne (Mistborn, Era 2)",
            2,
            "Wax y Wayne investigan una serie de atentados y asesinatos en Elendel que parecen encubrir un plan mucho mayor. Un misterio policial en un mundo de magia basada en metales."
        ],
        [
            "Brazales de duelo (Wax & Wayne 3)",
            "Wax & Wayne (Mistborn, Era 2)",
            3,
            "Una antigua leyenda sobre un metal capaz de dar poder inmenso desencadena una carrera que obliga a Wax, Wayne y Marasi a recorrer el planeta. Cierre del primer arco de Wax & Wayne."
        ],
        [
            "Juramentada (El Archivo de las Tormentas 3)",
            "El Archivo de las Tormentas",
            3,
            "Tras la caída de las Llanuras Quebradas, Dalinar debe unir a los reinos de Roshar frente a una amenaza ancestral. La novela profundiza en el pasado de sus protagonistas."
        ],
        [
            "El ritmo de la guerra (El Archivo de las Tormentas 4)",
            "El Archivo de las Tormentas",
            4,
            "La guerra entre Roshar y los invasores entra en una fase tecnológica y estratégica nueva. Los Caballeros Radiantes deben encontrar la manera de frenar a un enemigo que parece anticiparse a cada movimiento."
        ],
        [
            "El metal perdido (Wax & Wayne 4)",
            "Wax & Wayne (Mistborn, Era 2)",
            4,
            "Una amenaza que atraviesa el pasado y el futuro del Cosmere obliga a Wax, Wayne y sus aliados a una última misión en Scadrial. Cierre de la segunda era de Nacidos de la bruma."
        ],
        [
            "Viento y verdad (El Archivo de las Tormentas 5)",
            "El Archivo de las Tormentas",
            5,
            "El enfrentamiento final entre Honor y Cultivación contra Odium se acerca. Quinta y última novela del primer arco del Archivo de las Tormentas."
        ],
        [
            "El alma del emperador",
            "Cosmere",
            null,
            "Shai, una falsificadora condenada, recibe la tarea de recrear el alma del emperador herido. Una novela corta de intriga y magia ambientada en el Cosmere."
        ],
        [
            "Trenza del mar Esmeralda",
            "Cosmere",
            null,
            "Tress vive en una isla rodeada por un mar de esporas. Cuando el hombre que ama es secuestrado por un capitán pirata, se embarca en un viaje de aventuras con aire de cuento de hadas."
        ],
        [
            "Yumi y el pintor de pesadillas",
            "Cosmere",
            null,
            "Yumi y Painter están conectados por un hechizo que los une en sueños. Una historia de amor y creación artística entre dos mundos muy distintos."
        ],
        [
            "El Rithmatista",
            null,
            null,
            "En una academia donde los estudiantes aprenden a dibujar líneas de tiza con poder para defender el mundo, un joven sin dotes mágicas se ve envuelto en la desaparición de varios alumnos."
        ],
        [
            "Steelheart (Trilogía de los Reckoners 1)",
            "Trilogía de los Reckoners",
            1,
            "Hace diez años, un cataclismo dio poderes a unos pocos humanos, que se convirtieron en tiranos. David quiere vengar la muerte de su padre y se une a los Reckoners, una banda de cazadores de Épicos."
        ],
        [
            "Firefight (Trilogía de los Reckoners 2)",
            "Trilogía de los Reckoners",
            2,
            "Los Reckoners viajan a Babilar, una ciudad inundada, donde David cree encontrar respuestas sobre los Épicos y sobre una de sus aliadas."
        ],
        [
            "Calamity (Trilogía de los Reckoners 3)",
            "Trilogía de los Reckoners",
            3,
            "Cierre de la trilogía: David enfrenta al Épico más poderoso de todos con la esperanza de descubrir el origen del cataclismo."
        ],
        [
            "Escuadrón (Escuadrón 1)",
            "Escuadrón (Skyward)",
            1,
            "Spensa sueña con ser piloto aunque su padre fue declarado cobarde. En un planeta asediado por una raza alienígena, tendrá que demostrar su valor y descubrir el secreto de su nave."
        ],
        [
            "Estelar (Escuadrón 2)",
            "Escuadrón (Skyward)",
            2,
            "Spensa se infiltra en el imperio enemigo para descubrir la verdad sobre la guerra que enfrenta a su pueblo, y se encuentra con aliados inesperados."
        ],
        [
            "Citónica (Escuadrón 3)",
            "Escuadrón (Skyward)",
            3,
            "Spensa viaja por el cosmos buscando la forma de proteger su planeta. Tercera entrega de la saga espacial juvenil del autor."
        ],
        [
            "Danzante del filo",
            "El Archivo de las Tormentas",
            null,
            "Lift, la joven Radiante que roba comida y se desliza sobre el suelo, llega a la ciudad de Yeddaw. Novela corta del Archivo de las Tormentas, publicada entre Juramentada y El ritmo de la guerra."
        ],
        [
            "Esquirla del Amanecer",
            "El Archivo de las Tormentas",
            null,
            "Rysn, mercader herida en un accidente, parte en expedición por mares extraños en busca de una isla legendaria. Novela corta del Archivo de las Tormentas."
        ],
        [
            "El hombre iluminado",
            "Cosmere",
            null,
            "Un hombre despierta en un planeta donde el sol quema la superficie y los habitantes viven en perpetuo movimiento para huir de él. Una novela breve del Cosmere con ritmo de aventura."
        ],
        [
            "Arcanum ilimitado",
            "Cosmere",
            null,
            "Antología de relatos del Cosmere: cuentos ambientados en los distintos mundos de Sanderson, entre ellos Edgedancer, Aleación, El alma del emperador y la historia completa de Elantris."
        ],
        [
            "Legión: Las múltiples vidas de Stephen Leeds",
            null,
            null,
            "Stephen Leeds es un hombre con la capacidad de manifestar múltiples alucinaciones, cada una con una profesión y conocimiento propio. Reúne las novelas cortas de la serie."
        ],
        [
            "Alcatraz contra los bibliotecarios malvados",
            null,
            null,
            "Alcatraz Smedry recibe un saco de arena por su cumpleaños y se ve arrastrado a una guerra secreta entre un mundo oculto y los bibliotecarios que dominan el mundo conocido. Fantasía humorística juvenil."
        ]
    ]);
    F("Andrzej Sapkowski", [
        [
            "El último deseo",
            "Geralt de Rivia (The Witcher)",
            1,
            "Geralt de Rivia es un brujo, un cazador de monstruos a sueldo. Esta colección de relatos presenta a Geralt, a la hechicera Yennefer y al bardo Jaskier, enlazados por una historia marco. Es la puerta de entrada a la saga."
        ],
        [
            "La espada del destino",
            "Geralt de Rivia (The Witcher)",
            2,
            "Nuevos relatos del brujo que prefiguran el encuentro con Ciri, la niña a la que el destino lo ha unido. Segunda colección de cuentos de Geralt."
        ],
        [
            "La sangre de los elfos",
            "Geralt de Rivia (The Witcher)",
            3,
            "Primera novela de la saga. Geralt cuida y entrena a Ciri en la fortaleza de Kaer Morhen mientras los reinos del Norte se preparan para la guerra con Nilfgaard."
        ],
        [
            "Tiempo de odio",
            "Geralt de Rivia (The Witcher)",
            4,
            "La guerra se aproxima y Geralt y Yennefer buscan proteger a Ciri en medio de conspiraciones políticas y traiciones entre hechiceros."
        ],
        [
            "Bautismo de fuego",
            "Geralt de Rivia (The Witcher)",
            5,
            "Con la guerra devastando el Norte, Geralt reúne una extraña compañía para rescatar a Ciri."
        ],
        [
            "La torre de la golondrina",
            "Geralt de Rivia (The Witcher)",
            6,
            "Ciri está sola y perseguida mientras Geralt la busca. Los hilos de la saga convergen hacia el enfrentamiento final."
        ],
        [
            "La dama del lago",
            "Geralt de Rivia (The Witcher)",
            7,
            "Cierre de la saga del brujo: los destinos de Geralt, Yennefer y Ciri se resuelven mientras se desvela el sentido del título."
        ],
        [
            "Estación de tormentas",
            "Geralt de Rivia (The Witcher)",
            null,
            "Novela independiente ambientada entre los relatos de la primera etapa. Geralt es acusado de un crimen y debe recuperar sus espadas, robadas por una hechicera."
        ],
        [
            "Narrenturm",
            "Trilogía husita",
            1,
            "Reinmar de Bielau, médico y mago en la Silesia del siglo XV, es perseguido por la Inquisición en pleno conflicto husita. Primera novela de la trilogía husita."
        ],
        [
            "Lux perpetua",
            "Trilogía husita",
            3,
            "Cierre de la trilogía husita: Reinmar y sus compañeros, atrapados en una Europa convulsionada por guerras religiosas."
        ]
    ]);
    F("Neil Gaiman", [
        [
            "Coraline",
            null,
            null,
            "Coraline descubre una puerta en su nueva casa que conduce a un departamento igual al suyo, con una «otra madre» que quiere que se quede para siempre. Una historia de terror para lectores jóvenes."
        ],
        [
            "Stardust (El misterio de la estrella)",
            null,
            null,
            "En el pueblo de Muro, un joven promete a su amada traerle una estrella caída del cielo. Su viaje al reino de Faerie lo pondrá en camino de brujas, príncipes y criaturas mágicas."
        ],
        [
            "Buenos presagios (con Terry Pratchett)",
            null,
            null,
            "Un ángel y un demonio, amigos de siglos, quieren evitar el Apocalipsis porque están cómodos en la Tierra. Pero el Anticristo se ha perdido en el camino. Comedia apocalíptica escrita a cuatro manos con Terry Pratchett."
        ],
        [
            "Neverwhere",
            null,
            null,
            "Richard Mayhew ayuda a una chica herida en la calle y descubre Londres Abajo, un mundo paralelo de ángeles caídos, ratas parlantes y mercados bajo las estaciones."
        ],
        [
            "American Gods",
            null,
            null,
            "Shadow, un ex presidiario, es contratado por el misterioso Mr. Wednesday y se ve envuelto en una guerra entre los dioses antiguos y los nuevos dioses de la modernidad, a lo largo de un viaje por los Estados Unidos."
        ],
        [
            "El libro del cementerio",
            null,
            null,
            "Nadie Owens crece en un cementerio, criado por fantasmas, tras haber escapado de un asesino. Un homenaje a El libro de la selva en clave gótica."
        ],
        [
            "Humo y espejos",
            null,
            null,
            "Colección de cuentos, poemas y relatos breves de fantasía, terror y humor del autor."
        ],
        [
            "Objetos frágiles",
            null,
            null,
            "Antología de relatos y poemas que incluye un caso de Sherlock Holmes con tentáculos lovecraftianos y un episodio de American Gods."
        ],
        [
            "Mitos nórdicos",
            null,
            null,
            "Gaiman recrea los mitos de dioses y gigantes de la tradición escandinava, desde la creación del mundo hasta el Ragnarök, con Odín, Thor y Loki como protagonistas."
        ],
        [
            "Los hijos de Anansi",
            null,
            null,
            "Fat Charlie Nancy descubre que su padre era un dios, y que tiene un hermano con poderes que no conocía. Un cuento cómico y sobrenatural con dioses africanos."
        ],
        [
            "El océano al final del camino",
            null,
            null,
            "Un hombre regresa a su pueblo natal para un funeral y recuerda lo que ocurrió cuando tenía siete años, en la granja al final del camino donde vivía una niña llamada Lettie y su océano."
        ]
    ]);
    F("Terry Pratchett", [
        [
            "El color de la magia (Mundodisco 1)",
            "Mundodisco",
            1,
            "Rincewind, un mago fracasado, es contratado como guía de Dosflores, el primer turista del Mundodisco. Una parodia de la fantasía clásica en un mundo plano sostenido por cuatro elefantes y una tortuga gigante."
        ],
        [
            "La luz fantástica (Mundodisco 2)",
            "Mundodisco",
            2,
            "Continuación inmediata: Rincewind y Dosflores huyen al borde del mundo mientras una estrella roja amenaza con chocar con el Mundodisco."
        ],
        [
            "Ritos iguales (Mundodisco 3)",
            "Mundodisco",
            3,
            "Eskarina Smith, la octava hija de un octavo hijo, nace con capacidad para la magia en un mundo donde los magos son todos hombres. Primera historia de las brujas."
        ],
        [
            "Mort (Mundodisco 4)",
            "Mundodisco",
            4,
            "Mort, un chico torpe, es contratado como aprendiz de la Muerte. Cuando decide salvar a una princesa, el orden del universo se tambalea."
        ],
        [
            "Brujerías (Mundodisco 6)",
            "Mundodisco",
            6,
            "Tres brujas de Lancre se ven arrastradas a una trama de intriga y asesinato en torno al trono del reino. Parodia de Macbeth."
        ],
        [
            "Pirómides (Mundodisco 7)",
            "Mundodisco",
            7,
            "Teppic, un joven asesino formado en Ankh-Morpork, regresa a Djelibeybi para heredar el trono de su padre. Parodia del Egipto antiguo."
        ],
        [
            "¡Guardias! ¡Guardias! (Mundodisco 8)",
            "Mundodisco",
            8,
            "La Guardia de la Ciudad de Ankh-Morpork, apenas un puñado de hombres desmoralizados, debe enfrentarse a un dragón que amenaza con destruir la ciudad. Primera historia de la Guardia."
        ],
        [
            "Eric (Mundodisco 9)",
            "Mundodisco",
            9,
            "Eric, un joven aprendiz de demonólogo, invoca por error a Rincewind y le pide tres deseos. Una parodia de Fausto."
        ],
        [
            "Dioses menores (Mundodisco 13)",
            "Mundodisco",
            13,
            "Brutha, un novicio, descubre que su dios, Om, se ha manifestado en forma de tortuga. Una sátira sobre fe, poder e instituciones religiosas."
        ],
        [
            "Hombres de armas (Mundodisco 15)",
            "Mundodisco",
            15,
            "Un asesinato en Ankh-Morpork pone a prueba a la Guardia, que ahora incluye a un enano, un troll y una mujer licántropo."
        ],
        [
            "Mascarada (Mundodisco 18)",
            "Mundodisco",
            18,
            "Una serie de asesinatos sacude la Ópera de Ankh-Morpork. Agnes, una joven cantante, y las brujas de Lancre intentan resolverlo. Parodia de El fantasma de la ópera."
        ],
        [
            "Pies de barro (Mundodisco 19)",
            "Mundodisco",
            19,
            "Alguien está envenenando al Patricio de Ankh-Morpork y los golems de la ciudad empiezan a comportarse de forma extraña. Otra aventura de la Guardia."
        ],
        [
            "Papá Puerco (Mundodisco 20)",
            "Mundodisco",
            20,
            "La Muerte se encarga del trabajo del Papá Puerco, el equivalente de Papá Noel en el Mundodisco, tras la desaparición de este. Su nieta Susan intentará poner orden."
        ],
        [
            "Carpe Jugulum (Mundodisco 23)",
            "Mundodisco",
            23,
            "Una familia de vampiros civilizados invade el reino de Lancre. Las brujas Yaya Cera del Tiempo y Nanny Ogg deben enfrentarse a ellos."
        ],
        [
            "La verdad (Mundodisco 25)",
            "Mundodisco",
            25,
            "William de Worde crea el primer periódico de Ankh-Morpork. Cuando se ve envuelto en una conspiración política, la noticia se convierte en un arma."
        ],
        [
            "Ladrón del tiempo (Mundodisco 26)",
            "Mundodisco",
            26,
            "Los Historiadores quieren detener el tiempo. Susan y la Muerte intentarán evitar que un reloj perfecto acabe con el universo."
        ],
        [
            "Dinero a mansalva (Mundodisco 36)",
            "Mundodisco",
            36,
            "Moist von Lipwig, el estafador reformado, es puesto al mando del Banco Real de Ankh-Morpork. Segunda aventura de Moist."
        ],
        [
            "Snuff (Mundodisco 39)",
            "Mundodisco",
            39,
            "Samuel Vimes sale de la ciudad de vacaciones, pero un crimen en el campo le devuelve su vocación de policía. Una de las últimas novelas de la saga."
        ]
    ]);
    const V = {
        "J.R.R. Tolkien": {
            "El Hobbit": [
                {
                    "f": "the-hobbit-an-unexpected-journey-2012",
                    "t": "Película: El Hobbit: Un viaje inesperado"
                },
                {
                    "f": "hobbit-desolation-of-smaug-2013",
                    "t": "Película: La desolación de Smaug"
                },
                {
                    "f": "hobbit-battle-of-five-armies-2014",
                    "t": "Película: La batalla de los cinco ejércitos"
                }
            ],
            "La comunidad del anillo": [
                {
                    "f": "lotr-fellowship-of-the-ring-2001",
                    "t": "Película: La Comunidad del Anillo"
                }
            ],
            "Las dos torres": [
                {
                    "f": "lotr-two-towers-2002",
                    "t": "Película: Las dos torres"
                }
            ],
            "El retorno del rey": [
                {
                    "f": "lotr-return-of-the-king-2003",
                    "t": "Película: El retorno del rey"
                }
            ]
        },
        "Neil Gaiman": {
            "Coraline": [
                {
                    "f": "coraline",
                    "t": "Película: Los Mundos de Coraline"
                }
            ],
            "Stardust (El misterio de la estrella)": [
                {
                    "f": "stardust-2007",
                    "t": "Película: Stardust (2007)"
                }
            ]
        }
    };
    Object.keys(V).forEach(a => { VV[a] = Object.assign(VV[a] || {}, V[a]); });
})();
