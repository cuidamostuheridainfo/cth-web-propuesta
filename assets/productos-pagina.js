/* CATÁLOGO DE PRODUCTOS POR NIVELES (19 nov 2026; precios y niveles desde el 4 dic 2026)
   Lee assets/productos.js (window.CTH_CATALOGO) y arma #catalogo en productos.html, un nivel por pantalla,
   para que nunca haya un desplazamiento interminable (Jenny, 4 dic):
     productos.html                         → las marcas (Covalon, Platsul)
     productos.html?m=<marca>               → las familias de la marca (CovaWound™, ColActive® PLUS…)
     productos.html?m=<marca>&f=<familia>   → las subfamilias (Hydrocolloid con borde…); si hay una sola, pasa directo
     products/<ruta>.html                   → los productos de una subfamilia (1 ene 2027; antes, productos.html?…&s=,
                                              que ahora lleva a esa página). La crea herramientas/generar-productos.js: tarjeta con el nombre y «Ver y pedir»; al tocarla se abre
                                              con descripción, presentación, precio y los botones.
   No se muestra la existencia. Botones: «Agregar al pedido» (assets/pedido.js), «Consultar disponibilidad» y
   «Consulta con un especialista» (WhatsApp, código WEB-PRODUCTOS). La web no cobra.
   En producto.html (página anterior, del 19 nov) solo lleva al catálogo. */
(function () {
  'use strict';

  var WA = 'https://wa.me/584166181760?text=';
  var CODIGO = 'WEB-PRODUCTOS';
  var MARCAS = (window.CTH_CATALOGO || {}).marcas || [];
  var PEDIDO = window.CTH_PEDIDO;

  // producto.html ya no se usa: lleva al catálogo.
  var viejo = document.getElementById('ficha');
  if (viejo) {
    viejo.innerHTML = '<div style="max-width: 1200px; margin: 0 auto; padding: 64px 24px;"><a href="productos.html" style="font-size: 17px; font-weight: 700; color: #167E89;">Ver los productos →</a></div>';
    try { window.location.replace('productos.html'); } catch (e) { /* queda el enlace */ }
    return;
  }
  var cat = document.getElementById('catalogo');
  if (!cat) return;

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function wa(texto) { return WA + encodeURIComponent(texto + ' (' + CODIGO + ')'); }
  function usd(n) { return PEDIDO ? PEDIDO.usd(n) : 'USD ' + n.toFixed(2).replace('.', ','); }
  function buscar(lista, id) {
    for (var i = 0; i < (lista || []).length; i++) if (lista[i].id === id) return lista[i];
    return null;
  }
  function productosDe(x) {
    if (x.productos) return x.productos;
    var out = [];
    (x.subfamilias || x.familias || []).forEach(function (y) { out = out.concat(productosDe(y)); });
    return out;
  }
  function desde(x) {
    var min = null;
    productosDe(x).forEach(function (p) { if (p.precio != null && (min === null || p.precio < min)) min = p.precio; });
    return min;
  }
  // En las páginas de producto (products/) las rutas suben un nivel: data-base="../".
  var BASE = cat.getAttribute('data-base') || '';
  function url(m, f, s) {
    if (s) {
      var x = buscar((buscar((buscar(MARCAS, m) || {}).familias, f) || {}).subfamilias, s);
      if (x && x.ruta) return BASE + 'products/' + encodeURIComponent(x.ruta) + '.html';
    }
    return BASE + 'productos.html' + (m ? '?m=' + encodeURIComponent(m) : '') + (f ? '&f=' + encodeURIComponent(f) : '') + (s ? '&s=' + encodeURIComponent(s) : '');
  }
  function plural(n, uno, varios) { return n + ' ' + (n === 1 ? uno : varios); }

  var q = {};
  try {
    var sp = new URLSearchParams(window.location.search);
    q = { m: sp.get('m') || '', f: sp.get('f') || '', s: sp.get('s') || '' };
  } catch (e) { q = { m: '', f: '', s: '' }; }
  var esPagina = !!cat.getAttribute('data-s');
  if (esPagina) q = { m: cat.getAttribute('data-m'), f: cat.getAttribute('data-f'), s: cat.getAttribute('data-s') };
  var marca = buscar(MARCAS, q.m);
  var fam = marca && buscar(marca.familias, q.f);
  var sub = fam && (buscar(fam.subfamilias, q.s) || (fam.subfamilias.length === 1 ? fam.subfamilias[0] : null));
  // Los enlaces viejos (productos.html?m=…&f=…&s=…) llevan a la página propia del producto.
  if (sub && !esPagina) { window.location.replace(url(marca.id, fam.id, sub.id)); return; }

  // ---------- Piezas comunes ----------
  function ruta(partes) {
    return '<nav aria-label="Ruta en el catálogo" style="font-size: 14px; color: #514C4C; display: flex; flex-wrap: wrap; gap: 4px 6px;">' +
      partes.map(function (p, i) {
        return (i ? '<span aria-hidden="true">›</span>' : '') +
          (p.href ? '<a href="' + p.href + '" style="color: #167E89;">' + esc(p.t) + '</a>' : '<span aria-current="page">' + esc(p.t) + '</span>');
      }).join('') + '</nav>';
  }
  function cabecera(partes, titulo, texto, volver, subtitulo) {
    var tit = esPagina ? 'h1' : 'h2';
    return '<div style="display: flex; flex-direction: column; gap: 10px;">' + ruta(partes) +
      '<' + tit + ' style="margin: 4px 0 0; font-size: 30px; line-height: 1.2; font-weight: 700; color: #013451;">' + esc(titulo) +
        (subtitulo ? '<span style="display: block; margin-top: 6px; font-size: 17px; line-height: 1.4; font-weight: 500; color: #167E89;">' + esc(subtitulo) + '</span>' : '') + '</' + tit + '>' +
      (texto ? '<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #514C4C;">' + texto + '</p>' : '') +
      (volver ? '<a href="' + volver.href + '" style="align-self: flex-start; font-size: 15px; font-weight: 700; color: #167E89;">← ' + esc(volver.t) + '</a>' : '') +
    '</div>';
  }
  function foto(src, alt, alto, clase, lleno) {
    var base = 'height: ' + alto + 'px; border-radius: 16px; background: #F4F8F9; display: flex; align-items: center; justify-content: center; overflow: hidden;';
    if (!src) return '<div class="' + (clase || '') + '" style="' + base + ' font-size: 13px; color: #514C4C;">[Fotografía del producto]</div>';
    // Foto de ambiente («…-ambiente.jpg»): llena el recuadro. Foto de la lista: producto recortado, al centro.
    var img = /-ambiente\.(jpe?g|png|webp)$/i.test(src)
      ? 'width: 100%; height: 100%; object-fit: cover; display: block;'
      : lleno ? 'width: 100%; height: 100%; object-fit: contain; display: block; background: #FFFFFF;'
      : 'max-width: 82%; max-height: 82%; object-fit: contain; display: block; border-radius: 12px;';
    // Foto hecha con IA que lo indica en su nombre («…-ilustrativa-…»): lleva el rótulo en la foto grande (10 dic).
    var rotuloIA = lleno && /-ilustrativa-/i.test(src)
      ? '<span style="position: absolute; left: 10px; bottom: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(1,52,81,.78); color: #FFFFFF; font-size: 12px;">Imagen ilustrativa</span>' : '';
    return '<div class="' + (clase || '') + '" style="' + base + (rotuloIA ? ' position: relative;' : '') + '"><img src="' + esc(BASE + src) + '" alt="' + esc(alt) + '" loading="lazy" style="' + img + '">' + rotuloIA + '</div>';
  }
  // Foto de la subfamilia y, si hay más (campo fotos), miniaturas que la cambian (8 dic).
  // propias (10 dic): las fotos de un producto (campo fotos del producto); se ven dentro de su tarjeta al abrirlo.
  function galeria(s, alt, propias) {
    // 2.ª foto: la de la presentación (8 dic). Cambia al abrir un producto que tenga foto.
    var conFoto = s.productos.filter(function (x) { return x.foto; });
    var pres = conFoto.filter(function (x) { return x.codigo === s.fotoPresentacion; })[0] || conFoto[0];
    var lista = propias || [s.foto].concat(pres ? [pres.foto] : [], s.fotos || []).filter(Boolean);
    var iPres = pres && !propias ? 1 : -1;
    if (lista.length < 2 && !propias) return '<div style="flex: 0 0 140px; max-width: 140px;">' + foto(s.foto, alt, 140) + '</div>';
    return '<div class="galeria" style="flex: 0 0 200px; max-width: 200px; display: flex; flex-direction: column; gap: 10px;">' +
      '<div class="galeria-principal">' + foto(lista[0], alt, 200, '', true) + '</div>' +
      (lista.length < 2 ? '' : '<div style="display: flex; gap: 8px;">' + lista.map(function (src, i) {
        return '<button type="button" class="galeria-mini' + (i === iPres ? ' galeria-pres' : '') + '" data-src="' + esc(src) + '" aria-label="Ver foto ' + (i + 1) + ' de ' + lista.length + '" aria-pressed="' + (i ? 'false' : 'true') + '" style="flex: 1 1 0; height: 56px; padding: 0; border-radius: 10px; border: 2px solid ' + (i ? '#C9D9DE' : '#167E89') + '; background: #F4F8F9; overflow: hidden; cursor: pointer;">' +
          '<img src="' + esc(BASE + src) + '" alt="" loading="lazy" style="width: 100%; height: 100%; object-fit: ' + (/-ambiente\./i.test(src) ? 'cover' : 'contain') + '; display: block;"></button>';
      }).join('') + '</div>') + '</div>';
  }
  function tarjeta(href, img, nombre, detalle, precio) {
    return '<a href="' + href + '" class="prod-card" style="display: flex; flex-direction: column; gap: 12px; padding: 14px; border-radius: 18px; border: 1px solid #C9D9DE; background: #FFFFFF; color: #013451; text-decoration: none;">' +
      foto(img, nombre, 150, 'pc-foto') +
      '<span class="pc-texto" style="display: flex; flex-direction: column; gap: 4px; padding: 0 6px 6px; flex: 1;">' +
        '<span style="font-size: 19px; font-weight: 700; line-height: 1.25;">' + esc(nombre) + '</span>' +
        '<span style="font-size: 14px; line-height: 1.5; color: #514C4C;">' + esc(detalle) + '</span>' +
        (precio ? '<span style="font-size: 16px; font-weight: 700; color: #013451; margin-top: auto; padding-top: 6px;">' + esc(precio) + '</span>' : '') +
        '<span style="font-size: 15px; font-weight: 700; color: #167E89; padding-top: 2px;">Ver productos →</span>' +
      '</span></a>';
  }
  function rejilla(html) {
    return '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 18px;">' + html + '</div>';
  }
  function precioDesde(x) { var d = desde(x); return d !== null ? 'Desde ' + usd(d) : 'Consultar precio'; }
  var RAIZ = { t: 'Productos', href: BASE + 'productos.html' };

  // ---------- Nivel 1: marcas ----------
  if (!marca) {
    document.title = 'Productos · CTH · Propuesta para revisión';
    cat.innerHTML = cabecera([{ t: 'Productos' }], 'Elige una marca', '') +
      rejilla(MARCAS.map(function (m) {
        return tarjeta(url(m.id), m.foto, m.nombre, plural(m.familias.length, 'familia', 'familias') + ' · ' + plural(productosDe(m).length, 'producto', 'productos'), precioDesde(m));
      }).join(''));
    return;
  }

  // ---------- Nivel 2: familias de la marca ----------
  if (!fam) {
    document.title = marca.nombre + ' · Productos · CTH · Propuesta para revisión';
    cat.innerHTML = cabecera([RAIZ, { t: marca.nombre }], marca.nombre, 'Elige una familia de productos.', { t: 'Todas las marcas', href: BASE + 'productos.html' }) +
      rejilla(marca.familias.map(function (f) {
        var una = f.subfamilias.length === 1;
        var det = una ? plural(productosDe(f).length, 'producto', 'productos') : plural(f.subfamilias.length, 'tipo', 'tipos') + ' · ' + plural(productosDe(f).length, 'producto', 'productos');
        return tarjeta(url(marca.id, f.id, una ? f.subfamilias[0].id : ''), f.foto, f.nombre, det, precioDesde(f));
      }).join(''));
    return;
  }

  // ---------- Nivel 3: subfamilias ----------
  if (!sub) {
    document.title = fam.nombre + ' · Productos · CTH · Propuesta para revisión';
    cat.innerHTML = cabecera([RAIZ, { t: marca.nombre, href: url(marca.id) }, { t: fam.nombre }], fam.nombre, 'Elige el tipo de producto.', { t: marca.nombre, href: url(marca.id) }) +
      rejilla(fam.subfamilias.map(function (s) {
        return tarjeta(url(marca.id, fam.id, s.id), s.fotoTarjeta || s.foto, s.nombre, plural(s.productos.length, 'producto', 'productos'), precioDesde(s));
      }).join(''));
    return;
  }

  // ---------- Nivel 4: productos de la subfamilia ----------
  var una = fam.subfamilias.length === 1;
  var grupo = sub.titulo || (fam.nombre + (una ? '' : ' ' + sub.nombre));
  var partes = [RAIZ, { t: marca.nombre, href: url(marca.id) }].concat(una ? [{ t: fam.nombre }] : [{ t: fam.nombre, href: url(marca.id, fam.id) }, { t: sub.nombre }]);
  var volver = una ? { t: marca.nombre, href: url(marca.id) } : { t: fam.nombre, href: url(marca.id, fam.id) };
  // La descripción va arriba, una sola vez (1 ene 2027; antes se repetía en cada presentación al abrirla).
  // Usos por presentación (Jenny, 10 dic): si el producto lleva «usos», se ven en su tarjeta
  // (por ejemplo, el formato para el sacro solo se usa en esa zona).
  function descripcionHtml(texto) {
    var desc = texto ? esc(texto) : '[Descripción según la ficha del fabricante]';
    // «Ver más» (Jenny, 7 dic): se ve la primera oración; el resto se abre con el botón. Los avisos
    // («No se usa…», «Medicamento:…») se ven siempre.
    var descHtml = '<p style="margin: 0; font-size: 15px; line-height: 1.6; color: #514C4C;">' + desc + '</p>';
    var pStyle = 'margin: 0; font-size: 15px; line-height: 1.6; color: #514C4C;';
    if (texto && texto.indexOf('\n') >= 0) {
      // Descripción por líneas (8 dic). La primera línea se ve; las demás se abren con «Ver más».
      //   «# Título»       → subtítulo de sección
      //   «* Rótulo. Texto» → punto de una lista (el rótulo en negrita)
      //   «! Texto»        → aviso que se ve siempre (contraindicaciones)
      //   «Rótulo. Texto»  → párrafo con el rótulo en negrita («Usos.»)
      var lineas = texto.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
      var rotulo = function (l) {
        var m = l.match(/^([^.]{1,40})\.\s+(.*)$/);
        return m ? '<strong style="color: #013451;">' + esc(m[1]) + '.</strong> ' + esc(m[2]) : esc(l);
      };
      var bloques = function (ls) {
        var h = '', lista = [];
        var cierra = function () {
          if (lista.length) h += '<ul style="' + pStyle + ' padding-left: 20px; display: flex; flex-direction: column; gap: 4px;">' + lista.join('') + '</ul>';
          lista = [];
        };
        ls.forEach(function (l) {
          if (/^\*\s+/.test(l)) { lista.push('<li>' + rotulo(l.replace(/^\*\s+/, '')) + '</li>'); return; }
          cierra();
          if (/^#\s+/.test(l)) h += '<p style="' + pStyle + ' margin-top: 6px; font-weight: 700; color: #013451;">' + esc(l.replace(/^#\s+/, '')) + '</p>';
          else h += '<p style="' + pStyle + '">' + rotulo(l) + '</p>';
        });
        cierra();
        return h;
      };
      var avisosL = lineas.filter(function (l) { return /^!\s+/.test(l); }).map(function (l) { return l.replace(/^!\s+/, ''); });
      var cuerpo = lineas.filter(function (l) { return !/^!\s+/.test(l); });
      descHtml = '<div style="display: flex; flex-direction: column; gap: 8px;">' + '<p style="' + pStyle + '">' + esc(cuerpo[0]) + '</p>' +
        (cuerpo.length > 1
          ? '<div class="desc-mas" hidden><div style="display: flex; flex-direction: column; gap: 8px;">' + bloques(cuerpo.slice(1)) + '</div></div>' +
            '<p style="' + pStyle + '"><button type="button" class="ver-mas" aria-expanded="false" style="border: 0; background: none; padding: 0; font: inherit; font-weight: 700; color: #167E89; text-decoration: underline; cursor: pointer;">Ver más</button></p>'
          : '') +
        (avisosL.length ? '<p style="' + pStyle + '">' + esc(avisosL.join(' ')) + '</p>' : '') + '</div>';
    } else if (texto) {
      var oraciones = texto.match(/[^.]+(?:\.(?=\s|$)|$)/g).map(function (o) { return o.trim(); }).filter(Boolean);
      var avisos = oraciones.filter(function (o) { return /^(No se usa|Medicamento:)/.test(o); });
      var resto = oraciones.slice(1).filter(function (o) { return avisos.indexOf(o) < 0; });
      if (resto.length) {
        descHtml = '<p style="margin: 0; font-size: 15px; line-height: 1.6; color: #514C4C;">' + esc(oraciones[0]) +
          ' <span class="desc-mas" hidden>' + esc(resto.join(' ')) + '</span>' +
          ' <button type="button" class="ver-mas" aria-expanded="false" style="border: 0; background: none; padding: 0; font: inherit; font-weight: 700; color: #167E89; text-decoration: underline; cursor: pointer;">Ver más</button></p>' +
          (avisos.length ? '<p style="margin: 0; font-size: 15px; line-height: 1.6; color: #514C4C;">' + esc(avisos.join(' ')) + '</p>' : '');
      }
    }
    return descHtml;
  }
  var btn = 'display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 20px; border-radius: 999px; font-weight: 700; font-size: 16px; text-decoration: none; box-sizing: border-box; font-family: Roboto, Arial, sans-serif; cursor: pointer;';
  var btnCant = 'width: 42px; height: 42px; border-radius: 999px; border: 1px solid #C9D9DE; background: #FFFFFF; color: #013451; font-size: 21px; font-family: Roboto, Arial, sans-serif; cursor: pointer; display: flex; align-items: center; justify-content: center;';
  var icoChat = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 20.5l1.6-5.3A8.4 8.4 0 1 1 21 11.5z"></path></svg>';
  var icoCarro = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z"></path><path d="M6 6L5 3H2"></path><circle cx="9" cy="20" r="1.4"></circle><circle cx="18" cy="20" r="1.4"></circle></svg>';

  cat.innerHTML =
    '<div style="display: flex; flex-wrap: wrap; gap: 20px 28px; align-items: flex-start;">' +
      galeria(sub, grupo) +
      '<div style="flex: 1 1 320px; min-width: 0;">' + cabecera(partes, grupo, '', volver, sub.subtitulo) +
        '<div class="desc-producto" style="margin-top: 14px; display: flex; flex-direction: column; gap: 8px;">' + descripcionHtml(sub.descripcion) + '</div>' +
        '<p style="margin: 16px 0 0; font-size: 20px; font-weight: 700; color: #013451;">' + (sub.productos.length === 1 && sub.productos[0].precio != null ? usd(sub.productos[0].precio) : precioDesde(sub)) + (desde(sub) !== null ? ' <span style="font-size: 15px; font-weight: 400; color: #514C4C;">por unidad</span>' : '') + '</p>' +
        '<p style="margin: 6px 0 0; font-size: 16px; line-height: 1.6; color: #514C4C;">' + (sub.productos.length === 1 ? 'Una presentación. Tócala para pedirla.' : sub.productos.length + ' presentaciones. Toca una para ver su precio y pedirla.') + '</p></div>' +
    '</div>' +
    '<div id="lista-productos" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px;">' +
      sub.productos.map(function (p, i) {
        return '<div class="prod-item" data-i="' + i + '" style="border-radius: 16px; border: 1px solid #C9D9DE; background: #FFFFFF;">' +
          '<button type="button" class="prod-abrir" aria-expanded="false" aria-controls="det-' + i + '" style="width: 100%; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 16px 18px; border: 0; background: none; text-align: left; font-family: Roboto, Arial, sans-serif; color: #013451; cursor: pointer;">' +
            '<span style="font-size: 13px; color: #514C4C;">' + esc(grupo) + '</span>' +
            '<span style="font-size: 18px; font-weight: 700; line-height: 1.3;">' + esc(p.nombre) + '</span>' +
            '<span class="prod-cta" style="font-size: 15px; font-weight: 700; color: #167E89; padding-top: 2px;">Ver y pedir ▾</span>' +
          '</button>' +
          '<div id="det-' + i + '" class="prod-det" hidden style="padding: 0 18px 18px; border-top: 1px solid #E3ECEF;"></div>' +
        '</div>';
      }).join('') +
    '</div>';
  // El aviso «Precios por unidad en dólares…» va una sola vez, fijo en productos.html, debajo del catálogo.

  var abierto = null;
  function detalle(p) {
    var nombre = grupo + ' · ' + p.nombre;
    return '<div style="display: flex; flex-wrap: wrap; gap: 18px 32px; padding-top: 16px;">' +
        (p.fotos ? galeria(sub, nombre, p.fotos) : '') +
        '<div style="flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 10px;">' +
          (p.usos ? '<p style="margin: 0; font-size: 15px; line-height: 1.6; color: #514C4C;"><strong style="color: #013451;">Usos.</strong> ' + esc(p.usos) + '</p>' : '') +
          '<p style="margin: 0; font-size: 15px; color: #013451;"><strong>Presentación:</strong> ' + esc(p.nombre) + ', por unidad</p>' +
          '<p style="margin: 0; font-size: 22px; font-weight: 700; color: #013451;">' + (p.precio != null ? usd(p.precio) + ' <span style="font-size: 15px; font-weight: 400; color: #514C4C;">por unidad</span>' : 'Consultar precio') + '</p>' +
          '<p style="margin: 0; font-size: 13px; color: #514C4C;">Código ' + esc(p.codigo) + '</p>' +
        '</div>' +
        '<div style="flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 10px;">' +
          '<div style="display: flex; align-items: center; gap: 12px;">' +
            '<span style="font-size: 15px; font-weight: 700; color: #013451;">Cantidad</span>' +
            '<button type="button" class="menos" aria-label="Quitar una unidad" style="' + btnCant + '">−</button>' +
            '<span class="cant" aria-live="polite" style="min-width: 26px; text-align: center; font-size: 19px; font-weight: 700; color: #013451;">1</span>' +
            '<button type="button" class="mas" aria-label="Agregar una unidad" style="' + btnCant + '">+</button>' +
          '</div>' +
          '<button type="button" class="agregar" style="' + btn + ' border: 0; background: #84B953; color: #013451;">' + icoCarro + 'Agregar al pedido</button>' +
          '<p class="agregado" role="status" style="margin: 0; min-height: 20px; font-size: 14px; font-weight: 700; color: #2E5A10;"></p>' +
          '<a target="_blank" rel="noopener" href="' + wa('Hola, quiero consultar la disponibilidad de ' + nombre + ' (cód. ' + p.codigo + ')') + '" style="' + btn + ' background: #FFFFFF; color: #167E89; border: 2px solid #167E89;">' + icoChat + 'Consultar disponibilidad</a>' +
          '<a target="_blank" rel="noopener" href="' + wa('Hola, quiero consultar con un especialista sobre ' + nombre) + '" style="font-size: 15px; font-weight: 700; color: #167E89; text-align: center; padding: 6px 0;">Consulta con un especialista</a>' +
        '</div>' +
      '</div>';
  }
  function cerrar(it) {
    if (!it) return;
    it.style.gridColumn = '';
    it.querySelector('.prod-abrir').setAttribute('aria-expanded', 'false');
    it.querySelector('.prod-cta').textContent = 'Ver y pedir ▾';
    var d = it.querySelector('.prod-det'); d.hidden = true; d.innerHTML = '';
  }
  var gal = cat.querySelector('.galeria');
  function verFoto(b) {
    var g = b.closest('.galeria'); // la de arriba o la del producto abierto (10 dic)
    g.querySelector('.galeria-principal').innerHTML = foto(b.getAttribute('data-src'), grupo, 200, '', true);
    g.querySelectorAll('.galeria-mini').forEach(function (x) {
      var on = x === b;
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
      x.style.borderColor = on ? '#167E89' : '#C9D9DE';
    });
  }
  // Al abrir un producto con foto propia, la 2.ª miniatura pasa a ser la de su presentación y se muestra.
  function fotoDePresentacion(p) {
    var b = gal && p.foto ? gal.querySelector('.galeria-pres') : null;
    if (!b) return;
    b.setAttribute('data-src', p.foto);
    b.querySelector('img').src = BASE + p.foto;
    verFoto(b);
  }
  cat.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.galeria-mini') : null;
    if (b) verFoto(b);
    var vm = e.target.closest ? e.target.closest('.ver-mas') : null;
    if (vm) {
      var mas = cat.querySelector('.desc-mas'), ab = mas.hidden;
      mas.hidden = !ab; vm.textContent = ab ? 'Ver menos' : 'Ver más'; vm.setAttribute('aria-expanded', ab ? 'true' : 'false');
    }
  });
  var lista = document.getElementById('lista-productos');
  lista.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null;
    if (!t) return;
    var it = t.closest('.prod-item');
    if (!it) return;
    var p = sub.productos[parseInt(it.getAttribute('data-i'), 10)];
    if (t.closest('.prod-abrir')) {
      if (abierto === it) { cerrar(it); abierto = null; return; }
      cerrar(abierto);
      abierto = it;
      it.style.gridColumn = '1 / -1';
      it.querySelector('.prod-abrir').setAttribute('aria-expanded', 'true');
      it.querySelector('.prod-cta').textContent = 'Cerrar ▴';
      var d = it.querySelector('.prod-det'); d.innerHTML = detalle(p); d.hidden = false;
      if (!p.fotos) fotoDePresentacion(p);
      it.setAttribute('data-n', '1');
      if (it.scrollIntoView) it.scrollIntoView({ block: 'nearest' });
      return;
    }
    var n = parseInt(it.getAttribute('data-n'), 10) || 1;
    if (t.closest('.menos')) { if (n > 1) n--; }
    else if (t.closest('.mas')) { if (n < 99) n++; }
    else if (t.closest('.agregar')) {
      if (PEDIDO && PEDIDO.agregar(p.codigo, n)) {
        it.querySelector('.agregado').innerHTML = 'Agregado a tu pedido: ' + n + ' × ' + esc(p.nombre) + '. <a href="' + BASE + 'pedido.html" style="color: #167E89;">Ver pedido</a>';
        n = 1;
      }
    } else return;
    it.setAttribute('data-n', String(n));
    it.querySelector('.cant').textContent = n;
  });
})();
