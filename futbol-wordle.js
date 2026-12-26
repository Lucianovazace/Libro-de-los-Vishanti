// ==========================================
// JUEGO "WORDLE DE FÚTBOL" (adiviná el apellido)
// ==========================================
// Sale de FUTBOL_JUGADORES (futbol-data.js): campo "palabra" = apellido de 5 o 6 letras.
// La "fama" de un apellido es la de su jugador con más temporadas y clubes en la base.
(function () {
    const $ = id => document.getElementById(id);
    const seccion = $('seccion-futbol-wordle');
    if (!seccion || typeof FUTBOL_JUGADORES === 'undefined') return;

    const INTENTOS = 6;
    const FILAS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
    const ARG = new Set(['Boca Juniors', 'River Plate', 'Independiente', 'Racing Club', 'San Lorenzo', 'Selección Argentina']);
    const FILTROS = {
        todos: { txt: 'Todos', f: () => true, sem: 0 },
        arg: { txt: 'Fútbol argentino', f: c => ARG.has(c), sem: 1 },
        europa: { txt: 'Clubes de Europa', f: c => !ARG.has(c) && !c.startsWith('Selección'), sem: 2 },
        sel: { txt: 'Selecciones', f: c => c.startsWith('Selección'), sem: 3 }
    };
    const NIVELES = { facil: { txt: 'Fácil', sem: 0 }, medio: { txt: 'Medio', sem: 1 }, dificil: { txt: 'Difícil', sem: 2 } };
    const leer = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } };
    const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

    let filtro = leer('wf-filtro', 'todos'); if (!FILTROS[filtro]) filtro = 'todos';
    let nivel = leer('wf-nivel', 'facil'); if (!NIVELES[nivel]) nivel = 'facil';
    let modo = 'diaria', secreta = null, intentos = [], actual = '', terminado = false, pistas = 0, iniciado = false;
    const cache = {};

    // Apellidos de un filtro, ordenados del más conocido al menos conocido.
    function ranking() {
        if (cache[filtro]) return cache[filtro];
        const mapa = new Map();
        FUTBOL_JUGADORES.forEach(x => {
            if (!/^[a-z]{5,6}$/.test(x.palabra || '') || !FILTROS[filtro].f(x.club)) return;
            if (!mapa.has(x.palabra)) mapa.set(x.palabra, new Map());
            const jugadores = mapa.get(x.palabra);
            if (!jugadores.has(x.nombre)) jugadores.set(x.nombre, { nombre: x.nombre, filas: 0, clubes: new Set(), posiciones: {}, anios: [] });
            const j = jugadores.get(x.nombre);
            j.filas++; j.clubes.add(x.club); j.anios.push(x.anio);
            j.posiciones[x.posicion] = (j.posiciones[x.posicion] || 0) + 1;
        });
        const fama = j => j.filas + 4 * j.clubes.size + (j.clubes.has('Selección Argentina') ? 8 : 0) + (j.clubes.has('Boca Juniors') || j.clubes.has('River Plate') ? 4 : 0);
        cache[filtro] = [...mapa.entries()].map(([palabra, js]) => {
            const jugadores = [...js.values()].sort((a, b) => fama(b) - fama(a) || a.nombre.localeCompare(b.nombre));
            return { palabra, jugadores, fama: fama(jugadores[0]) };
        }).sort((a, b) => b.fama - a.fama || a.palabra.localeCompare(b.palabra));
        return cache[filtro];
    }
    function pool() {
        const r = ranking();
        const facil = Math.min(200, Math.round(r.length * 0.2));
        const medio = facil + Math.min(400, Math.round(r.length * 0.3));
        if (nivel === 'facil') return r.slice(0, facil);
        if (nivel === 'medio') return r.slice(facil, medio);
        return r.slice(medio, medio + 900);
    }
    function delDia() {
        const lista = pool().slice().sort((a, b) => a.palabra.localeCompare(b.palabra));
        let semilla = 20261226 + NIVELES[nivel].sem * 7 + FILTROS[filtro].sem * 5000;
        const azar = () => { semilla = (semilla * 1664525 + 1013904223) % 4294967296; return semilla / 4294967296; };
        for (let i = lista.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [lista[i], lista[j]] = [lista[j], lista[i]]; }
        const [a, m, d] = wordleFechaHoy().split('-').map(Number);
        return lista[Math.floor(Date.UTC(a, m - 1, d) / 86400000) % lista.length];
    }

    const sufijo = () => filtro + '-' + nivel;
    const largo = () => secreta.palabra.length;
    const principal = () => secreta.jugadores[0];
    const posicionDe = j => Object.entries(j.posiciones).sort((a, b) => b[1] - a[1])[0][0];
    const decadasDe = j => [...new Set(j.anios.map(a => Math.floor(a / 10) * 10))].sort().join(', ');

    function guardar() {
        if (modo === 'diaria') escribir('wf-dia-' + sufijo(), { fecha: wordleFechaHoy(), palabra: secreta.palabra, intentos, terminado, pistas });
    }
    function mensaje(t, clase) {
        const m = $('wf-mensaje');
        m.textContent = t || '';
        m.className = 'mensaje-elenco' + (clase ? ' ' + clase : '');
    }
    function evaluar(intento) {
        const s = secreta.palabra, res = Array(s.length).fill('ausente'), resto = {};
        for (let i = 0; i < s.length; i++) { if (intento[i] === s[i]) res[i] = 'correcta'; else resto[s[i]] = (resto[s[i]] || 0) + 1; }
        for (let i = 0; i < s.length; i++) { if (res[i] !== 'correcta' && resto[intento[i]] > 0) { res[i] = 'presente'; resto[intento[i]]--; } }
        return res;
    }

    function dibujarTablero() {
        const cont = $('wf-tablero');
        cont.innerHTML = '';
        for (let f = 0; f < INTENTOS; f++) {
            const fila = document.createElement('div');
            fila.className = 'wordle-fila';
            const intento = intentos[f];
            const estados = intento ? evaluar(intento) : null;
            for (let c = 0; c < largo(); c++) {
                const celda = document.createElement('div');
                celda.className = 'wordle-celda';
                if (intento) { celda.textContent = intento[c]; celda.classList.add(estados[c]); }
                else if (f === intentos.length && !terminado && actual[c]) { celda.textContent = actual[c]; celda.classList.add('llena'); }
                fila.appendChild(celda);
            }
            cont.appendChild(fila);
        }
    }
    function dibujarTeclado() {
        const peso = { ausente: 1, presente: 2, correcta: 3 }, estados = {};
        intentos.forEach(i => evaluar(i).forEach((e, k) => { const l = i[k]; if (!estados[l] || peso[e] > peso[estados[l]]) estados[l] = e; }));
        const cont = $('wf-teclado');
        cont.innerHTML = '';
        FILAS.forEach((letras, n) => {
            const fila = document.createElement('div');
            fila.className = 'wordle-fila-teclado';
            const teclas = n === 2 ? ['enter', ...letras, 'borrar'] : [...letras];
            teclas.forEach(t => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'wordle-tecla';
                if (t === 'enter') { b.textContent = 'Enviar'; b.classList.add('ancha'); }
                else if (t === 'borrar') { b.textContent = '⌫'; b.classList.add('ancha'); }
                else { b.textContent = t.toUpperCase(); if (estados[t]) b.classList.add(estados[t]); }
                b.addEventListener('click', () => tecla(t));
                fila.appendChild(b);
            });
            cont.appendChild(fila);
        });
    }
    // Pista 1 tras 3 intentos (puesto y décadas), pista 2 tras 5 (clubes y selecciones).
    function dibujarPistas() {
        const cont = $('wf-pistas');
        cont.innerHTML = '';
        const reglas = [
            { desde: 3, texto: () => `💡 ${posicionDe(principal())}. Jugó en los años ${decadasDe(principal())}.` },
            { desde: 5, texto: () => `💡 Camisetas: ${[...principal().clubes].join(', ')}.` }
        ];
        reglas.forEach((r, i) => {
            if (pistas > i) {
                const p = document.createElement('p');
                p.className = 'wordle-pista-texto';
                p.textContent = r.texto();
                cont.appendChild(p);
            } else if (!terminado) {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'btn-modal wordle-btn-pista';
                b.textContent = `💡 Pista ${i + 1} (disponible tras ${r.desde} intentos)`;
                b.disabled = !(intentos.length >= r.desde && pistas === i);
                b.addEventListener('click', () => { pistas = i + 1; guardar(); dibujarPistas(); });
                cont.appendChild(b);
            }
        });
    }
    function mostrarFinal() {
        const gano = intentos[intentos.length - 1] === secreta.palabra;
        const j = principal();
        const otros = secreta.jugadores.slice(1, 5).map(x => x.nombre);
        const racha = leer('wf-racha-' + sufijo(), null);
        const cont = $('wf-final-texto');
        cont.innerHTML = '';
        const agregar = (tag, t) => { const e = document.createElement(tag); e.textContent = t; cont.appendChild(e); };
        agregar('h3', gano ? '¡Lo adivinaste!' : 'Se acabaron los intentos');
        agregar('p', `Era ${secreta.palabra.toUpperCase()}: ${j.nombre} (${posicionDe(j)} · ${[...j.clubes].join(', ')}).`);
        if (otros.length) agregar('p', `Con el mismo apellido: ${otros.join(', ')}.`);
        if (modo === 'diaria' && racha) agregar('p', `🔥 Racha: ${racha.racha} · Mejor: ${racha.mejor} · Ganadas: ${racha.ganadas}/${racha.jugadas}`);
        $('wf-final').classList.remove('oculto');
    }
    function registrar(gano) {
        const hoy = wordleFechaHoy(), r = leer('wf-racha-' + sufijo(), {});
        if (r.ultimaFecha !== hoy) {
            const [a, m, d] = hoy.split('-').map(Number);
            const ayer = new Date(Date.UTC(a, m - 1, d) - 86400000).toISOString().slice(0, 10);
            const racha = gano ? (r.ultimaFecha === ayer ? r.racha || 0 : 0) + 1 : 0;
            escribir('wf-racha-' + sufijo(), { ultimaFecha: hoy, racha, mejor: Math.max(r.mejor || 0, racha), jugadas: (r.jugadas || 0) + 1, ganadas: (r.ganadas || 0) + (gano ? 1 : 0) });
        }
        try {
            const ref = db.collection('estadisticas').doc('wordle-futbol-' + sufijo());
            const inc = firebase.firestore.FieldValue.increment;
            const clave = sufijo();
            ref.set({ totalPartidas: inc(1), totalGanadas: inc(gano ? 1 : 0), totalIntentosGanados: inc(gano ? intentos.length : 0) }, { merge: true })
                .then(() => ref.get()).then(doc => {
                    if (!doc.exists || clave !== sufijo() || !terminado) return;
                    const d = doc.data();
                    const prom = d.totalGanadas > 0 ? (d.totalIntentosGanados / d.totalGanadas).toFixed(1) : '-';
                    $('wf-promedio').textContent = `📊 Entre todos los jugadores: ganan el ${Math.round(100 * d.totalGanadas / d.totalPartidas)}% de las partidas, en promedio en ${prom} intentos (${d.totalPartidas} partidas).`;
                }).catch(() => {});
        } catch (e) {}
    }
    function enviar() {
        if (actual.length < largo()) return mensaje(`Faltan letras: son ${largo()}.`, 'error');
        intentos.push(actual);
        const ultimo = actual;
        actual = '';
        const gano = ultimo === secreta.palabra;
        terminado = gano || intentos.length >= INTENTOS;
        guardar();
        dibujarTablero(); dibujarTeclado(); dibujarPistas();
        if (!terminado) return mensaje('');
        if (modo === 'diaria') registrar(gano);
        mensaje(gano ? '🎉 ¡Golazo!' : `Era ${secreta.palabra.toUpperCase()}.`, gano ? 'victoria' : 'error');
        mostrarFinal();
    }
    function tecla(t) {
        if (terminado) return;
        if (t === 'enter') return enviar();
        if (t === 'borrar') { actual = actual.slice(0, -1); mensaje(''); }
        else if (actual.length < largo()) actual += t;
        dibujarTablero();
    }
    function iniciar(m) {
        iniciado = true;
        modo = m; actual = ''; intentos = []; terminado = false; pistas = 0;
        const lista = pool();
        secreta = m === 'diaria' ? delDia() : lista[Math.floor(Math.random() * lista.length)];
        if (m === 'diaria') {
            const g = leer('wf-dia-' + sufijo(), null);
            if (g && g.fecha === wordleFechaHoy() && g.palabra === secreta.palabra) { intentos = g.intentos; terminado = g.terminado; pistas = g.pistas || 0; }
        }
        seccion.querySelectorAll('.wf-filtro').forEach(b => b.classList.toggle('activo', b.dataset.filtro === filtro));
        seccion.querySelectorAll('.wf-nivel').forEach(b => b.classList.toggle('activo', b.dataset.nivel === nivel));
        $('wf-subtitulo').textContent = m === 'diaria'
            ? `Jugador del día (${FILTROS[filtro].txt}, ${NIVELES[nivel].txt}): adiviná el apellido. Hoy tiene ${largo()} letras y tenés 6 intentos.`
            : `Modo al azar (${FILTROS[filtro].txt}, ${NIVELES[nivel].txt}, ${largo()} letras): no cuenta para la racha.`;
        $('wf-final').classList.add('oculto');
        $('wf-promedio').textContent = '';
        mensaje('');
        dibujarTablero(); dibujarTeclado(); dibujarPistas();
        if (terminado) mostrarFinal();
    }

    seccion.querySelectorAll('.wf-filtro').forEach(b => b.addEventListener('click', () => { filtro = b.dataset.filtro; escribir('wf-filtro', filtro); iniciar('diaria'); b.blur(); }));
    seccion.querySelectorAll('.wf-nivel').forEach(b => b.addEventListener('click', () => { nivel = b.dataset.nivel; escribir('wf-nivel', nivel); iniciar('diaria'); b.blur(); }));
    $('wf-btn-azar').addEventListener('click', e => { e.currentTarget.blur(); iniciar('azar'); });
    $('wf-btn-compartir').addEventListener('click', () => {
        const boton = $('wf-btn-compartir');
        const emoji = { correcta: '🟩', presente: '🟨', ausente: '⬛' };
        const gano = intentos[intentos.length - 1] === secreta.palabra;
        const texto = `Wordle de Fútbol [${FILTROS[filtro].txt} · ${NIVELES[nivel].txt}] ${modo === 'diaria' ? wordleFechaHoy() : '(al azar)'} ${gano ? intentos.length : 'X'}/${INTENTOS}${pistas ? ' 💡'.repeat(pistas) : ''}\n\n${intentos.map(i => evaluar(i).map(e => emoji[e]).join('')).join('\n')}`;
        if (navigator.clipboard) navigator.clipboard.writeText(texto).then(() => { boton.textContent = '¡Copiado!'; setTimeout(() => { boton.textContent = 'Copiar resultado'; }, 1800); }).catch(() => {});
    });
    document.addEventListener('keydown', e => {
        if (seccion.classList.contains('oculto') || !secreta || e.ctrlKey || e.metaKey || e.altKey) return;
        if (/^(INPUT|TEXTAREA)$/.test((e.target || {}).tagName)) return;
        if (e.key === 'Enter') { e.preventDefault(); tecla('enter'); }
        else if (e.key === 'Backspace') { e.preventDefault(); tecla('borrar'); }
        else {
            const l = e.key.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            if (/^[a-z]$/.test(l)) tecla(l);
        }
    });

    $('tarjeta-futbol-wordle').addEventListener('click', () => { iniciar('diaria'); cambiarSeccion(seccion); });
    $('btn-volver-futbol-wordle').addEventListener('click', () => cambiarSeccion($('seccion-futbol')));
    // Si el sitio restaura esta sección al recargar, se arranca solo.
    const alMostrar = () => { if (!iniciado && !seccion.classList.contains('oculto')) iniciar('diaria'); };
    new MutationObserver(alMostrar).observe(seccion, { attributes: true, attributeFilter: ['class'] });
    alMostrar();
})();
