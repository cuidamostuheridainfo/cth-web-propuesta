/* Casos de éxito (16 dic 2026). Arma, con los datos de assets/casos.js:
   - en index.html, las tarjetas dentro de <div data-casos>, en una fila con flechas (21 dic);
   - en caso.html?c=<id>, la ficha completa dentro de <div data-caso-ficha>.
   Galería: flechas, puntos y deslizar en el teléfono; etapas (antes, durante, resultado); foto ampliada; las fotos sensibles
   se ven difuminadas hasta que la persona decide verlas. No se mueve sola. */
(function () {
  var CASOS = window.CTH_CASOS || [];
  var COMUN = window.CTH_CASOS_COMUN || {};
  var ETAPAS = [['antes', 'Antes del tratamiento'], ['durante', 'Durante el tratamiento'], ['resultado', 'Resultado final']];
  var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function svgCheck(color, size) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('width', size); s.setAttribute('height', size); s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('fill', 'none'); s.setAttribute('stroke', color); s.setAttribute('stroke-width', '2.6');
    s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', 'M5 12.5l4.5 4.5L19 7.5');
    s.appendChild(p); return s;
  }
  function img(src, alt, lazy) {
    var i = el('img'); i.src = src; i.alt = alt || ''; i.decoding = 'async';
    if (lazy) i.loading = 'lazy';
    return i;
  }
  function velar(caja, texto) {
    caja.classList.add('velo');
    var t = el('span', 'velo-tag'); t.appendChild(el('span', null, texto)); caja.appendChild(t);
  }

  /* ---------- Tarjetas (index.html) ---------- */
  document.querySelectorAll('[data-casos]').forEach(function (box) {
    box.classList.add('casos-grid');
    CASOS.forEach(function (c) {
      var t = c.tarjeta, url = 'caso.html?c=' + encodeURIComponent(c.id);
      var card = el('article', 'caso-card');
      var foto;
      if (t.fotoSensible) {
        // Foto clínica: difuminada; quien quiera verla la toca (Jenny, 16 dic)
        foto = el('div', 'caso-foto');
        foto.appendChild(img(t.foto, t.alt, true));
        foto.classList.add('velo');
        var ver = el('button', 'velo-tag velo-btn'); ver.type = 'button';
        ver.appendChild(el('span', null, 'Imagen clínica · toca para ver'));
        ver.setAttribute('aria-label', 'Ver la imagen clínica de este caso');
        ver.addEventListener('click', function () { foto.classList.add('vista'); });
        foto.appendChild(ver);
      } else {
        foto = el('a', 'caso-foto'); foto.href = url; foto.tabIndex = -1; foto.setAttribute('aria-hidden', 'true');
        foto.appendChild(img(t.foto, '', true));
      }
      card.appendChild(foto);
      var cu = el('div', 'caso-cuerpo');
      cu.appendChild(el('span', 'caso-cat', t.categoria));
      cu.appendChild(el('h3', 'caso-tit', t.titulo));
      cu.appendChild(el('p', 'caso-desc', t.descripcion));
      var res = el('div', 'caso-res'); res.appendChild(svgCheck('#4E7A2A', 20));
      var rt = el('span', 'caso-res-t'); rt.appendChild(el('small', null, 'Resultado')); rt.appendChild(document.createTextNode(t.resultado));
      res.appendChild(rt); cu.appendChild(res);
      var b = el('a', 'caso-btn', 'Ver caso completo'); b.href = url;
      b.setAttribute('aria-label', 'Ver caso completo: ' + t.titulo);
      b.appendChild(document.createTextNode(' →'));
      cu.appendChild(b);
      card.appendChild(cu);
      box.appendChild(card);
    });

    // 21 dic 2026 (Jenny): fila que se pasa con flechas, como los videos; también se desliza con el dedo.
    // Las flechas se ocultan si todos los casos caben a la vista.
    box.setAttribute('role', 'region'); box.setAttribute('aria-roledescription', 'carrusel');
    box.setAttribute('aria-label', 'Historias reales de pacientes'); box.tabIndex = 0;
    var ctrl = el('div', 'casos-ctrl');
    var antes = el('button', 'evo-flecha', '←'); antes.type = 'button'; antes.setAttribute('aria-label', 'Casos anteriores');
    var despues = el('button', 'evo-flecha', '→'); despues.type = 'button'; despues.setAttribute('aria-label', 'Casos siguientes');
    ctrl.appendChild(antes); ctrl.appendChild(despues);
    box.parentNode.insertBefore(ctrl, box.nextSibling);
    function paso() {
      var c = box.querySelector('.caso-card'); if (!c) return box.clientWidth;
      return c.getBoundingClientRect().width + (parseFloat(getComputedStyle(box).columnGap) || 0);
    }
    function mover(d) { box.scrollBy({ left: d * paso(), behavior: quieto ? 'auto' : 'smooth' }); }
    function marcar() {
      var max = box.scrollWidth - box.clientWidth;
      ctrl.hidden = max <= 8;
      antes.disabled = box.scrollLeft <= 8;
      despues.disabled = box.scrollLeft >= max - 8; // el ajuste de la fila puede dejar unos píxeles
    }
    antes.addEventListener('click', function () { mover(-1); });
    despues.addEventListener('click', function () { mover(1); });
    box.addEventListener('keydown', function (ev) {
      if (ev.target !== box) return;
      if (ev.key === 'ArrowRight') { ev.preventDefault(); mover(1); }
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); mover(-1); }
    });
    var t; box.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(marcar, 60); });
    window.addEventListener('resize', marcar);
    marcar();
  });

  /* ---------- Ficha (caso.html) ---------- */
  var raiz = document.querySelector('[data-caso-ficha]');
  if (!raiz) return;
  var id = new URLSearchParams(location.search).get('c');
  var caso = CASOS.filter(function (c) { return c.id === id; })[0];
  var migas = document.querySelector('[data-caso-migas]');
  if (!caso) {
    var nf = el('div', 'ficha-bloque');
    nf.appendChild(el('h1', null, 'No encontramos este caso'));
    var vp = el('p'); var va = el('a', null, 'Ver las historias reales'); va.href = 'index.html#historias'; vp.appendChild(va); nf.appendChild(vp);
    raiz.appendChild(nf);
    return;
  }
  var f = caso.ficha;
  document.title = f.titulo + ' · Historias reales · CTH · Propuesta para revisión';
  if (migas) migas.textContent = f.titulo;

  // Encabezado
  var cab = document.querySelector('[data-caso-cabecera]');
  if (cab) {
    cab.appendChild(el('span', 'caso-cat', caso.tarjeta.categoria));
    var h1 = el('h1', null, f.titulo); h1.style.cssText = 'margin: 0; font-size: 40px; line-height: 1.15; font-weight: 700; color: #013451;'; h1.className = 'h1-larga';
    cab.appendChild(h1);
    var baj = el('p', null, f.bajada); baj.style.cssText = 'margin: 0; font-size: 19px; line-height: 1.6; color: #514C4C; max-width: 760px;';
    cab.appendChild(baj);
  }

  // Cuerpo: texto e «Información clínica»
  var grid = el('div', 'ficha-grid');
  var texto = el('div'); texto.style.cssText = 'display: flex; flex-direction: column; gap: 36px;';
  function bloque(titulo, parrafos) {
    var b = el('section', 'ficha-bloque'); b.appendChild(el('h2', null, titulo));
    (parrafos || []).forEach(function (p) { b.appendChild(el('p', null, p)); });
    return b;
  }
  texto.appendChild(bloque('El desafío', f.desafio));
  var ab = bloque('Nuestro abordaje', [f.abordaje.intro]);
  var ul = el('ul', 'ficha-lista');
  f.abordaje.lista.forEach(function (li) {
    var item = el('li'); var span = el('span');
    var m = /^([^.]{2,40})\.\s+(.*)$/.exec(li); // «Especialidad. Texto»: el rótulo va en negrita
    if (m) { span.appendChild(el('strong', null, m[1] + '.')); span.appendChild(document.createTextNode(' ' + m[2])); }
    else span.textContent = li;
    item.appendChild(span); ul.appendChild(item);
  });
  ab.appendChild(ul); texto.appendChild(ab);
  texto.appendChild(bloque('El resultado', f.resultado));
  var dest = el('div', 'ficha-dest');
  var ic = el('span', 'ficha-dest-ic'); ic.appendChild(svgCheck('#013451', 26)); dest.appendChild(ic);
  var dt = el('div'); dt.appendChild(el('small', null, 'Resultado destacado')); dt.appendChild(el('span', null, f.destacado));
  dest.appendChild(dt); texto.appendChild(dest);
  grid.appendChild(texto);

  var info = el('aside', 'ficha-info'); info.setAttribute('aria-labelledby', 'info-clinica');
  var ih = el('h2', null, 'Información clínica'); ih.id = 'info-clinica'; info.appendChild(ih);
  var dl = el('dl');
  f.datos.forEach(function (d) { var r = el('div'); r.appendChild(el('dt', null, d[0])); r.appendChild(el('dd', null, d[1])); dl.appendChild(r); });
  info.appendChild(dl);
  grid.appendChild(info);
  raiz.appendChild(grid);

  // Evolución de la herida
  var evo = document.querySelector('[data-caso-evolucion]');
  var fotos = caso.fotos || [];
  if (evo) {
    var hayVelo = fotos.some(function (x) { return x.sensible; });
    var marcoEvo = evo.parentNode;
    if (!hayVelo) marcoEvo.classList.add('vista');
    if (hayVelo) {
      var av = el('div', 'evo-aviso');
      av.appendChild(el('span', null, 'Este caso incluye fotografías clínicas de heridas abiertas.'));
      var vb = el('button', null, 'Ver fotografías'); vb.type = 'button';
      vb.addEventListener('click', function () { marcoEvo.classList.add('vista'); });
      av.appendChild(vb); evo.appendChild(av);
    }
    var etapasBox = el('div', 'evo-etapas'); etapasBox.setAttribute('role', 'group'); etapasBox.setAttribute('aria-label', 'Etapas');
    var botonesEtapa = {};
    ETAPAS.forEach(function (e) {
      var primero = -1, n = 0;
      fotos.forEach(function (x, k) { if (x.etapa === e[0]) { n++; if (primero < 0) primero = k; } });
      if (!n) return; // una etapa sin fotos no se muestra (caso del sismo: antes y después, como lo envió la Dra. Milagros)
      var bt = el('button', 'evo-etapa', e[1]); bt.type = 'button';
      bt.appendChild(el('small', null, '(' + n + ')'));
      bt.addEventListener('click', function () { ir(primero); });
      botonesEtapa[e[0]] = bt; etapasBox.appendChild(bt);
    });
    evo.appendChild(etapasBox);

    var pista = el('ul', 'evo-pista'); pista.tabIndex = 0;
    pista.setAttribute('role', 'region'); pista.setAttribute('aria-roledescription', 'carrusel'); pista.setAttribute('aria-label', 'Fotos de la evolución de la herida');
    fotos.forEach(function (x, k) {
      var li = el('li'); li.setAttribute('aria-label', 'Foto ' + (k + 1) + ' de ' + fotos.length);
      var b = el('button', 'evo-marco'); b.type = 'button'; b.setAttribute('aria-label', 'Ampliar la foto ' + (k + 1));
      b.appendChild(img(x.archivo, x.alt, k > 0));
      if (x.sensible) velar(b, 'Imagen sensible · toca «Ver fotografías»');
      b.addEventListener('click', function () {
        if (x.sensible && !marcoEvo.classList.contains('vista')) { marcoEvo.classList.add('vista'); return; }
        abrir(k);
      });
      li.appendChild(b); pista.appendChild(li);
    });
    evo.appendChild(pista);

    var pie = el('div', 'evo-pie');
    var pieT = el('span'); var pieN = el('span'); pie.appendChild(pieT); pie.appendChild(pieN);
    evo.appendChild(pie);
    var ctrl = el('div', 'evo-ctrl');
    var antes = el('button', 'evo-flecha', '←'); antes.type = 'button'; antes.setAttribute('aria-label', 'Foto anterior');
    var despues = el('button', 'evo-flecha', '→'); despues.type = 'button'; despues.setAttribute('aria-label', 'Foto siguiente');
    antes.addEventListener('click', function () { ir(actual - 1); });
    despues.addEventListener('click', function () { ir(actual + 1); });
    ctrl.appendChild(antes);
    var puntos = fotos.map(function (x, k) {
      var p = el('button', 'evo-punto'); p.type = 'button'; p.setAttribute('aria-label', 'Foto ' + (k + 1) + ' de ' + fotos.length);
      p.addEventListener('click', function () { ir(k); }); ctrl.appendChild(p); return p;
    });
    ctrl.appendChild(despues);
    var amp = el('button', 'evo-ampliar', 'Ampliar'); amp.type = 'button';
    amp.addEventListener('click', function () {
      if (fotos[actual] && fotos[actual].sensible && !marcoEvo.classList.contains('vista')) marcoEvo.classList.add('vista');
      abrir(actual);
    });
    ctrl.appendChild(amp);
    evo.appendChild(ctrl);

    var actual = 0;
    function nombreEtapa(e) { var r = ETAPAS.filter(function (x) { return x[0] === e; })[0]; return r ? r[1] : ''; }
    function ir(i) { i = Math.max(0, Math.min(fotos.length - 1, i)); pista.scrollTo({ left: i * pista.clientWidth, behavior: quieto ? 'auto' : 'smooth' }); }
    function marcar() {
      actual = Math.max(0, Math.min(fotos.length - 1, Math.round(pista.scrollLeft / (pista.clientWidth || 1))));
      var x = fotos[actual] || {};
      pieT.textContent = '';
      pieT.appendChild(el('strong', null, nombreEtapa(x.etapa)));
      if (x.texto) pieT.appendChild(document.createTextNode(' · ' + x.texto));
      pieN.textContent = (actual + 1) + ' de ' + fotos.length;
      puntos.forEach(function (p, k) { p.setAttribute('aria-current', String(k === actual)); });
      Object.keys(botonesEtapa).forEach(function (e) { botonesEtapa[e].setAttribute('aria-current', String(e === x.etapa)); });
      var activo = botonesEtapa[x.etapa]; // en el teléfono, la fila de etapas se desliza para mostrar la activa
      if (activo && etapasBox.scrollWidth > etapasBox.clientWidth) etapasBox.scrollLeft = Math.max(0, activo.offsetLeft - etapasBox.offsetLeft - 24);
      antes.disabled = actual === 0; despues.disabled = actual === fotos.length - 1;
    }
    pista.addEventListener('scroll', marcar, { passive: true });
    pista.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight') { ev.preventDefault(); ir(actual + 1); }
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); ir(actual - 1); }
    });
    marcar();

    // Foto ampliada
    var dlg = el('dialog', 'evo-dialogo'); dlg.setAttribute('aria-label', 'Foto ampliada');
    var sup = el('div', 'evo-dialogo-sup'); var supT = el('span');
    var cerrar = el('button', 'evo-cerrar', 'Cerrar ✕'); cerrar.type = 'button';
    cerrar.addEventListener('click', function () { dlg.close(); });
    sup.appendChild(supT); sup.appendChild(cerrar); dlg.appendChild(sup);
    var pistaG = el('ul', 'evo-pista'); pistaG.tabIndex = 0;
    fotos.forEach(function (x) { var li = el('li'); li.appendChild(img(x.archivo, x.alt, true)); pistaG.appendChild(li); });
    dlg.appendChild(pistaG);
    var inf = el('div', 'evo-dialogo-inf');
    var gA = el('button', 'evo-flecha', '←'); gA.type = 'button'; gA.setAttribute('aria-label', 'Foto anterior');
    var gD = el('button', 'evo-flecha', '→'); gD.type = 'button'; gD.setAttribute('aria-label', 'Foto siguiente');
    inf.appendChild(gA); inf.appendChild(gD); dlg.appendChild(inf);
    document.body.appendChild(dlg);
    var gi = 0;
    function irG(i) { i = Math.max(0, Math.min(fotos.length - 1, i)); pistaG.scrollTo({ left: i * pistaG.clientWidth, behavior: quieto ? 'auto' : 'smooth' }); }
    function marcarG() {
      gi = Math.max(0, Math.min(fotos.length - 1, Math.round(pistaG.scrollLeft / (pistaG.clientWidth || 1))));
      var x = fotos[gi] || {};
      supT.textContent = nombreEtapa(x.etapa) + (x.texto ? ' · ' + x.texto : '') + ' · ' + (gi + 1) + ' de ' + fotos.length;
      gA.disabled = gi === 0; gD.disabled = gi === fotos.length - 1;
    }
    gA.addEventListener('click', function () { irG(gi - 1); });
    gD.addEventListener('click', function () { irG(gi + 1); });
    pistaG.addEventListener('scroll', marcarG, { passive: true });
    dlg.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight') { ev.preventDefault(); irG(gi + 1); }
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); irG(gi - 1); }
    });
    dlg.addEventListener('close', function () { ir(gi); });
    function abrir(i) {
      if (typeof dlg.showModal !== 'function') return;
      dlg.showModal();
      pistaG.scrollLeft = i * pistaG.clientWidth; marcarG(); pistaG.focus();
    }
  }

  // Llamado a la acción y aviso
  var cta = document.querySelector('[data-caso-cta]');
  if (cta && COMUN.cta) {
    cta.querySelector('[data-t="titulo"]').textContent = COMUN.cta.titulo;
    cta.querySelector('[data-t="texto"]').textContent = COMUN.cta.texto;
    var btn = cta.querySelector('[data-t="boton"]');
    btn.href = COMUN.cta.whatsapp; btn.lastChild.textContent = ' ' + COMUN.cta.boton;
  }
  var aviso = document.querySelector('[data-caso-aviso]');
  if (aviso && COMUN.aviso) aviso.textContent = COMUN.aviso;
})();
