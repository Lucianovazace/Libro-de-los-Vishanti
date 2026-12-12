// Libros por autor: la sección Libros muestra primero una grilla de autores;
// al tocar uno se ven sus libros, ordenados por popularidad (cantidad de
// calificaciones en Goodreads, relevadas el 12/12/2026) o por año de lanzamiento.
// Los libros sin dato de popularidad van al final cuando se ordena por popularidad.
(function () {
    'use strict';

    // Clave: título en español tal como figura en el sitio (sin "Autor (año): ").
    const POPULARIDAD_LIBROS = {
        "Stephen King": {
            "Carrie": 912026, "El resplandor": 1796233, "Ronda nocturna": 206080, "Apocalipsis": 872852,
            "La zona muerta": 257362, "Ojos de fuego": 255500, "Cujo": 336020, "Las cuatro estaciones": 227881,
            "El pistolero (La Torre Oscura I)": 688064, "Christine": 272834, "Cementerio de animales": 747898,
            "El ciclo del hombre lobo": 69143, "El talismán (con Peter Straub)": 152227, "Los ojos del dragón": 151350,
            "La niebla (Skeleton Crew)": 142856, "La llegada de los tres (La Torre Oscura II)": 303888, "Misery": 879210,
            "Los Tommyknockers": 170744, "Las cuatro después de medianoche": 117616,
            "Las tierras baldías (La Torre Oscura III)": 258647, "La tienda": 290932, "El juego de Gerald": 185853,
            "Dolores Claiborne": 179133, "Insomnio": 173905, "Rose Madder": 128579, "La milla verde": 384513,
            "Desesperación": 158700, "Mago y cristal (La Torre Oscura IV)": 229879, "Bag of Bones": 216974,
            "La chica que amaba a Tom Gordon": 186552, "Corazones en la Atlántida": 106078, "Cazador de sueños": 190797,
            "Casa negra (con Peter Straub)": 75463, "Todo es eventual": 112168, "Buick 8: un coche perverso": 77357,
            "Lobos del Calla (La Torre Oscura V)": 210246, "Canción de Susannah (La Torre Oscura VI)": 183362,
            "La Torre Oscura (La Torre Oscura VII)": 197477, "Colorado Kid": 63685, "Cell": 243156,
            "La historia de Lisey": 97768, "Duma Key": 142812, "Después del anochecer": 62531, "La cúpula": 334544,
            "Todo oscuro, sin estrellas": 121328, "El viento por la cerradura (La Torre Oscura)": 98118,
            "Joyland": 190257, "Revival": 147883, "Quien pierde paga": 200603, "El bazar de los malos sueños": 70605,
            "Fin de guardia": 166748, "Bellas durmientes (con Owen King)": 99301,
            "La caja de botones de Gwendy (con Richard Chizmar)": 84070, "El visitante": 407619, "Elevación": 168129,
            "El instituto": 368199, "La sangre manda": 137632, "Más tarde": 159438, "Billy Summers": 205837,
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
            "Los reyes de la arena (Sandkings)": 6636, "Windhaven (con Lisa Tuttle)": 8001,
            "Sueño del Fevre": 34470, "El rag del Armagedón": 4773, "Portraits of His Children": 804,
            "Los viajes de Tuf": 13992, "Juego de tronos (Canción de hielo y fuego 1)": 2843093,
            "Choque de reyes (Canción de hielo y fuego 2)": 1062097, "El caballero errante (Dunk y Egg)": 34444,
            "Tormenta de espadas (Canción de hielo y fuego 3)": 878622, "Dreamsongs": 5302,
            "Festín de cuervos (Canción de hielo y fuego 4)": 819908,
            "Hunter's Run (con Gardner Dozois y Daniel Abraham)": 3903,
            "Danza de dragones (Canción de hielo y fuego 5)": 761802,
            "El caballero de los Siete Reinos (Dunk y Egg)": 158741, "Fuego y Sangre": 161929,
            "El mundo de hielo y fuego": 43981
        },
        "Florencia Bonelli": {
            "Bodas de odio": 2381, "Marlene": 2016, "Indias blancas": 3771, "El cuarto arcano": 55,
            "Lo que dicen tus ojos": 5243, "El cuarto arcano II: El puerto de las tormentas": 1775,
            "Me llaman Artemio Furia": 1509, "Los enamorados del Nahuel Huapi y otras leyendas de amor": 45,
            "Caballo de fuego: París": 6312, "Caballo de fuego: Congo": 5155, "Caballo de fuego: Gaza": 4936,
            "Nacida bajo el signo del Toro": 2441, "Cuentos para Felipe": 20,
            "Jasy (Trilogía del perdón 1)": 1146, "Almanegra (Trilogía del perdón 2)": 855,
            "La tierra sin mal (Trilogía del perdón 3)": 792, "Nacida bajo el sol de Acuario": 1294,
            "Nacida bajo el fuego de Aries": 883, "Aquí hay dragones": 1464, "Dime, ¿quién es como Dios?": 1199,
            "La tía Cósima": 1386, "El hechizo del agua": 1235,
            "La Casa Neville: La formidable señorita Manon": 748, "La Casa Neville: No quieras nada vil": 537
        }
    };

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
            '<button class="btn-filtro-libros" data-orden="anio">Año de lanzamiento</button>';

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
            grilla.style.display = 'none';
            barra.style.display = 'none';
            titulo.style.display = 'none';
            grillaAutores.style.display = '';
        }

        barra.querySelector('#libros-btn-autores').addEventListener('click', verAutores);
        barra.querySelectorAll('[data-orden]').forEach(b => b.addEventListener('click', () => {
            ordenActual = b.dataset.orden;
            aplicarOrden();
        }));

        verAutores();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(iniciar, 0));
    } else {
        setTimeout(iniciar, 0);
    }
})();
