// Fichas de libros (sinopsis cortas escritas para el sitio, sin spoilers).
// Estructura: LIBROS_FICHAS[autor][título tal como figura en el sitio] = { s: sinopsis, saga: "serie", n: número en la serie }
// Las calificaciones de Goodreads salen de POPULARIDAD_LIBROS (libros-autores.js).
// Los vínculos con películas/series ya cargadas están en LIBROS_VINCULOS (al final).
(function () {
    'use strict';
    const D = (window.LIBROS_FICHAS = window.LIBROS_FICHAS || {});
    function F(autor, filas) {
        const o = (D[autor] = D[autor] || {});
        filas.forEach(([titulo, saga, n, s]) => { o[titulo] = { s: s, saga: saga || null, n: n || null }; });
    }

    // ---------------------------------------------------------------- Stephen King
    const TO = 'La Torre Oscura';
    const HODGES = 'Trilogía Bill Hodges';
    F('Stephen King', [
        ['It', null, null, 'Siete chicos de Derry, Maine, se enfrentan en el verano de 1958 a una presencia que acecha la ciudad y toma la forma de sus peores miedos. Casi tres décadas después, la promesa que se hicieron los obliga a volver.'],
        ['Carrie', null, null, 'Carrie White, una adolescente tímida y marginada, vive bajo el control de una madre fanática religiosa. Cuando descubre que tiene poderes telequinéticos, la crueldad de sus compañeros empieza a tener consecuencias.'],
        ['El misterio de Salem\'s Lot', null, null, 'El escritor Ben Mears vuelve a su pueblo natal de Maine para escribir sobre una vieja casa que lo obsesiona. Poco después de su llegada empiezan a desaparecer vecinos y algo oscuro se instala en la zona.'],
        ['El resplandor', 'El resplandor', 1, 'Jack Torrance acepta ser el cuidador de invierno del aislado Hotel Overlook, en las montañas de Colorado, junto a su esposa y su hijo Danny, un niño con un don especial. El hotel guarda una historia que no quiere quedarse en silencio.'],
        ['Rabia (Richard Bachman)', null, null, 'Charlie Decker, un estudiante de secundaria, toma como rehenes a sus compañeros de aula. La novela, firmada con el seudónimo Richard Bachman, sigue lo que ocurre dentro del salón. King pidió que dejara de reimprimirse.'],
        ['El umbral de la noche', null, null, 'Veinte cuentos de terror y suspenso, entre ellos algunos de los más conocidos del autor, sobre máquinas que cobran vida, chicos en un maizal y criaturas que acechan en el placard.'],
        ['Apocalipsis', null, null, 'Una gripe creada en un laboratorio militar diezma a la humanidad. Los sobrevivientes se reúnen en dos bandos, uno en Nebraska y otro en Las Vegas, para una confrontación entre el bien y el mal.'],
        ['La larga marcha (Richard Bachman)', null, null, 'En una Norteamérica distópica, cien adolescentes participan en una marcha anual sin descanso: quien baja el ritmo recibe advertencias y finalmente es eliminado. Solo uno puede ganar.'],
        ['La zona muerta', null, null, 'Tras años en coma, el maestro Johnny Smith despierta con la capacidad de ver el pasado y el futuro de las personas al tocarlas. Ese don lo enfrentará a un dilema moral cuando descubre a un político peligroso.'],
        ['Ojos de fuego', null, null, 'Charlie McGee, una niña de ocho años, puede provocar incendios con la mente. Ella y su padre huyen de una agencia secreta del gobierno que quiere estudiarla.'],
        ['Carretera maldita (Richard Bachman)', null, null, 'Barton Dawes, empleado de una lavandería industrial, ve cómo la construcción de una autopista amenaza con arrasar su barrio y su vida. Su obsesión por frenarla lo va aislando.'],
        ['Cujo', null, null, 'En un pueblo de Maine, un San Bernardo contrae rabia y se vuelve peligroso. Una madre y su hijo quedan atrapados en un auto averiado bajo el sol, con el animal rondando afuera.'],
        ['El fugitivo (Richard Bachman)', null, null, 'En un futuro cercano, Ben Richards acepta participar en un programa de televisión mortal para pagar la medicina de su hija: debe escapar durante treinta días de cazadores profesionales mientras todo el país lo mira.'],
        ['Las cuatro estaciones', null, null, 'Cuatro novelas cortas, una por estación. Entre ellas, la historia de un preso inocente en la cárcel de Shawshank y la de un chico que descubre el pasado de un criminal nazi que vive en su barrio.'],
        ['El pistolero (La Torre Oscura I)', TO, 1, 'Roland de Gilead, el último pistolero de un mundo que se desmoronó, persigue por el desierto al Hombre de Negro. Es el comienzo de una larga búsqueda hacia una misteriosa Torre Oscura.'],
        ['Christine', null, null, 'Arnie Cunningham, un adolescente retraído, compra un Plymouth Fury 1958 oxidado y se obsesiona con restaurarlo. A medida que el auto recupera su brillo, su carácter cambia y quienes lo rodean se preocupan.'],
        ['Cementerio de animales', null, null, 'La familia Creed se muda a una casa de Maine junto a una ruta muy transitada. Tras una pérdida, el padre descubre un antiguo cementerio con un poder que no debería usarse.'],
        ['El ciclo del hombre lobo', null, null, 'Un pueblo de Maine sufre, mes a mes durante un año, los ataques de una criatura que aparece con la luna llena. Libro ilustrado, con un capítulo por cada mes.'],
        ['El talismán (con Peter Straub)', 'El talismán', 1, 'Jack Sawyer, de doce años, atraviesa Estados Unidos y un mundo paralelo, los Territorios, en busca de un talismán que puede salvar la vida de su madre.'],
        ['Los ojos del dragón', null, null, 'En el reino de Delain, un príncipe es acusado injustamente de un crimen mientras el mago de la corte maniobra en las sombras. Cuento de fantasía que King escribió originalmente para su hija.'],
        ['Maleficio (Richard Bachman)', null, null, 'Billy Halleck, un abogado con sobrepeso, es maldecido por un viejo gitano tras un accidente. Empieza a perder peso sin control y busca desesperadamente cómo detenerlo.'],
        ['La niebla (Skeleton Crew)', null, null, 'Colección de cuentos y novelas cortas de terror, encabezada por «La niebla», sobre un supermercado rodeado por una bruma de la que nadie sabe qué esconde.'],
        ['La llegada de los tres (La Torre Oscura II)', TO, 2, 'Roland despierta en una playa, herido y acechado por criaturas marinas. Tres puertas en la orilla se abren hacia el Nueva York de distintas épocas, donde deberá reclutar a sus compañeros.'],
        ['Misery', null, null, 'El escritor Paul Sheldon sufre un accidente en una ruta nevada y es rescatado por Annie Wilkes, su «lectora número uno». Atrapado en su casa, tendrá que escribir para ella.'],
        ['Los Tommyknockers', null, null, 'En Haven, Maine, una mujer encuentra algo enterrado en el bosque. A medida que lo desentierra, el pueblo entero empieza a cambiar: los vecinos inventan cosas extraordinarias y ya no son los mismos.'],
        ['La mitad oscura', null, null, 'Thad Beaumont escribe novelas violentas con el seudónimo George Stark. Cuando decide «matar» a su alter ego, comienzan a aparecer crímenes que parecen obra de Stark.'],
        ['Las cuatro después de medianoche', null, null, 'Cuatro novelas cortas de terror, entre ellas «Los langoliers», «La ventana secreta, el jardín secreto» y «El policía de la biblioteca».'],
        ['Las tierras baldías (La Torre Oscura III)', TO, 3, 'Roland y su ka-tet siguen hacia la Torre Oscura. En el camino llegan a una ciudad en ruinas, donde los espera un tren con inteligencia propia y un acertijo del que depende su vida.'],
        ['La tienda', null, null, 'En Castle Rock se abre un nuevo negocio que ofrece a cada vecino justo lo que desea. El precio es un pequeño favor, y esos favores irán enfrentando a todo el pueblo.'],
        ['El juego de Gerald', null, null, 'Jessie Burlingame queda atada con esposas a la cama en una cabaña aislada tras un juego de pareja que sale mal. Sola, deberá enfrentar su pasado y su miedo para sobrevivir.'],
        ['Dolores Claiborne', null, null, 'Dolores, empleada doméstica de una isla de Maine, es interrogada por la policía sobre la muerte de su patrona. Su declaración recorre décadas de secretos.'],
        ['Pesadillas y alucinaciones', null, null, 'Veinte cuentos de King de distintas épocas, entre el terror, lo fantástico y lo cotidiano, con comentarios del autor.'],
        ['Insomnio', null, null, 'Ralph Roberts, un viudo anciano de Derry, empieza a dormir cada vez menos. Su insomnio le muestra una realidad oculta de la ciudad que se conecta con el universo de La Torre Oscura.'],
        ['Rose Madder', null, null, 'Rosie Daniels huye de un marido policía violento y empieza una vida nueva en otra ciudad. Un cuadro que compra en una casa de empeño parece esconder algo más que pintura.'],
        ['La milla verde', null, null, 'En el pabellón de la muerte de una cárcel de Louisiana en 1932, un guardia recuerda a un condenado de gran tamaño y carácter dulce cuyo caso cambió su visión de la justicia. Se publicó originalmente por entregas.'],
        ['Desesperación', null, null, 'Un grupo de viajeros es detenido en una ruta de Nevada por un policía y llevado a Desperation, un pueblo minero donde algo antiguo despertó.'],
        ['Los reguladores (Richard Bachman)', null, null, 'Una calle suburbana de Ohio es asediada por una fuerza que toma elementos de series de televisión. Escrita como «reverso» de Desesperación, con personajes que reaparecen.'],
        ['Mago y cristal (La Torre Oscura IV)', TO, 4, 'Roland cuenta a sus compañeros la historia de su juventud, de su primer amor y de los hechos que marcaron a su primer grupo de pistoleros.'],
        ['Un saco de huesos', null, null, 'Cuatro años después de la muerte repentina de su esposa, el novelista Mike Noonan sigue bloqueado y atormentado por pesadillas. Se refugia en su casa de veraneo junto a un lago, donde conoce a una joven viuda y a su hija pequeña.'],
        ['La chica que amaba a Tom Gordon', null, null, 'Trisha McFarland, de nueve años, se aparta del sendero durante una caminata familiar y se pierde en el bosque. Con su radio y la voz de un lanzador de béisbol como compañía, intenta sobrevivir.'],
        ['Corazones en la Atlántida', null, null, 'Cinco historias conectadas entre sí por la generación de los sesenta y la guerra de Vietnam, que siguen a personajes de un mismo barrio a lo largo de las décadas.'],
        ['Cazador de sueños', null, null, 'Cuatro amigos de la infancia se reúnen cada año en una cabaña de Maine. Una tormenta y la aparición de un desconocido desatan una amenaza que los obliga a unirse.'],
        ['Casa negra (con Peter Straub)', 'El talismán', 2, 'Años después de los hechos de El talismán, Jack Sawyer, policía retirado, es arrastrado a investigar una serie de crímenes que lo conectan otra vez con los Territorios.'],
        ['Todo es eventual', null, null, 'Catorce relatos oscuros, entre ellos «1408», sobre una habitación de hotel de la que nadie sale indemne.'],
        ['Buick 8: un coche perverso', null, null, 'En un cuartel de policía de Pennsylvania, un viejo Buick Roadmaster guardado en un galpón no es lo que parece. Los agentes se lo cuentan al hijo de un compañero caído.'],
        ['Lobos del Calla (La Torre Oscura V)', TO, 5, 'Roland y sus compañeros llegan a Calla Bryn Sturgis, un pueblo fronterizo que sufre los ataques periódicos de los Lobos, que se llevan a sus niños. Los habitantes piden ayuda a los pistoleros.'],
        ['Canción de Susannah (La Torre Oscura VI)', TO, 6, 'Mientras Susannah vive una situación extrema, sus compañeros pelean por rescatarla y la historia se acerca al tramo final de la saga.'],
        ['La Torre Oscura (La Torre Oscura VII)', TO, 7, 'Último volumen de la saga: Roland y su ka-tet avanzan hacia la Torre Oscura, el eje de todos los mundos, mientras enfrentan al Rey Carmesí.'],
        ['Colorado Kid', null, null, 'Dos veteranos periodistas de una isla de Maine le cuentan a su joven pasante un caso sin resolver: un cadáver hallado en una playa décadas atrás. Novela policial atípica de la colección Hard Case Crime.'],
        ['Cell', null, null, 'Un pulso emitido por los teléfonos celulares convierte a quienes los usan en seres violentos. Clay Riddell, un ilustrador, intenta llegar hasta su hijo en medio del caos.'],
        ['La historia de Lisey', null, null, 'Dos años después de la muerte de su marido, el famoso escritor Scott Landon, Lisey ordena sus papeles y empieza a recordar secretos de su matrimonio.'],
        ['Blaze (Richard Bachman)', null, null, 'Clayton Blaisdell, «Blaze», es un delincuente corpulento y de pocas luces que prepara un secuestro siguiendo el plan de su socio muerto. Novela de juventud de King, publicada recién en 2007.'],
        ['Duma Key', null, null, 'Edgar Freemantle, empresario que sobrevive a un grave accidente, se muda a una isla de Florida para recuperarse. Allí empieza a pintar con una intensidad que no puede explicar.'],
        ['Después del anochecer', null, null, 'Trece relatos de King sobre el miedo y lo inexplicable.'],
        ['La cúpula', null, null, 'Una cúpula invisible e indestructible cae de pronto sobre Chester\'s Mill, Maine, y aísla al pueblo del mundo. Sus habitantes quedan a merced de la tensión, la escasez y los ambiciosos que quieren aprovechar la situación.'],
        ['Todo oscuro, sin estrellas', null, null, 'Cuatro novelas cortas sobre violencia, venganza y culpa, protagonizadas por gente común que se enfrenta a situaciones extremas.'],
        ['22/11/63', null, null, 'Jake Epping, profesor de inglés, descubre en la trastienda de un restaurante un pasaje que lleva a 1958. Su misión: intentar evitar el asesinato de Kennedy, viviendo años en el pasado.'],
        ['El viento por la cerradura (La Torre Oscura)', TO, 4.5, 'Entre el cuarto y el quinto libro de la saga: mientras una tormenta amenaza, Roland cuenta a sus compañeros una historia de su juventud que contiene, a su vez, un cuento de hadas.'],
        ['Joyland', null, null, 'En el verano de 1973, Devin Jones trabaja en un parque de atracciones de Carolina del Norte. Allí se entera de un viejo crimen sin resolver y de que el parque tiene un fantasma.'],
        ['Doctor Sueño', 'El resplandor', 2, 'Dan Torrance, el niño de El resplandor, es ahora un adulto que lucha contra sus demonios. Ayuda a una niña con un don como el suyo a escapar de un grupo que se alimenta de gente con ese poder.'],
        ['Mr. Mercedes', HODGES, 1, 'Un asesino lanza un Mercedes robado contra una multitud que espera en fila por un empleo. Años después, el detective retirado Bill Hodges recibe una carta burlona del culpable, que nunca fue atrapado.'],
        ['Revival', null, null, 'Jamie Morton conoce de niño al nuevo pastor de su pueblo, Charles Jacobs, obsesionado con la electricidad. Sus caminos se cruzarán varias veces a lo largo de décadas.'],
        ['Quien pierde paga', HODGES, 2, 'Morris Bellamy roba los manuscritos inéditos de su escritor favorito. Décadas después, un chico los encuentra, y Bill Hodges y su equipo deben intervenir antes de que sea tarde.'],
        ['El bazar de los malos sueños', null, null, 'Veinte cuentos y dos poemas, cada uno con una breve nota de King, entre el terror, lo sobrenatural y el realismo.'],
        ['Fin de guardia', HODGES, 3, 'Brady Hartsfield, el asesino de Mr. Mercedes, está en estado vegetativo en un hospital, pero hay indicios de que aún es peligroso. Cierre de la trilogía de Bill Hodges.'],
        ['Bellas durmientes (con Owen King)', null, null, 'Una misteriosa enfermedad deja a las mujeres de todo el mundo envueltas en capullos mientras duermen. En un pueblo de Virginia Occidental, una mujer que no sufre el sueño se vuelve un enigma.'],
        ['La caja de botones de Gwendy (con Richard Chizmar)', 'Gwendy', 1, 'Gwendy Peterson, de doce años, recibe de un desconocido una caja con botones de colores que le dará ciertos poderes y una pesada responsabilidad.'],
        ['El visitante', null, null, 'Un niño aparece asesinado en un pueblo de Oklahoma y todas las pruebas apuntan a un respetado entrenador de béisbol juvenil. Pero hay otro lugar donde él también estaba ese día, y el detective Ralph Anderson debe afrontar lo imposible.'],
        ['Elevación', null, null, 'Scott Carey, de un pueblo de Maine, está perdiendo peso sin que su aspecto cambie. Mientras eso ocurre, busca ayudar a una pareja de vecinas que sufre discriminación.'],
        ['El instituto', null, null, 'Luke Ellis, un genio de doce años, es secuestrado y llevado a un misterioso instituto en un bosque de Maine, donde niños con dones psíquicos son sometidos a experimentos.'],
        ['La sangre manda', null, null, 'Cuatro novelas cortas, entre ellas «El teléfono del señor Harrigan» y la que da título al libro, con la detective Holly Gibney.'],
        ['Después', null, null, 'Jamie Conklin, hijo único de una madre soltera, nació con la capacidad de ver a los muertos recientes. Cuando una investigación policial lo necesite, su secreto lo pondrá en peligro.'],
        ['Billy Summers', null, null, 'Billy Summers es un sicario con códigos propios que acepta un último trabajo bien pagado. Mientras espera el momento, se instala en una ciudad pequeña y empieza a escribir su historia.'],
        ['La última misión de Gwendy (con Richard Chizmar)', 'Gwendy', 3, 'Tercera parte de la historia de Gwendy: ya senadora, debe cargar una última vez con la caja de botones, esta vez en una misión que va más allá de la Tierra.'],
        ['Cuento de hadas', null, null, 'Charlie Reade, de diecisiete años, ayuda a un anciano vecino y a su perro. Esa amistad lo lleva a un mundo oculto detrás de la casa, donde la magia y el peligro se mezclan.'],
        ['Holly', null, null, 'Holly Gibney investiga la desaparición de una joven en una ciudad de Ohio. Detrás de una pareja de profesores universitarios aparentemente inofensivos descubre algo inquietante.'],
        ['Si te gusta la oscuridad', null, null, 'Doce relatos de King, entre el terror, el suspenso y lo inexplicable.'],
        ['Never Flinch', null, null, 'Novela de suspenso publicada en 2025, con Holly Gibney entre sus protagonistas. Todavía no encontramos edición en español.']
    ]);

    // ---------------------------------------------------------------- George R. R. Martin
    const CHF = 'Canción de hielo y fuego';
    const DE = 'Dunk y Egg';
    F('George R. R. Martin', [
        ['Una canción para Lya (A Song for Lya)', null, null, 'Colección de relatos de ciencia ficción de los años setenta, con el cuento que da título al libro (premio Hugo): una pareja de telépatas investiga una extraña religión en un planeta lejano.'],
        ['Muerte de la luz', null, null, 'Dirk t\'Larien viaja a Worlorn, un planeta errante y casi abandonado, tras recibir el llamado de Gwen, su antiguo amor. Novela de ciencia ficción de ambiente romántico y trágico.'],
        ['Nightflyers', null, null, 'Una expedición a bordo de la nave Nightflyer busca una raza alienígena legendaria, pero empiezan a ocurrir hechos inexplicables. Novela corta de terror espacial.'],
        ['Los reyes de la arena (Sandkings)', null, null, 'Relatos de ciencia ficción y terror, encabezados por «Los reyes de la arena», sobre un coleccionista de criaturas exóticas que adquiere una peligrosa colonia de insectos.'],
        ['Windhaven (novela gráfica, con Lisa Tuttle)', null, null, 'Adaptación a novela gráfica de la novela de Martin y Tuttle: en un mundo de islas dispersas, los alados cruzan los mares para llevar mensajes, y una joven sin linaje desafía la tradición para volar.'],
        ['Sueño del Fevre', null, null, 'Siglo XIX, río Misisipi: el capitán Abner Marsh se asocia con un misterioso inversor para construir un vapor, el Sueño del Fevre. Novela de vampiros y aventura fluvial.'],
        ['El rag del Armagedón', null, null, 'Un periodista que fue figura de la prensa underground de los sesenta investiga el asesinato de un empresario del rock y se ve arrastrado hacia una banda mítica de esa época.'],
        ['Retratos de sus hijos', null, null, 'Colección de relatos: un hombre paranoico quiere conocer la verdad detrás de su huida, un escritor dialoga con los retratos de sus personajes, un presidente escucha voces en plena guerra.'],
        ['Los viajes de Tuf', null, null, 'El comerciante Haviland Tuf recorre la galaxia en una antigua nave de guerra cargada de semillas y criaturas modificadas, y ofrece soluciones ecológicas insólitas a problemas de otros planetas.'],
        ['Juego de tronos (Canción de hielo y fuego 1)', CHF, 1, 'En los Siete Reinos de Poniente, la muerte del Mano del Rey lleva a Eddard Stark a la corte de Desembarco del Rey, mientras en el norte despierta una antigua amenaza y en el este una princesa exiliada sueña con volver.'],
        ['Choque de reyes (Canción de hielo y fuego 2)', CHF, 2, 'Con los Siete Reinos en guerra por el Trono de Hierro, varios pretendientes se enfrentan mientras más allá del Muro algo inquietante empieza a avanzar.'],
        ['El caballero errante (Dunk y Egg)', DE, 1, 'Ser Duncan el Alto, un joven caballero sin amo, llega a un torneo acompañado de un niño que se hace llamar Egg. Primera aventura de Dunk y Egg, casi un siglo antes de Juego de tronos.'],
        ['Tormenta de espadas (Canción de hielo y fuego 3)', CHF, 3, 'Los ejércitos se reordenan tras la batalla del Aguasnegras, mientras más allá del Muro y al este surgen nuevos peligros y alianzas. Tercer libro de la saga.'],
        ['Dreamsongs', null, null, 'Antología retrospectiva de Martin: relatos de ciencia ficción, fantasía y terror de distintas épocas, con comentarios del autor sobre su carrera.'],
        ['Festín de cuervos (Canción de hielo y fuego 4)', CHF, 4, 'Tras la guerra, los Siete Reinos quedan exhaustos y los vencedores se disputan el poder. Esta entrega se centra en el sur y las islas.'],
        ['La huida del cazador (con Gardner Dozois y Daniel Abraham)', null, null, 'Ramón Espejo, un hombre violento y autodestructivo que sueña con prosperar, comete un crimen y huye hacia las montañas, donde su camino se cruza con algo que no esperaba. Ciencia ficción escrita a seis manos.'],
        ['Danza de dragones (Canción de hielo y fuego 5)', CHF, 5, 'Los hilos de los libros anteriores se retoman en simultáneo, con Jon Nieve al mando en el Muro, Daenerys en Meereen y Tyrion rumbo al este.'],
        ['El mundo de hielo y fuego', CHF, null, 'Libro ilustrado, escrito junto a Elio García y Linda Antonsson, que recorre la historia de Poniente y del mundo conocido desde la Edad del Amanecer hasta la rebelión de Robert.'],
        ['El caballero de los Siete Reinos (Dunk y Egg)', DE, 2, 'Recopilación de las tres novelas cortas de ser Duncan el Alto y su escudero Egg, con ilustraciones de Gary Gianni.'],
        ['Fuego y Sangre', 'Historia de los Targaryen', 1, 'Historia de la casa Targaryen desde la conquista de Poniente por Aegon I hasta la guerra civil conocida como la Danza de los Dragones, narrada como crónica de un maestre de la Ciudadela.']
    ]);

    // ---------------------------------------------------------------- Florencia Bonelli
    F('Florencia Bonelli', [
        ['Bodas de odio', null, null, 'Buenos Aires, 1847. Fiona Malone sueña con un gran amor, pero su padre concierta su matrimonio con don Juan Cruz de Silva, un hombre atractivo y enigmático. Romance histórico en tiempos de Rosas, con intrigas políticas.'],
        ['Marlene', null, null, 'Buenos Aires, 1914. La soprano Micaela Urtiaga Four regresa de Europa en busca de sosiego y se cruza con Carlo Varzi, un proxeneta del barrio de La Boca. Un amor entre dos mundos opuestos.'],
        ['Indias blancas', 'Indias blancas', 1, '1873. Laura Escalante, joven de la alta sociedad porteña, viaja sola hacia el sur de Córdoba cuando se entera de que su hermano está gravemente enfermo. Ese viaje cambiará su destino en la frontera con los indios ranqueles.'],
        ['Indias blancas II: La vuelta del ranquel', 'Indias blancas', 2, 'Continuación de Indias blancas, ambientada en la frontera con los ranqueles.'],
        ['El cuarto arcano', 'El cuarto arcano', 1, '1806: las colonias españolas inician procesos de independencia y Buenos Aires será de las primeras. Roger Blackraven, un rico y temido empresario británico, y Melody Maguire, una joven criolla de padre irlandés, protagonizan una épica historia de amor.'],
        ['Lo que dicen tus ojos', null, null, 'Córdoba, 1961. Francesca de Gecco tiene una brillante carrera en el periódico de su tío hasta que una desilusión amorosa la empuja a viajar por el mundo. Su recorrido la lleva hasta Arabia Saudita, donde vive una gran pasión.'],
        ['El cuarto arcano II: El puerto de las tormentas', 'El cuarto arcano', 2, 'Río de Janeiro, 1806. Roger Blackraven llega a las costas brasileñas con los primos a los que intenta proteger, mientras Melody se queda sola en Buenos Aires preguntándose si volverá. Inglaterra, además, prepara una expedición al Río de la Plata.'],
        ['Me llaman Artemio Furia', null, null, 'Buenos Aires, 1810. En plena época revolucionaria, Artemio Furia, gaucho de ojos azules y carácter indomable, es uno de los hombres más temidos y respetados de las milicias patriotas.'],
        ['Los enamorados del Nahuel Huapi y otras leyendas de amor', null, null, 'A orillas del lago Nahuel Huapi, Martina escucha los relatos de don Román: leyendas de amor de la Patagonia, entre ellas la de Maitén y Collán. Libro de cuentos ilustrado, para leer en familia.'],
        ['Caballo de fuego: París', 'Caballo de fuego', 1, 'Matilde Martínez, pediatra argentina con el sueño de trabajar en una ONG en África, conoce en París a Eliah Al-Saud, dueño de una empresa de seguridad. Entre ellos nace una intensa atracción, amenazada por secretos y peligros.'],
        ['Caballo de fuego: Congo', 'Caballo de fuego', 2, 'Matilde viaja al Congo para cuidar a niños víctimas de la violencia, y Eliah se dirige allí para quedarse con una mina de coltán, aunque su verdadero objetivo es recuperarla.'],
        ['Caballo de fuego: Gaza', 'Caballo de fuego', 3, 'Último volumen de la trilogía: los caminos de Matilde y Eliah vuelven a separarse. Ella trabaja en un hospital de Gaza; él intenta desterrar su obsesión mientras crece una amenaza nuclear.'],
        ['Nacida bajo el signo del Toro', 'Nacidas', 1, 'Camila Pérez, tímida y amante de los libros, debe mudarse y cambiar de colegio cuando su familia quiebra. Una vecina astróloga y dos compañeros opuestos ponen a prueba su manera de entender el amor. Primer libro de la saga juvenil Nacidas.'],
        ['Cuentos para Felipe', null, null, 'Libro de cuentos para chicos: un duende tímido, un pastorcito valiente, una coatí que aprende a cuidar el ambiente y un pirata legendario al que el amor le cambia la vida.'],
        ['Jasy (Trilogía del perdón 1)', 'Trilogía del perdón', 1, '1736. El padre Ursus, superior de la misión jesuítica de San Ignacio Miní, rescata a una niña europea recién nacida cuya madre muere. Emanuela, a la que llaman Jasy, crece junto a Aitor, un niño guaraní, y entre ambos nace un amor.'],
        ['Almanegra (Trilogía del perdón 2)', 'Trilogía del perdón', 2, 'Emanuela se refugia en Buenos Aires, herida por la traición de su único amor, mientras la Inquisición la acecha por sus dotes de sanadora. Aitor vive solo para pedirle perdón.'],
        ['La tierra sin mal (Trilogía del perdón 3)', 'Trilogía del perdón', 3, 'Emanuela espera su primer hijo mientras Aitor busca una mina para ofrecerle una vida mejor. El Santo Oficio y antiguos enemigos amenazan su felicidad. Cierre de la trilogía.'],
        ['Nacida bajo el sol de Acuario', 'Nacidas', 2, 'Bianca Rocamora, en su último año de colegio, sueña con ser cantante lírica pese a las exigencias de su familia. Una noche se cruza con Sebastián, de quien está enamorada en silencio.'],
        ['Nacida bajo el fuego de Aries', 'Nacidas', 3, 'Bárbara Degèner, de diecisiete años, es luchadora e independiente, pero carga un secreto desde la infancia. La llegada de Sergio a su ciudad le muestra un amor distinto a todo lo que conocía.'],
        ['Aquí hay dragones', 'La Diana', 1, 'Mariyana Huseinovic, soldado de élite conocida como La Diana, esconde un secreto que la vuelve vulnerable. Al estallar la guerra de Bosnia fue víctima de un campo de concentración y ahora decide vengarse.'],
        ['Dime, ¿quién es como Dios?', 'La Diana', 2, 'La Diana encontró el amor, pero un vacío sigue impidiéndole ser feliz: necesita recuperar a la hija que debió dejar atrás tras ser rescatada. Continuación de Aquí hay dragones.'],
        ['La tía Cósima', null, null, 'Cósima es psicóloga especialista en autismo infantil y dirige una fundación donde trabaja con perros especialmente adiestrados. Feliz con su vida, deberá preguntarse si el amor puede regalar una segunda oportunidad.'],
        ['El hechizo del agua', null, null, 'Brenda Gómez parece tenerlo todo, pero no es feliz: guarda un mundo interior lleno de sentimientos que oculta y un amor prohibido por Diego Bertoni, desde que tiene memoria.'],
        ['La Casa Neville: La formidable señorita Manon', 'La Casa Neville', 1, 'Londres, 1833. La Casa Neville es el banco más poderoso del Reino Unido, y quien lo conduce es una joven, Manon Neville. Primer libro de una nueva saga de época.'],
        ['La Casa Neville: No quieras nada vil', 'La Casa Neville', 2, 'Manon Neville consolida su poder mientras sus enemigos conspiran. Junto a su prometido, Alexander Blackraven, emprende un viaje en clíper hacia China.']
    ]);

    // ---------------------------------------------------------------- Rick Riordan
    const PJ = 'Percy Jackson y los dioses del Olimpo';
    const HO = 'Los héroes del Olimpo';
    const KANE = 'Las crónicas de Kane';
    const MC = 'Magnus Chase y los dioses de Asgard';
    const AP = 'Las pruebas de Apolo';
    const NICO = 'Nico di Angelo';
    F('Rick Riordan', [
        ['El ladrón del rayo (Percy Jackson 1)', PJ, 1, 'Percy Jackson descubre que es hijo de un dios griego y lo envían al Campamento Mestizo. Acusado de haber robado el rayo de Zeus, emprende un viaje por Estados Unidos para evitar una guerra entre los dioses.'],
        ['El mar de los monstruos (Percy Jackson 2)', PJ, 2, 'Percy y sus amigos se embarcan hacia el Mar de los Monstruos para salvar el Campamento Mestizo, cuya protección mágica está en peligro, y buscar el Vellocino de Oro.'],
        ['La maldición del Titán (Percy Jackson 3)', PJ, 3, 'Percy, Annabeth y Thalia salen a rescatar a dos semidioses y se cruzan con las Cazadoras de Artemisa, en una misión ligada a una profecía.'],
        ['La batalla del laberinto (Percy Jackson 4)', PJ, 4, 'El ejército de Cronos busca atravesar el Laberinto de Dédalo para atacar el campamento. Percy y sus amigos deben adelantarse a ellos.'],
        ['El último héroe del Olimpo (Percy Jackson 5)', PJ, 5, 'Estalla la guerra final entre los dioses y los titanes, y Nueva York es el campo de batalla. Percy cumple dieciséis años, la edad de la profecía.'],
        ['El héroe perdido (Los héroes del Olimpo 1)', HO, 1, 'Jason despierta sin memoria en un autobús escolar, con una nota que lo llama «semidiós». Junto a Piper y Leo, empieza una nueva saga que mezcla héroes griegos y romanos.'],
        ['El hijo de Neptuno (Los héroes del Olimpo 2)', HO, 2, 'Percy aparece sin memoria en California y es llevado al Campamento Júpiter, una comunidad de semidioses romanos, donde conoce a Hazel y Frank.'],
        ['La marca de Atenea (Los héroes del Olimpo 3)', HO, 3, 'Los campistas griegos y romanos se encuentran y el Argo II parte hacia Roma con una misión: seguir la huella de Atenea.'],
        ['La casa de Hades (Los héroes del Olimpo 4)', HO, 4, 'Los semidioses continúan su viaje hacia el Mundo Subterráneo para cerrar las Puertas de la Muerte, mientras Percy y Annabeth están separados del grupo.'],
        ['La sangre del Olimpo (Los héroes del Olimpo 5)', HO, 5, 'Última batalla de los semidioses contra Gaia: griegos y romanos deben unirse antes de que sea demasiado tarde.'],
        ['La pirámide roja (Las crónicas de Kane 1)', KANE, 1, 'Carter y Sadie Kane, dos hermanos que apenas se conocen, descubren que su padre egiptólogo liberó a dioses egipcios en un museo. Ahora deben enfrentarlos.'],
        ['El trono de fuego (Las crónicas de Kane 2)', KANE, 2, 'Carter y Sadie buscan resucitar al dios Ra para detener a Apofis, el caos. Viajan por Egipto tras los papiros del Libro de Ra.'],
        ['La sombra de la serpiente (Las crónicas de Kane 3)', KANE, 3, 'Apofis amenaza con destruir el mundo en el equinoccio y los Kane deben encontrar la forma de detenerlo.'],
        ['La espada del tiempo (Magnus Chase 1)', MC, 1, 'Magnus, de dieciséis años, vive en la calle en Boston y descubre que es hijo de un dios nórdico. Su destino lo lleva al Valhalla, el salón de los héroes.'],
        ['El martillo de Thor (Magnus Chase 2)', MC, 2, 'Thor perdió su martillo, Mjolnir. Magnus debe recuperarlo antes de que los gigantes ataquen a los dioses.'],
        ['El barco de los muertos (Magnus Chase 3)', MC, 3, 'Loki planea zarpar con el barco Naglfar. Magnus y sus amigos deben interceptarlo antes de que llegue el Ragnarök.'],
        ['El oráculo oculto (Las pruebas de Apolo 1)', AP, 1, 'Apolo es expulsado del Olimpo como castigo y cae a la Tierra convertido en un adolescente mortal. Para volver a ser dios deberá superar una serie de pruebas.'],
        ['La profecía oscura (Las pruebas de Apolo 2)', AP, 2, 'Apolo y sus compañeros viajan a Indianápolis en busca de un oráculo perdido, mientras uno de los emperadores romanos acecha.'],
        ['El laberinto en llamas (Las pruebas de Apolo 3)', AP, 3, 'Apolo y sus aliados buscan a una Sibila escondida en el Laberinto mientras los emperadores controlan los oráculos.'],
        ['La tumba del tirano (Las pruebas de Apolo 4)', AP, 4, 'Apolo y sus amigos vuelven al Campamento Júpiter para enfrentar a uno de los emperadores mientras la guerra se acerca.'],
        ['La torre de Nerón (Las pruebas de Apolo 5)', AP, 5, 'Último libro de la serie: Apolo y Meg se preparan para el combate final contra Nerón y para recuperar el Oráculo de Delfos.'],
        ['Percy Jackson y el cáliz de los dioses (Percy Jackson 6)', PJ, 6, 'En su último año de secundaria, Percy quiere conseguir una carta de recomendación para la universidad y recibe una misión de los dioses: recuperar un cáliz extraviado.'],
        ['Percy Jackson y la diosa de tres cabezas (Percy Jackson 7)', PJ, 7, 'Séptimo libro de Percy Jackson: una nueva aventura de Percy, Annabeth y sus amigos, con la diosa Hécate en el centro del problema.'],
        ['Percy Jackson y la vara de Hermes', PJ, null, 'Relato corto del universo de Percy Jackson, de la serie de Archivos del semidiós.'],
        ['Percy Jackson y los dioses griegos', PJ, null, 'Percy cuenta a su manera, con humor adolescente, los mitos de los dioses griegos.'],
        ['Percy Jackson y los héroes griegos', PJ, null, 'Percy narra los mitos de los héroes griegos, desde Perseo hasta Heracles, con su estilo irónico.'],
        ['Guía clasificada del Campamento Mestizo', PJ, null, 'Guía ilustrada del Campamento Mestizo: cabañas, actividades y reglas, contada con humor por sus residentes.'],
        ['Magos y semidioses', null, null, 'Cruce entre dos de las series de Riordan: Percy Jackson y los hermanos Kane se encuentran en relatos de aventura compartida.'],
        ['Magnus Chase y los nueve mundos', MC, null, 'Relatos breves del universo de Magnus Chase y los dioses de Asgard.'],
        ['Dioses egipcios', KANE, null, 'Libro complementario de Las crónicas de Kane sobre los dioses y la mitología egipcia, narrado desde el universo de la serie.'],
        ['Héroes nórdicos', MC, null, 'Libro de mitología nórdica del universo de Magnus Chase.'],
        ['La maldición del Campamento Júpiter', HO, null, 'Libro complementario de Los héroes del Olimpo, centrado en el Campamento Júpiter, la comunidad de semidioses romanos.'],
        ['Maldiciones y mitos', null, null, 'Antología de relatos cortos con héroes míticos de distintas culturas, presentada por Riordan y con textos de autores de su sello Rick Riordan Presents.'],
        ['La profecía del rayo y las estrellas (Nico di Angelo 1)', NICO, 1, 'Nico di Angelo, hijo de Hades, y su novio Will Solace, hijo de Apolo, emprenden juntos una misión en la que deberán afrontar sus miedos y su pasado.'],
        ['La corte de la muerte (Nico di Angelo 2)', NICO, 2, 'Segunda aventura de Nico di Angelo, hijo de Hades, junto a Will Solace.']
    ]);

    // ---------------------------------------------------------------- J.K. Rowling
    const HP = 'Harry Potter';
    const CS = 'Cormoran Strike';
    const AF = 'Animales fantásticos';
    F('J.K. Rowling', [
        ['Harry Potter y la piedra filosofal', HP, 1, 'Harry Potter, huérfano criado por sus tíos, descubre en su undécimo cumpleaños que es mago y que fue aceptado en el Colegio Hogwarts de Magia y Hechicería. Allí hace sus primeros amigos y descubre el misterio que rodea su pasado.'],
        ['Harry Potter y la cámara secreta', HP, 2, 'En su segundo año en Hogwarts, los rumores sobre una cámara secreta y una serie de ataques misteriosos a estudiantes ponen en peligro a la escuela. Harry y sus amigos investigan.'],
        ['Harry Potter y el prisionero de Azkaban', HP, 3, 'Sirius Black, un peligroso prisionero, escapa de Azkaban y se cree que va tras Harry. Mientras los dementores custodian Hogwarts, Harry descubre más sobre su pasado.'],
        ['Harry Potter y el cáliz de fuego', HP, 4, 'Hogwarts recibe el Torneo de los Tres Magos, pero el cáliz elige a Harry como cuarto campeón. Debe superar tres pruebas peligrosas mientras algo oscuro se prepara.'],
        ['Harry Potter y la Orden del Fénix', HP, 5, 'El Ministerio de Magia niega el regreso de Voldemort y Hogwarts es cada vez más controlado. Se forma la Orden del Fénix y un grupo de alumnos aprende a defenderse por su cuenta.'],
        ['Harry Potter y el misterio del príncipe', HP, 6, 'La guerra mágica se agrava. Dumbledore comparte con Harry recuerdos del pasado de Voldemort, y Harry encuentra un viejo libro de pociones con anotaciones de un misterioso «Príncipe Mestizo».'],
        ['Harry Potter y las Reliquias de la Muerte', HP, 7, 'Harry, Ron y Hermione abandonan Hogwarts para buscar y destruir los objetos que mantienen con vida a Voldemort. Último libro de la serie principal.'],
        ['Harry Potter y el legado maldito', HP, 8, 'Obra de teatro que continúa la historia diecinueve años después: Harry, ya adulto y funcionario del Ministerio, y su hijo Albus, que carga con el peso del apellido. Texto de J.K. Rowling, John Tiffany y Jack Thorne.'],
        ['Animales fantásticos y dónde encontrarlos', AF, null, 'Guía de criaturas mágicas escrita por el magizoólogo Newt Scamander, con anotaciones de Harry, Ron y Hermione. Libro del universo de Harry Potter publicado a beneficio de Comic Relief.'],
        ['Quidditch a través de los tiempos', HP, null, 'Historia y reglas del Quidditch, el deporte mágico, según la biblioteca de Hogwarts. Publicado a beneficio de Comic Relief.'],
        ['Los cuentos de Beedle el Bardo', HP, null, 'Cinco cuentos tradicionales del mundo mágico, traducidos por Hermione Granger y comentados por Albus Dumbledore. Incluye «El cuento de los tres hermanos».'],
        ['Una vacante imprevista', null, null, 'Primera novela de Rowling para adultos: la muerte de un concejal desata un conflicto en el pueblo inglés de Pagford, donde la elección para ocupar su lugar enfrenta a toda la comunidad.'],
        ['Animales fantásticos y dónde encontrarlos: guion original', AF, 1, 'Guion de la primera película: en 1926, Newt Scamander llega a Nueva York con una valija repleta de criaturas mágicas, y algunas escapan.'],
        ['Animales fantásticos: Los crímenes de Grindelwald, guion original', AF, 2, 'Guion de la segunda película: Gellert Grindelwald escapa de su custodia y empieza a reunir seguidores, y Dumbledore pide ayuda a Newt Scamander.'],
        ['Animales fantásticos: Los secretos de Dumbledore, guion original', AF, 3, 'Guion de la tercera película: Dumbledore sabe que Grindelwald planea tomar el control del mundo mágico y reúne a un equipo para detenerlo.'],
        ['El Ickabog', null, null, 'Cuento infantil: en el reino de Cornucopia todos creen en el Ickabog, un monstruo que vive en las Marismas del norte. Se publicó primero por entregas durante la cuarentena de 2020.'],
        ['El cerdito de Navidad', null, null, 'Jack tiene un juguete favorito, un cerdito, que se pierde en Nochebuena. Para recuperarlo viaja a la Tierra de lo Perdido junto a otros juguetes.'],
        ['El canto del cuco (Robert Galbraith)', CS, 1, 'Una modelo famosa cae desde el balcón de su departamento en Londres. La policía dice suicidio, pero su hermano contrata al detective privado Cormoran Strike, veterano de guerra y con problemas de dinero, para investigar.'],
        ['El gusano de seda (Robert Galbraith)', CS, 2, 'La desaparición del escritor Owen Quine lleva a Strike y a su socia Robin Ellacott a investigar su último manuscrito, que ofende a casi todos sus conocidos.'],
        ['El oficio del mal (Robert Galbraith)', CS, 3, 'Robin recibe un paquete macabro. Strike conoce a cuatro hombres de su pasado capaces de algo así, y la investigación se vuelve urgente.'],
        ['Blanco letal (Robert Galbraith)', CS, 4, 'Un joven con problemas visita a Strike y asegura haber presenciado un crimen cuando era niño. El caso se cruza con el mundo político de Londres durante los Juegos Olímpicos de 2012.'],
        ['Sangre turbia (Robert Galbraith)', CS, 5, 'Strike y Robin retoman un caso sin resolver de 1974: la desaparición de la doctora Margot Bamborough. La investigación es difícil y el pasado de ambos pesa.'],
        ['Un corazón tan negro (Robert Galbraith)', CS, 6, 'Strike y Robin investigan una amenaza contra la creadora de un popular dibujo animado en línea. El caso los lleva al mundo de los trolls y el anonimato.'],
        ['La tumba veloz (Robert Galbraith)', CS, 7, 'Strike y Robin investigan una secta religiosa a pedido de una mujer que quiere recuperar a su hijo. Robin se infiltra en el grupo.']
    ]);

    // ---------------------------------------------------------------- Vínculos con películas/series del sitio
    // f = ficha técnica (seccion-ficha-<id>), s = sección/colección (id completo). Se validan contra index.html (tools/validar-libros.js).
    const V = (window.LIBROS_VINCULOS = window.LIBROS_VINCULOS || {});
    function L(autor, titulos, enlaces) {
        const o = (V[autor] = V[autor] || {});
        titulos.forEach(t => { o[t] = (o[t] || []).concat(enlaces); });
    }
    const got = [{ s: 'seccion-game-of-thrones', t: 'Game of Thrones: serie y precuelas' }, { f: 'game-of-thrones-2011-serie', t: 'Game of Thrones (serie, ficha)' }];
    L('George R. R. Martin', ['Juego de tronos (Canción de hielo y fuego 1)', 'Choque de reyes (Canción de hielo y fuego 2)', 'Tormenta de espadas (Canción de hielo y fuego 3)', 'Festín de cuervos (Canción de hielo y fuego 4)', 'Danza de dragones (Canción de hielo y fuego 5)', 'El mundo de hielo y fuego'], got);
    L('George R. R. Martin', ['El caballero errante (Dunk y Egg)', 'El caballero de los Siete Reinos (Dunk y Egg)'], [{ s: 'seccion-game-of-thrones', t: 'Game of Thrones: incluye A Knight of the Seven Kingdoms' }]);
    L('George R. R. Martin', ['Fuego y Sangre'], [{ s: 'seccion-house-of-the-dragon', t: 'House of the Dragon (serie)' }]);

    const hp = [
        ['Harry Potter y la piedra filosofal', ['hp-piedra-filosofal-2001', 'Harry Potter y la piedra filosofal (2001)']],
        ['Harry Potter y la cámara secreta', ['hp-camara-secreta-2002', 'Harry Potter y la cámara secreta (2002)']],
        ['Harry Potter y el prisionero de Azkaban', ['hp-prisionero-azkaban-2004', 'Harry Potter y el prisionero de Azkaban (2004)']],
        ['Harry Potter y el cáliz de fuego', ['hp-caliz-de-fuego-2005', 'Harry Potter y el cáliz de fuego (2005)']],
        ['Harry Potter y la Orden del Fénix', ['hp-orden-del-fenix-2007', 'Harry Potter y la Orden del Fénix (2007)']],
        ['Harry Potter y el misterio del príncipe', ['hp-misterio-del-principe-2009', 'Harry Potter y el misterio del príncipe (2009)']]
    ];
    hp.forEach(([t, [id, tx]]) => L('J.K. Rowling', [t], [{ f: id, t: tx }, { s: 'seccion-harry-potter', t: 'Harry Potter: todas las películas' }]));
    L('J.K. Rowling', ['Harry Potter y las Reliquias de la Muerte'], [
        { f: 'hp-reliquias-parte-1-2010', t: 'Las Reliquias de la Muerte, parte 1 (2010)' },
        { f: 'hp-reliquias-parte-2-2011', t: 'Las Reliquias de la Muerte, parte 2 (2011)' },
        { s: 'seccion-harry-potter', t: 'Harry Potter: todas las películas' }]);
    L('J.K. Rowling', ['Animales fantásticos y dónde encontrarlos'], [{ s: 'seccion-animales-fantasticos', t: 'Animales fantásticos: las películas' }]);
    L('J.K. Rowling', ['Animales fantásticos y dónde encontrarlos: guion original'], [{ f: 'animales-fantasticos-1', t: 'Animales fantásticos y dónde encontrarlos (2016)' }, { s: 'seccion-animales-fantasticos', t: 'Animales fantásticos: las películas' }]);
    L('J.K. Rowling', ['Animales fantásticos: Los crímenes de Grindelwald, guion original'], [{ f: 'animales-fantasticos-2', t: 'Los crímenes de Grindelwald (2018)' }, { s: 'seccion-animales-fantasticos', t: 'Animales fantásticos: las películas' }]);
    L('J.K. Rowling', ['Animales fantásticos: Los secretos de Dumbledore, guion original'], [{ s: 'seccion-animales-fantasticos', t: 'Animales fantásticos: las películas' }]);

    L('Stephen King', ['It'], [{ s: 'seccion-it', t: 'It: películas, serie y miniserie' }, { f: 'it-2017', t: 'It (2017)' }, { f: 'it-chapter-two-2019', t: 'It Parte Dos (2019)' }]);
    L('Stephen King', ['El resplandor'], [{ f: 'el-resplandor', t: 'El resplandor (película)' }]);
    L('Stephen King', ['Doctor Sueño'], [{ f: 'doctor-sleep-2019', t: 'Doctor Sueño (2019)' }]);
    L('Stephen King', ['La milla verde'], [{ f: 'the-green-mile-1999', t: 'La milla verde (1999)' }]);
    L('Stephen King', ['Las cuatro estaciones'], [{ f: 'the-shawshank-redemption-1994', t: 'The Shawshank Redemption (1994), basada en una de las novelas cortas' }]);
    L('Stephen King', ['Las cuatro después de medianoche'], [{ f: 'secret-window-2004', t: 'Secret Window (2004), basada en una de las novelas cortas' }]);
    L('Stephen King', ['Cell'], [{ f: 'cell-2016', t: 'Cell (2016)' }]);
    L('Stephen King', ['Todo es eventual'], [{ f: '1408-2007', t: '1408 (2007), basada en uno de los cuentos' }]);
    L('Stephen King', ['Cazador de sueños'], [{ f: 'dreamcatcher-2003', t: 'Dreamcatcher (2003)' }]);
})();
