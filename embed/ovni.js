(function () {
  'use strict';
  var D = window.OVNI_TL;
  var params = new URLSearchParams(location.search);
  if (params.get('tema') === 'claro') document.body.classList.add('claro');
  if (params.get('compacto') === '1') document.body.classList.add('compacto');
  var SIN = params.get('sintracking') === '1';
  if (SIN) document.body.classList.add('sintracking');
  var KEY = 'ovni-tl-v1';
  var estado = { vista: 'catalogo', uni: 'todo', ocultarLeidos: false, q: '', tengo: {}, leido: {} };
  if (/^(Marvel|DC)$/.test(params.get('universo') || '')) estado.uni = params.get('universo');
  try { var g = JSON.parse(localStorage.getItem(KEY) || '{}'); estado.tengo = g.tengo || {}; estado.leido = g.leido || {}; } catch (e) {}
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify({ tengo: estado.tengo, leido: estado.leido })); } catch (e) {} }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function quitarAcentos(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  document.getElementById('sub').textContent = D.items.length + ' tomos de OVNI Press de Marvel y DC, ordenados para leerlos en secuencia. Marcá los que tenés y te armamos tu propio recorrido.';

  function armar() {
    var grupos = { Marvel: [], DC: [] };
    var porEra = {};
    D.items.forEach(function (it, idx) {
      var e = D.eras[it.e];
      var k = it.e;
      if (!porEra[k]) { porEra[k] = { u: e.u, r: e.r, s: e.s, n: e.n, aparte: e.aparte, items: [] }; grupos[e.u].push(porEra[k]); }
      porEra[k].items.push({ it: it, idx: idx });
    });
    ['Marvel', 'DC'].forEach(function (u) {
      grupos[u].sort(function (a, b) { return a.r - b.r || a.s - b.s; });
    });
    return grupos;
  }
  var GRUPOS = armar();

  function render() {
    var q = quitarAcentos(estado.q.trim());
    var cont = document.getElementById('contenido');
    var res = document.getElementById('resumen');
    var html = '', resHtml = '';
    var unis = estado.uni === 'todo' ? ['Marvel', 'DC'] : [estado.uni];
    var hayAlgo = false;
    unis.forEach(function (u) {
      var eras = GRUPOS[u];
      var base = [];
      eras.forEach(function (e) { e.items.forEach(function (x) { if (estado.vista === 'catalogo' || estado.tengo[x.it.t]) base.push(x); }); });
      var sig = null;
      for (var i = 0; i < base.length; i++) { if (!estado.leido[base[i].it.t]) { sig = base[i]; break; } }
      var leidos = base.filter(function (x) { return estado.leido[x.it.t]; }).length;
      resHtml += '<div class="res ' + u.toLowerCase() + '"><strong>' + u + '</strong>: ' + base.length + ' tomos' + (estado.vista === 'mia' ? ' tuyos' : '') + ' · ' + leidos + ' leídos' +
        (sig ? '<br>👉 Seguí por: <em>' + esc(sig.it.t) + '</em>' : (base.length ? '<br>🏁 Leíste todo' : '')) + '</div>';
      var h = '';
      eras.forEach(function (e) {
        var filas = e.items.filter(function (x) {
          if (estado.vista === 'mia' && !estado.tengo[x.it.t]) return false;
          if (estado.ocultarLeidos && estado.leido[x.it.t]) return false;
          if (q && quitarAcentos(x.it.t + ' ' + x.it.c).indexOf(q) < 0) return false;
          return true;
        });
        if (!filas.length) return;
        h += '<h3 class="era">' + (e.aparte ? 'Línea aparte · ' : '') + esc(e.n) + ' · ' + filas.length + '</h3><ol>';
        filas.forEach(function (x) {
          var t = x.it.t, tiene = !!estado.tengo[t], leido = !!estado.leido[t], esSig = sig && sig.it.t === t;
          h += '<li class="' + (leido ? 'leido ' : '') + (esSig ? 'siguiente ' : '') + (x.it.h ? 'hito' : '') + '">' +
            '<img loading="lazy" src="' + esc(x.it.p) + '" alt="">' +
            '<div class="txt">' + (x.it.h ? '<span class="badge">⭐ Antes y después · ' + esc(x.it.h) + '</span>' : '') +
            '<span class="tit">' + esc(t) + '</span>' +
            (esSig ? '<span class="sig">👉 Seguí por acá</span>' : '') +
            (x.it.c ? '<details><summary>Qué contiene</summary>' + esc(x.it.c) + '</details>' : '') +
            '<div class="acc"><button data-a="tengo" data-t="' + esc(t) + '" class="' + (tiene ? 'on' : '') + '">' + (tiene ? '📗 Lo tengo' : '📘 No lo tengo') + '</button>' +
            '<button data-a="leido" data-t="' + esc(t) + '" class="' + (leido ? 'on' : '') + '">' + (leido ? '✅ Leído' : 'Marcar leído') + '</button></div>' +
            '</div></li>';
        });
        h += '</ol>';
      });
      if (h) { hayAlgo = true; html += '<h2 class="uni ' + u.toLowerCase() + '">' + u + '</h2>' + h; }
    });
    res.innerHTML = resHtml;
    cont.innerHTML = hayAlgo ? html : '<p class="vacio">' + (estado.vista === 'mia' ? 'Todavía no marcaste ningún tomo como «Lo tengo». Pasá a «Todo el catálogo» y marcalos.' : 'No hay nada para mostrar con este filtro.') + '</p>';
    avisarAltura();
  }

  function avisarAltura() {
    if (window.parent === window) return;
    try { window.parent.postMessage({ tipo: 'ovni-tl-altura', altura: document.documentElement.scrollHeight }, '*'); } catch (e) {}
  }
  window.addEventListener('resize', avisarAltura);

  document.querySelector('.barra').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.vista) { estado.vista = b.dataset.vista; document.querySelectorAll('[data-vista]').forEach(function (x) { x.classList.toggle('activo', x === b); }); }
    else if (b.dataset.uni) { estado.uni = b.dataset.uni; document.querySelectorAll('[data-uni]').forEach(function (x) { x.classList.toggle('activo', x === b); }); }
    else if (b.id === 'btn-leidos') { estado.ocultarLeidos = !estado.ocultarLeidos; b.classList.toggle('activo', estado.ocultarLeidos); b.textContent = estado.ocultarLeidos ? 'Mostrar leídos' : 'Ocultar leídos'; }
    render();
  });
  document.getElementById('buscar').addEventListener('input', function () { estado.q = this.value; render(); });
  document.getElementById('contenido').addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-a]'); if (!b) return;
    var t = b.dataset.t, k = b.dataset.a;
    if (estado[k][t]) delete estado[k][t]; else estado[k][t] = 1;
    guardar(); render();
  });
  document.querySelectorAll('[data-uni]').forEach(function (x) { x.classList.toggle('activo', x.dataset.uni === estado.uni); });
  render();
})();
