(function () {
  'use strict';
  var D = window.OVNI_TL, params = new URLSearchParams(location.search);
  if (params.get('tema') === 'claro') document.body.classList.add('claro');
  if (params.get('tema') === 'oscuro') document.body.classList.add('oscuro');
  if (params.get('sintracking') === '1') document.body.classList.add('sintracking');
  var KEY = 'ovni-tl-v1';
  var E = { uni: 'todo', era: (window.EMBED_CFG && window.EMBED_CFG.unica) ? '0' : null, q: '', solo: false, tengo: {} };
  if (/^(Marvel|DC)$/.test(params.get('universo') || '')) E.uni = params.get('universo');
  try { E.tengo = (JSON.parse(localStorage.getItem(KEY) || '{}')).tengo || {}; } catch (e) {}
  function guardar() { try { var g = JSON.parse(localStorage.getItem(KEY) || '{}'); g.tengo = E.tengo; localStorage.setItem(KEY, JSON.stringify(g)); } catch (e) {} }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function sa(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  var DESC = window.OVNI_DESC || {}, CFG = window.EMBED_CFG || {};
  if (CFG.titulo) { document.title = CFG.titulo; document.querySelector('h1').textContent = CFG.titulo; }
  document.getElementById('sub').textContent = CFG.unica ? D.items.length + ' tomos publicados hasta ahora.' : D.items.length + ' tomos de Marvel y DC. Abrí una colección para ver sus tomos.';
  if (CFG.unica) document.querySelectorAll('[data-uni]').forEach(function (x) { x.style.display = 'none'; });

  var eras = {};
  D.items.forEach(function (it, idx) {
    var e = D.eras[it.e];
    if (!eras[it.e]) eras[it.e] = { k: it.e, u: e.u, r: e.r, s: e.s || 0, n: e.n, aparte: e.aparte, items: [] };
    eras[it.e].items.push({ it: it, idx: idx });
  });
  var lista = Object.keys(eras).map(function (k) { return eras[k]; }).sort(function (a, b) { return a.r - b.r || a.s - b.s; });

  function tarjetaTomo(x) {
    var t = x.it.t, on = !!E.tengo[t];
    return '<div class="tarjeta' + (on ? ' tengo' : '') + '"><img loading="lazy" src="' + esc(x.it.p) + '" alt="' + esc(t) + '">' +
      '<h3>' + esc(t) + '</h3><p>' + esc(D.eras[x.it.e].u + ' · ' + D.eras[x.it.e].n) + '</p>' +
      '<div><button class="btn info" data-info="' + x.idx + '">Qué contiene</button>' +
      '<button class="btn tr' + (on ? ' on' : '') + '" data-tengo="' + esc(t) + '">' + (on ? '✔ Lo tengo' : 'Lo tengo') + '</button></div></div>';
  }
  function filtrar(items) {
    var q = sa(E.q.trim());
    return items.filter(function (x) {
      if (E.solo && !E.tengo[x.it.t]) return false;
      if (q && sa(x.it.t + ' ' + x.it.c).indexOf(q) < 0) return false;
      return true;
    });
  }
  function render() {
    var c = document.getElementById('contenido'), h = '';
    var unis = E.uni === 'todo' ? ['Marvel', 'DC'] : [E.uni];
    if (E.q.trim() || E.solo) {
      unis.forEach(function (u) {
        var its = []; lista.forEach(function (e) { if (e.u === u) its = its.concat(filtrar(e.items)); });
        if (its.length) h += '<h2 class="u">' + u + ' · ' + its.length + '</h2><div class="grilla">' + its.map(tarjetaTomo).join('') + '</div>';
      });
      c.innerHTML = h || '<p class="vacio">No hay nada para mostrar con este filtro.</p>';
    } else if (E.era !== null) {
      var e = eras[E.era];
      c.innerHTML = (CFG.unica ? '' : '<button class="volver" data-volver="1">← Volver</button>') + '<h2>' + (e.aparte ? 'Línea aparte · ' : '') + esc(e.u + ' · ' + e.n) + '</h2><p class="sub">' + e.items.length + ' tomos</p><div class="grilla">' + e.items.map(tarjetaTomo).join('') + '</div>';
    } else {
      unis.forEach(function (u) {
        h += '<h2 class="u">' + u + '</h2><div class="grilla">';
        lista.forEach(function (e) {
          if (e.u !== u) return;
          var n = e.items.filter(function (x) { return E.tengo[x.it.t]; }).length, pct = Math.round(n / e.items.length * 100);
          h += '<div class="tarjeta era ' + u.toLowerCase() + '"><img loading="lazy" src="' + esc(e.items[0].it.p) + '" alt="">' +
            '<h3>' + (e.aparte ? 'Línea aparte · ' : '') + esc(e.n) + '</h3><p>' + e.items.length + ' tomos</p>' +
            '<div class="tr"><div class="pb"><i style="width:' + pct + '%"></i></div><p class="pbt">' + pct + '% completado</p></div>' +
            '<div><button class="btn abrir" data-era="' + e.k + '">Abrir 📂</button></div></div>';
        });
        h += '</div>';
      });
      c.innerHTML = h;
    }
    avisar();
  }
  function avisar() { if (window.parent === window) return; try { window.parent.postMessage({ tipo: 'ovni-tl-altura', altura: document.documentElement.scrollHeight }, '*'); } catch (e) {} }
  window.addEventListener('resize', avisar);

  function abrirInfo(idx) {
    var it = D.items[idx], e = D.eras[it.e], d = DESC[it.t];
    document.getElementById('caja').innerHTML = '<button class="x" data-cerrar="1">×</button><img src="' + esc(it.p) + '" alt="">' +
      '<div><h3>' + esc(it.t) + '</h3><div>' + esc(e.u + ' · ' + e.n) + '</div>' +
      (it.f ? '<div class="k">Salida en Argentina</div><div>' + esc(it.f) + '</div>' : '') + '<div class="k">Contiene</div><div>' + (it.c ? esc(it.c) : '—') + '</div>' +
      '<div class="k">Descripción</div>' + (d ? '<div>' + esc(d) + '</div>' : '<div class="desc-vacia">Reseña de contratapa: la completa la editorial.</div>') + '</div>';
    document.getElementById('modal').hidden = false; avisar();
  }
  document.getElementById('modal').addEventListener('click', function (ev) { if (ev.target === this || ev.target.dataset.cerrar) this.hidden = true; });
  document.querySelector('.barra').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.uni) { E.uni = b.dataset.uni; document.querySelectorAll('[data-uni]').forEach(function (x) { x.classList.toggle('activo', x === b); }); E.era = null; }
    else if (b.dataset.solo) { E.solo = !E.solo; b.classList.toggle('activo', E.solo); }
    render();
  });
  document.getElementById('buscar').addEventListener('input', function () { E.q = this.value; render(); });
  document.getElementById('contenido').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.era) { E.era = b.dataset.era; render(); window.scrollTo(0, 0); }
    else if (b.dataset.volver) { E.era = null; render(); }
    else if (b.dataset.info) abrirInfo(+b.dataset.info);
    else if (b.dataset.tengo) { var t = b.dataset.tengo; if (E.tengo[t]) delete E.tengo[t]; else E.tengo[t] = 1; guardar(); render(); }
  });
  document.querySelectorAll('[data-uni]').forEach(function (x) { x.classList.toggle('activo', x.dataset.uni === E.uni); });
  render();
})();
