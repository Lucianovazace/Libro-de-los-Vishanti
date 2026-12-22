// Libros por autor: la sección Libros muestra primero una grilla de autores;
// al tocar uno se ven sus libros, ordenados por popularidad (cantidad de
// calificaciones en Goodreads, relevadas el 12/12/2026) o por año de lanzamiento.
// Los libros sin dato de popularidad van al final cuando se ordena por popularidad.
(function () {
    'use strict';

    // Clave: título en español tal como figura en el sitio (sin "Autor (año): ").
    const POPULARIDAD_LIBROS = {
        "Stephen King": {
            "Carrie": 912026, "El resplandor": 1796233, "El umbral de la noche": 206080, "Apocalipsis": 872852,
            "La zona muerta": 257362, "Ojos de fuego": 255500, "Cujo": 336020, "Las cuatro estaciones": 227881,
            "El pistolero (La Torre Oscura I)": 688064, "Christine": 272834, "Cementerio de animales": 747898,
            "El ciclo del hombre lobo": 69143, "El talismán (con Peter Straub)": 152227, "Los ojos del dragón": 151350,
            "La niebla (Skeleton Crew)": 142856, "La llegada de los tres (La Torre Oscura II)": 303888, "Misery": 879210,
            "Los Tommyknockers": 170744, "Las cuatro después de medianoche": 117616,
            "Las tierras baldías (La Torre Oscura III)": 258647, "La tienda": 290932, "El juego de Gerald": 185853,
            "Dolores Claiborne": 179133, "Insomnio": 173905, "Rose Madder": 128579, "La milla verde": 384513,
            "Desesperación": 158700, "Mago y cristal (La Torre Oscura IV)": 229879, "Un saco de huesos": 216974,
            "La chica que amaba a Tom Gordon": 186552, "Corazones en la Atlántida": 106078, "Cazador de sueños": 190797,
            "Casa negra (con Peter Straub)": 75463, "Todo es eventual": 112168, "Buick 8: un coche perverso": 77357,
            "Lobos del Calla (La Torre Oscura V)": 210246, "Canción de Susannah (La Torre Oscura VI)": 183362,
            "La Torre Oscura (La Torre Oscura VII)": 197477, "Colorado Kid": 63685, "Cell": 243156,
            "La historia de Lisey": 97768, "Duma Key": 142812, "Después del anochecer": 62531, "La cúpula": 334544,
            "Todo oscuro, sin estrellas": 121328, "El viento por la cerradura (La Torre Oscura)": 98118,
            "Joyland": 190257, "Revival": 147883, "Quien pierde paga": 200603, "El bazar de los malos sueños": 70605,
            "Fin de guardia": 166748, "Bellas durmientes (con Owen King)": 99301,
            "La caja de botones de Gwendy (con Richard Chizmar)": 84070, "El visitante": 407619, "Elevación": 168129,
            "El instituto": 368199, "La sangre manda": 137632, "Después": 159438, "Billy Summers": 205837,
            "La última misión de Gwendy (con Richard Chizmar)": 24136, "Cuento de hadas": 362995, "Holly": 206790,
            "Si te gusta la oscuridad": 99539, "Never Flinch": 85535, "El misterio de Salem's Lot": 698531,
            "La mitad oscura": 157105, "22/11/63": 726662, "Doctor Sueño": 312935, "Mr. Mercedes": 397210,
            "It": 1340402, "Pesadillas y alucinaciones": 90014, "Rabia (Richard Bachman)": 61878,
            "Carretera maldita (Richard Bachman)": 48093, "El fugitivo (Richard Bachman)": 76469,
            "Maleficio (Richard Bachman)": 234634, "Los reguladores (Richard Bachman)": 9067,
            "Blaze (Richard Bachman)": 58045, "La larga marcha (Richard Bachman)": 321212
        },
        "George R. R. Martin": {
            "Una canción para Lya (A Song for Lya)": 2449, "Muerte de la luz": 8207, "Nightflyers": 11055,
            "Los reyes de la arena (Sandkings)": 6636, "Windhaven (novela gráfica, con Lisa Tuttle)": 8001,
            "Sueño del Fevre": 34470, "El rag del Armagedón": 4773, "Retratos de sus hijos": 804,
            "Los viajes de Tuf": 13992, "Juego de tronos (Canción de hielo y fuego 1)": 2843093,
            "Choque de reyes (Canción de hielo y fuego 2)": 1062097, "El caballero errante (Dunk y Egg)": 34444,
            "Tormenta de espadas (Canción de hielo y fuego 3)": 878622, "Dreamsongs": 5302,
            "Festín de cuervos (Canción de hielo y fuego 4)": 819908,
            "La huida del cazador (con Gardner Dozois y Daniel Abraham)": 3903,
            "Danza de dragones (Canción de hielo y fuego 5)": 761802,
            "El caballero de los Siete Reinos (Dunk y Egg)": 158741, "Fuego y Sangre": 161929,
            "El mundo de hielo y fuego": 43981
        },
        "Florencia Bonelli": {
            "Bodas de odio": 2381, "Indias blancas II: La vuelta del ranquel": 2878, "Marlene": 2016, "Indias blancas": 3771, "El cuarto arcano": 55,
            "Lo que dicen tus ojos": 5243, "El cuarto arcano II: El puerto de las tormentas": 1775,
            "Me llaman Artemio Furia": 1509, "Los enamorados del Nahuel Huapi y otras leyendas de amor": 45,
            "Caballo de fuego: París": 6312, "Caballo de fuego: Congo": 5155, "Caballo de fuego: Gaza": 4936,
            "Nacida bajo el signo del Toro": 2441, "Cuentos para Felipe": 20,
            "Jasy (Trilogía del perdón 1)": 1146, "Almanegra (Trilogía del perdón 2)": 855,
            "La tierra sin mal (Trilogía del perdón 3)": 792, "Nacida bajo el sol de Acuario": 1294,
            "Nacida bajo el fuego de Aries": 883, "Aquí hay dragones": 1464, "Dime, ¿quién es como Dios?": 1199,
            "La tía Cósima": 1386, "El hechizo del agua": 1235,
            "La Casa Neville: La formidable señorita Manon": 748, "La Casa Neville: No quieras nada vil": 537
        },
        "Rick Riordan": {
            "El ladrón del rayo (Percy Jackson 1)": 3601294,
            "El mar de los monstruos (Percy Jackson 2)": 1443414,
            "La maldición del Titán (Percy Jackson 3)": 1284172,
            "La batalla del laberinto (Percy Jackson 4)": 1274868,
            "El último héroe del Olimpo (Percy Jackson 5)": 1206179,
            "El héroe perdido (Los héroes del Olimpo 1)": 976491,
            "El hijo de Neptuno (Los héroes del Olimpo 2)": 695976,
            "La marca de Atenea (Los héroes del Olimpo 3)": 700705,
            "La casa de Hades (Los héroes del Olimpo 4)": 507966,
            "La sangre del Olimpo (Los héroes del Olimpo 5)": 413429,
            "La pirámide roja (Las crónicas de Kane 1)": 436461,
            "El trono de fuego (Las crónicas de Kane 2)": 235135,
            "La sombra de la serpiente (Las crónicas de Kane 3)": 187280,
            "La espada del tiempo (Magnus Chase 1)": 249485,
            "El martillo de Thor (Magnus Chase 2)": 136002,
            "El barco de los muertos (Magnus Chase 3)": 112015,
            "El oráculo oculto (Las pruebas de Apolo 1)": 244547,
            "La profecía oscura (Las pruebas de Apolo 2)": 149815,
            "El laberinto en llamas (Las pruebas de Apolo 3)": 123150,
            "La tumba del tirano (Las pruebas de Apolo 4)": 102350,
            "La torre de Nerón (Las pruebas de Apolo 5)": 94213,
            "Percy Jackson y el cáliz de los dioses (Percy Jackson 6)": 203029,
            "Percy Jackson y la diosa de tres cabezas (Percy Jackson 7)": 68079,
            "Percy Jackson y la vara de Hermes": 71163,
            "Percy Jackson y los dioses griegos": 102347,
            "Percy Jackson y los héroes griegos": 56906,
            "Guía clasificada del Campamento Mestizo": 24412,
            "Magos y semidioses": 22837,
            "Magnus Chase y los nueve mundos": 17135,
            "Dioses egipcios": 5529,
            "Héroes nórdicos": 12955,
            "La maldición del Campamento Júpiter": 9171,
            "La corte de la muerte (Nico di Angelo 2)": 13798,
            "Maldiciones y mitos": 2104,
            "La profecía del rayo y las estrellas (Nico di Angelo 1)": 73470
        },
        "J.K. Rowling": {
            "Harry Potter y la piedra filosofal": 11952202,
            "Harry Potter y la cámara secreta": 4729889,
            "Harry Potter y el prisionero de Azkaban": 5114262,
            "Harry Potter y el cáliz de fuego": 4408227,
            "Harry Potter y la Orden del Fénix": 3977758,
            "Harry Potter y el misterio del príncipe": 3823720,
            "Harry Potter y las Reliquias de la Muerte": 4280422,
            "Harry Potter y el legado maldito": 1181179,
            "Quidditch a través de los tiempos": 192194,
            "Animales fantásticos y dónde encontrarlos": 423722,
            "Los cuentos de Beedle el Bardo": 520052,
            "Una vacante imprevista": 340203,
            "Animales fantásticos y dónde encontrarlos: guion original": 170453,
            "Animales fantásticos: Los crímenes de Grindelwald, guion original": 53222,
            "Animales fantásticos: Los secretos de Dumbledore, guion original": 8047,
            "El Ickabog": 66750,
            "El cerdito de Navidad": 44072,
            "El canto del cuco (Robert Galbraith)": 645810,
            "El gusano de seda (Robert Galbraith)": 304425,
            "Sangre turbia (Robert Galbraith)": 155738,
            "Un corazón tan negro (Robert Galbraith)": 124342,
            "La tumba veloz (Robert Galbraith)": 120916,
            "El oficio del mal (Robert Galbraith)": 237862,
            "Blanco letal (Robert Galbraith)": 194810
        },
        "J.R.R. Tolkien": {
            "El Hobbit": 4692827,
            "La comunidad del anillo": 3266829,
            "Las dos torres": 1201158,
            "El retorno del rey": 1107346,
            "El Silmarillion": 354988,
            "Cuentos inconclusos": 46392,
            "Los hijos de Húrin": 97965,
            "Beren y Lúthien": 27307,
            "La caída de Gondolin": 20003,
            "La caída de Arturo": 7639,
            "Cuentos desde el Reino Peligroso": 12606,
            "Árbol y hoja": 3477,
            "Cartas de Papá Noel": 31226,
            "Roverandom": 17044,
            "La leyenda de Sigurd y Gudrún": 8053,
            "La caída de Númenor": 8685,
            "Cartas de J.R.R. Tolkien": 7502,
            "La historia de Kullervo": 4646,
            "Los monstruos y los críticos": 4095,
            "Beowulf": 12123,
            "La naturaleza de la Tierra Media": 1562
        },
        "Brandon Sanderson": {
            "Elantris": 381150,
            "El imperio final (Nacidos de la bruma 1)": 1116858,
            "El pozo de la ascensión (Nacidos de la bruma 2)": 750407,
            "El héroe de las eras (Nacidos de la bruma 3)": 676745,
            "El aliento de los dioses": 313299,
            "El camino de los reyes (El Archivo de las Tormentas 1)": 744945,
            "Aleación de ley (Wax & Wayne 1)": 321933,
            "Palabras radiantes (El Archivo de las Tormentas 2)": 546683,
            "Sombras de identidad (Wax & Wayne 2)": 234462,
            "Brazales de duelo (Wax & Wayne 3)": 214529,
            "Juramentada (El Archivo de las Tormentas 3)": 405066,
            "El ritmo de la guerra (El Archivo de las Tormentas 4)": 277098,
            "El metal perdido (Wax & Wayne 4)": 142811,
            "Viento y verdad (El Archivo de las Tormentas 5)": 172013,
            "El alma del emperador": 145980,
            "Trenza del mar Esmeralda": 346866,
            "Yumi y el pintor de pesadillas": 141476,
            "El Rithmatista": 77422,
            "Steelheart (Trilogía de los Reckoners 1)": 201782,
            "Firefight (Trilogía de los Reckoners 2)": 116677,
            "Calamity (Trilogía de los Reckoners 3)": 95139,
            "Escuadrón (Escuadrón 1)": 176639,
            "Estelar (Escuadrón 2)": 115252,
            "Citónica (Escuadrón 3)": 72286,
            "Danzante del filo": 191233,
            "Esquirla del Amanecer": 155902,
            "El hombre iluminado": 98757,
            "Arcanum ilimitado": 72822,
            "Legión: Las múltiples vidas de Stephen Leeds": 17473,
            "Alcatraz contra los bibliotecarios malvados": 37838
        },
        "Andrzej Sapkowski": {
            "El último deseo": 444041,
            "La espada del destino": 238629,
            "La sangre de los elfos": 263787,
            "Tiempo de odio": 186027,
            "Bautismo de fuego": 156232,
            "La torre de la golondrina": 132428,
            "La dama del lago": 108059,
            "Estación de tormentas": 78657,
            "Narrenturm": 14752,
            "Lux perpetua": 7220
        },
        "Neil Gaiman": {
            "Coraline": 816860,
            "Stardust (El misterio de la estrella)": 491649,
            "Buenos presagios (con Terry Pratchett)": 853693,
            "Neverwhere": 571436,
            "American Gods": 1010881,
            "El libro del cementerio": 574289,
            "Humo y espejos": 74030,
            "Objetos frágiles": 72411,
            "Mitos nórdicos": 350875,
            "Los hijos de Anansi": 231878,
            "El océano al final del camino": 670101
        },
        "Terry Pratchett": {
            "El color de la magia (Mundodisco 1)": 437432,
            "La luz fantástica (Mundodisco 2)": 175904,
            "Ritos iguales (Mundodisco 3)": 208419,
            "Mort (Mundodisco 4)": 284007,
            "Brujerías (Mundodisco 6)": 138248,
            "Pirómides (Mundodisco 7)": 98334,
            "¡Guardias! ¡Guardias! (Mundodisco 8)": 249022,
            "Eric (Mundodisco 9)": 85098,
            "Dioses menores (Mundodisco 13)": 139173,
            "Hombres de armas (Mundodisco 15)": 118191,
            "Mascarada (Mundodisco 18)": 71645,
            "Pies de barro (Mundodisco 19)": 97239,
            "Papá Puerco (Mundodisco 20)": 108668,
            "Carpe Jugulum (Mundodisco 23)": 70206,
            "La verdad (Mundodisco 25)": 26536,
            "Ladrón del tiempo (Mundodisco 26)": 80150,
            "Dinero a mansalva (Mundodisco 36)": 80602,
            "Snuff (Mundodisco 39)": 65622
        }
    };

    window.POPULARIDAD_LIBROS = POPULARIDAD_LIBROS;

    // Devuelve { autor, anio, titulo, orden } para el título de una tarjeta de Libros.
    function analizarTitulo(texto) {
        let m = texto.match(/^(.+?) \((\d{4})\): (.+)$/);
        if (m) return { autor: m[1], anio: +m[2], titulo: m[3], orden: 0 };
        if (/^It \(Libro\)$/.test(texto)) return { autor: 'Stephen King', anio: 1986, titulo: 'It', orden: 0 };
        m = texto.match(/^Minibooks Julio Verne #(\d+)/);
        if (m) return { autor: 'Julio Verne', anio: null, titulo: texto, orden: +m[1] };
        m = texto.match(/^Jane Austen La Nación #(\d+)/);
        if (m) return { autor: 'Jane Austen', anio: null, titulo: texto, orden: +m[1] };
        m = texto.match(/^(Novelas Inolvidables Disney) #(\d+)/);
        if (m) return { autor: 'Novelas Inolvidables Disney (Salvat)', anio: null, titulo: texto, orden: +m[2] };
        m = texto.match(/^(Novelas Inolvidables en Miniatura) #(\d+)/);
        if (m) return { autor: 'Novelas Inolvidables en Miniatura (Salvat)', anio: null, titulo: texto, orden: +m[2] };
        return { autor: 'Otros', anio: null, titulo: texto, orden: 0 };
    }

    // Lo usa script.js para agrupar por autor la lista de "Lo tengo" de libros.
    window.libroAutorDeTitulo = function (t) { return analizarTitulo(t).autor; };


    // ---------------- Ficha de cada libro (sinopsis, Goodreads, saga, películas/series del sitio)
    const EDITORIALES = {
        'plaza-janes': 'Plaza & Janés', 'salamandra': 'Salamandra', 'montena': 'Montena', 'planeta': 'Planeta',
        'la-nacion': 'La Nación', 'salvat': 'Salvat', 'minotauro': 'Minotauro', 'nova': 'Nova', 'ediciones-b': 'Ediciones B',
        'alamut': 'Alamut', 'debolsillo': 'Debolsillo', 'plaza-janes-ar': 'Plaza & Janés', 'booket': 'Booket', 'alfaguara': 'Alfaguara',
        'sudamericana': 'Sudamericana', 'penguin': 'Penguin', 'molino': 'Molino', 'edhasa': 'Edhasa', 'timun-mas': 'Timun Mas', 'destino': 'Destino', 'nova-ar': 'Nova', 'roca': 'Roca', 'artifex': 'Artifex', 'bibliopolis': 'Bibliópolis', 'b-de-bolsillo': 'B de Bolsillo', 'b-de-blok': 'B de Blok'
    };
    function fmtNum(n) { return Number(n).toLocaleString('es-AR'); }
    function datosFicha(info) {
        const f = (window.LIBROS_FICHAS && window.LIBROS_FICHAS[info.autor] && window.LIBROS_FICHAS[info.autor][info.titulo]) || null;
        const v = (window.LIBROS_VINCULOS && window.LIBROS_VINCULOS[info.autor] && window.LIBROS_VINCULOS[info.autor][info.titulo]) || [];
        return { f: f, v: v, pop: info.pop };
    }
    function abrirFichaLibro(tarjeta) {
        const sec = document.getElementById('seccion-ficha-libro');
        if (!sec) return;
        const info = tarjeta._libro;
        const d = datosFicha(info);
        const h3 = tarjeta.querySelector('h3');
        const tituloCompleto = h3 ? h3.textContent.trim() : info.titulo;
        const img = tarjeta.querySelector('img');
        const ed = EDITORIALES[tarjeta.dataset.editorial] || '';
        const q = id => sec.querySelector(id);
        q('#ficha-libro-portada').src = img ? img.getAttribute('src') : '';
        q('#ficha-libro-portada').alt = info.titulo;
        q('#ficha-libro-titulo').textContent = info.titulo;
        q('#ficha-libro-meta').textContent = [info.autor, info.anio ? 'Publicado en ' + info.anio + ' (edición original)' : '', ed ? 'Editorial ' + ed : ''].filter(Boolean).join(' · ');
        q('#ficha-libro-sinopsis').textContent = (d.f && d.f.s) || 'Todavía no tiene sinopsis.';
        const bloqueGr = q('#ficha-libro-goodreads');
        if (d.pop != null) { bloqueGr.style.display = ''; q('#ficha-libro-goodreads-valor').textContent = fmtNum(d.pop); }
        else bloqueGr.style.display = 'none';
        const bloqueSaga = q('#ficha-libro-saga');
        if (d.f && d.f.saga) {
            bloqueSaga.style.display = '';
            const hermanos = Object.keys(window.LIBROS_FICHAS[info.autor]).filter(k => window.LIBROS_FICHAS[info.autor][k].saga === d.f.saga && window.LIBROS_FICHAS[info.autor][k].n != null).length;
            let txt = d.f.saga;
            if (d.f.n != null) txt += ' · ' + (Number.isInteger(d.f.n) ? 'libro ' + d.f.n : 'entre los libros 4 y 5') + (hermanos > 1 && Number.isInteger(d.f.n) ? ' de ' + hermanos : '');
            else txt += ' · complemento';
            q('#ficha-libro-saga-texto').textContent = txt;
        } else bloqueSaga.style.display = 'none';
        const bloqueV = q('#ficha-libro-vinculos');
        const lista = q('#ficha-libro-vinculos-lista');
        lista.innerHTML = '';
        if (d.v.length) {
            bloqueV.style.display = '';
            d.v.forEach(l => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'btn-abrir-coleccion';
                b.textContent = l.t + ' ➜';
                b.addEventListener('click', () => {
                    const dest = document.getElementById(l.f ? 'seccion-ficha-' + l.f : l.s);
                    if (!dest) return;
                    if (l.f) dest.dataset.origen = 'seccion-ficha-libro';
                    cambiarSeccion(dest);
                });
                lista.appendChild(b);
            });
        } else bloqueV.style.display = 'none';
        // Lo tengo
        const bt = q('#ficha-libro-tengo');
        bt.dataset.tituloTengo = tituloCompleto;
        const tiene = typeof titulosTengoGuardados !== 'undefined' && titulosTengoGuardados.has(tituloCompleto);
        bt.classList.toggle('activo', tiene);
        bt.textContent = tiene ? '📗 Lo tengo' : '📘 No lo tengo';
        cambiarSeccion(sec);
    }
    function conectarFichaLibro() {
        const sec = document.getElementById('seccion-ficha-libro');
        if (!sec) return;
        const volver = document.getElementById('btn-volver-ficha-libro');
        if (volver) volver.addEventListener('click', () => cambiarSeccion(document.getElementById('seccion-libros')));
        const bt = document.getElementById('ficha-libro-tengo');
        if (bt) bt.addEventListener('click', e => {
            e.stopPropagation();
            if (typeof alternarTengo !== 'function') return;
            // alternarTengo actualiza las tarjetas (.btn-tengo); acá se refleja el estado en el botón de la ficha.
            alternarTengo({ dataset: { tituloTengo: bt.dataset.tituloTengo } });
            const tiene = titulosTengoGuardados.has(bt.dataset.tituloTengo);
            bt.classList.toggle('activo', tiene);
            bt.textContent = tiene ? '📗 Lo tengo' : '📘 No lo tengo';
        });
    }

    function iniciar() {
        const seccion = document.getElementById('seccion-libros');
        const grilla = document.getElementById('grilla-libros');
        if (!seccion || !grilla) return;
        const tarjetas = Array.from(grilla.querySelectorAll('.tarjeta-media'));
        if (tarjetas.length === 0) return;

        // Agrupar tarjetas por autor
        const autores = new Map();
        tarjetas.forEach((t, i) => {
            const h3 = t.querySelector('h3');
            const info = analizarTitulo(h3 ? h3.textContent.trim() : '');
            const tabla = POPULARIDAD_LIBROS[info.autor] || {};
            info.pop = tabla[info.titulo] != null ? tabla[info.titulo] : null;
            info.idx = i;
            t._libro = info;
            const hayFicha = (window.LIBROS_FICHAS && window.LIBROS_FICHAS[info.autor] && window.LIBROS_FICHAS[info.autor][info.titulo]);
            if (hayFicha) {
                const bf = document.createElement('button');
                bf.type = 'button';
                bf.className = 'btn-abrir-coleccion btn-ficha-tecnica-item';
                bf.textContent = 'Ficha 📖';
                bf.addEventListener('click', e => { e.stopPropagation(); abrirFichaLibro(t); });
                const ant = t.querySelector('.btn-tengo');
                if (ant) t.insertBefore(bf, ant); else t.appendChild(bf);
            }
            if (!autores.has(info.autor)) autores.set(info.autor, []);
            autores.get(info.autor).push(t);
        });

        // Orden de los autores: los que tienen más libros primero, "Otros" al final
        const listaAutores = Array.from(autores.entries()).sort((a, b) => {
            if (a[0] === 'Otros') return 1;
            if (b[0] === 'Otros') return -1;
            return b[1].length - a[1].length || a[0].localeCompare(b[0], 'es');
        });

        // Barra de herramientas del autor abierto
        const barra = document.createElement('div');
        barra.className = 'filtros-seccion';
        barra.id = 'libros-barra-autor';
        barra.style.display = 'none';
        barra.innerHTML =
            '<button class="btn-filtro-libros" id="libros-btn-autores">← Todos los autores</button>' +
            '<button class="btn-filtro-libros activo" data-orden="popularidad">Popularidad</button>' +
            '<button class="btn-filtro-libros" data-orden="anio">Año de lanzamiento</button>' +
            '<button class="btn-filtro-libros activo" data-tengo-filtro="todos">Todos</button>' +
            '<button class="btn-filtro-libros" data-tengo-filtro="tengo">📗 Lo tengo</button>' +
            '<button class="btn-filtro-libros" data-tengo-filtro="no-tengo">📘 No lo tengo</button>';

        const titulo = document.createElement('h3');
        titulo.id = 'libros-titulo-autor';
        titulo.style.display = 'none';
        titulo.style.margin = '0 0 12px';

        // Grilla de autores
        const grillaAutores = document.createElement('div');
        grillaAutores.className = 'grilla-biblioteca';
        grillaAutores.id = 'grilla-libros-autores';

        listaAutores.forEach(([nombre, lista]) => {
            const conPop = lista.filter(t => t._libro.pop != null).sort((a, b) => b._libro.pop - a._libro.pop);
            const base = conPop.length ? conPop : lista;
            const conTapa = base.find(t => { const im = t.querySelector('img'); return im && !/^data:image\/svg/.test(im.getAttribute('src') || ''); }) || base[0];
            const src = conTapa.querySelector('img').getAttribute('src');
            const tile = document.createElement('div');
            tile.className = 'tarjeta-media';
            tile.style.cursor = 'pointer';
            tile.innerHTML = '<img loading="lazy" alt=""><h3></h3><p></p>';
            tile.querySelector('img').src = src;
            tile.querySelector('img').alt = nombre;
            tile.querySelector('h3').textContent = nombre;
            tile.querySelector('p').textContent = lista.length + (lista.length === 1 ? ' libro' : ' libros');
            tile.addEventListener('click', () => abrirAutor(nombre));
            grillaAutores.appendChild(tile);
        });

        const h2 = seccion.querySelector('h2');
        grilla.parentNode.insertBefore(grillaAutores, grilla);
        grilla.parentNode.insertBefore(titulo, grilla);
        grilla.parentNode.insertBefore(barra, grilla);

        let autorActual = null;
        let ordenActual = 'popularidad';

        function aplicarOrden() {
            const lista = autores.get(autorActual) || [];
            const hayPop = lista.some(t => t._libro.pop != null);
            const porPop = (a, b) => (b._libro.pop ?? -1) - (a._libro.pop ?? -1) || a._libro.idx - b._libro.idx;
            const porAnio = (a, b) => ((a._libro.anio ?? 9999) - (b._libro.anio ?? 9999)) || (a._libro.orden - b._libro.orden) || (a._libro.idx - b._libro.idx);
            const usar = (ordenActual === 'popularidad' && hayPop) ? porPop : porAnio;
            lista.slice().sort(usar).forEach(t => grilla.appendChild(t));
            barra.querySelectorAll('[data-orden]').forEach(b => {
                b.classList.toggle('activo', b.dataset.orden === ordenActual);
            });
            // Si el autor no tiene datos de popularidad, el botón queda deshabilitado
            const btnPop = barra.querySelector('[data-orden="popularidad"]');
            btnPop.style.display = hayPop ? '' : 'none';
            if (!hayPop) barra.querySelector('[data-orden="anio"]').classList.add('activo');
        }

        function abrirAutor(nombre) {
            autorActual = nombre;
            ordenActual = 'popularidad';
            tarjetas.forEach(t => { t.style.display = (t._libro.autor === nombre) ? '' : 'none'; });
            grillaAutores.style.display = 'none';
            grilla.style.display = '';
            barra.style.display = '';
            titulo.textContent = nombre;
            titulo.style.display = '';
            aplicarOrden();
            window.scrollTo({ top: 0 });
        }

        function verAutores() {
            autorActual = null;
            barra.querySelectorAll('[data-tengo-filtro]').forEach(x => x.classList.toggle('activo', x.dataset.tengoFiltro === 'todos'));
            if (typeof aplicarFiltroTengo === 'function') aplicarFiltroTengo(['grilla-libros'], 'todos');
            grilla.style.display = 'none';
            barra.style.display = 'none';
            titulo.style.display = 'none';
            grillaAutores.style.display = '';
        }

        barra.querySelectorAll('[data-tengo-filtro]').forEach(b => b.addEventListener('click', () => {
            barra.querySelectorAll('[data-tengo-filtro]').forEach(x => x.classList.toggle('activo', x === b));
            if (typeof aplicarFiltroTengo === 'function') aplicarFiltroTengo(['grilla-libros'], b.dataset.tengoFiltro);
        }));
        barra.querySelector('#libros-btn-autores').addEventListener('click', verAutores);
        barra.querySelectorAll('[data-orden]').forEach(b => b.addEventListener('click', () => {
            ordenActual = b.dataset.orden;
            aplicarOrden();
        }));

        conectarFichaLibro();
        verAutores();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(iniciar, 0));
    } else {
        setTimeout(iniciar, 0);
    }
})();
