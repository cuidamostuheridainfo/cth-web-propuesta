/* Catálogo y ficha de producto (19 nov 2026; precios y pedido desde el 4 dic 2026).
   Lee los datos de assets/productos.js. En productos.html arma la lista (#catalogo);
   en producto.html arma la ficha (#ficha) del producto que indica ?p=<id>.
   La ficha muestra cada presentación con su precio por unidad y su existencia, y la agrega al pedido
   (assets/pedido.js), que se envía por WhatsApp desde pedido.html. La web no cobra.
   «Consulta con un especialista» abre WhatsApp con el código WEB-PRODUCTOS. */
(function () {
  'use strict';

  var WA = 'https://wa.me/584166181760?text=';
  var CODIGO = 'WEB-PRODUCTOS';
  var DATOS = window.CTH_PRODUCTOS || [];
  var PEDIDO = window.CTH_PEDIDO;

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function wa(texto) {
    return WA + encodeURIComponent(texto + ' (' + CODIGO + ')');
  }
  function usd(n) {
    if (PEDIDO) return PEDIDO.usd(n);
    return 'USD ' + n.toFixed(2).replace('.', ',');
  }
  var TIPO_PEND = '[Tipo de producto según la ficha del fabricante]';
  var ESTADO = {
    disponible: { t: 'Disponible', bg: '#E6F2DA', c: '#2E5A10' },
    baja: { t: 'Pocas unidades', bg: '#FFF1D6', c: '#7A4B00' },
    pedido: { t: 'Bajo pedido', bg: '#E1F0F4', c: '#0D5F68' },
    agotado: { t: 'Agotado', bg: '#F5E3E3', c: '#8A1F1F' }
  };
  function insignia(ex) {
    var e = ESTADO[ex] || ESTADO.disponible;
    return '<span style="display: inline-flex; align-items: center; min-height: 28px; padding: 0 12px; border-radius: 999px; background: ' + e.bg + '; color: ' + e.c + '; font-size: 14px; font-weight: 700;">' + e.t + '</span>';
  }
  // Precio más bajo entre las presentaciones que se pueden pedir y tienen precio.
  function desde(p) {
    var min = null;
    (p.presentaciones || []).forEach(function (x) {
      if (x.existencia !== 'agotado' && x.precio != null && (min === null || x.precio < min)) min = x.precio;
    });
    return min;
  }
  function foto(p, alto) {
    var base = 'border-radius: 20px; background: #EEF4F5; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; text-align: center; padding: 24px; box-sizing: border-box; font-size: 14px; color: #013451; min-height: ' + alto + 'px;';
    if (p.foto) return '<div style="' + base + ' padding: 0; overflow: hidden;"><img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '" style="width: 100%; height: 100%; object-fit: contain; display: block;"></div>';
    return '<div style="' + base + '"><span aria-hidden="true" style="width: 68px; height: 68px; border-radius: 16px; border: 1px solid #C9D9DE; background: #FFFFFF; display: flex; align-items: center; justify-content: center;">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#167E89" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M21 17l-5-5-9 8"></path></svg></span>' +
      '[Fotografía oficial del producto]</div>';
  }

  // ---------- Catálogo ----------
  // Agrupado por marca y, dentro de ella, por línea (4 dic): Covalon › CovaWound™, ColActive® PLUS…; Platsul.
  function tarjeta(p) {
      var min = desde(p);
      var n = (p.presentaciones || []).length;
      var precio = min !== null ? 'Desde ' + usd(min) : 'Consultar precio';
      return '<a href="producto.html?p=' + encodeURIComponent(p.id) + '" class="prod-card" style="display: flex; flex-direction: column; gap: 14px; padding: 16px; border-radius: 18px; border: 1px solid #C9D9DE; background: #FFFFFF; color: #013451; text-decoration: none;">' +
        foto(p, 170) +
        '<span style="display: flex; flex-direction: column; gap: 6px; padding: 0 6px 6px; flex: 1;">' +
          '<span style="font-size: 20px; font-weight: 700;">' + esc(p.nombre) + '</span>' +
          '<span style="font-size: 15px; line-height: 1.5; color: #514C4C;">' + esc(p.tipo || TIPO_PEND) + (n ? ' · ' + n + (n === 1 ? ' presentación' : ' presentaciones') : '') + '</span>' +
          '<span style="font-size: 17px; font-weight: 700; color: #013451; margin-top: auto; padding-top: 6px;">' + esc(precio) + '</span>' +
          '<span style="font-size: 15px; font-weight: 700; color: #167E89;">Ver y pedir →</span>' +
        '</span></a>';
  }
  var cat = document.getElementById('catalogo');
  if (cat) {
    var marcas = [], porMarca = {};
    DATOS.forEach(function (p) {
      if (!porMarca[p.marca]) { porMarca[p.marca] = { lineas: [], porLinea: {} }; marcas.push(p.marca); }
      var m = porMarca[p.marca], l = p.linea || p.marca;
      if (!m.porLinea[l]) { m.porLinea[l] = []; m.lineas.push(l); }
      m.porLinea[l].push(p);
    });
    cat.innerHTML = marcas.map(function (mk) {
      var m = porMarca[mk];
      return '<section aria-label="' + esc(mk) + '" style="display: flex; flex-direction: column; gap: 22px;">' +
        '<h2 style="margin: 0; padding-bottom: 10px; border-bottom: 2px solid #013451; font-size: 28px; font-weight: 700; color: #013451;">' + esc(mk) + '</h2>' +
        m.lineas.map(function (l) {
          var solo = m.lineas.length === 1 && l === mk;
          return '<div style="display: flex; flex-direction: column; gap: 14px;">' +
            (solo ? '' : '<h3 style="margin: 0; font-size: 20px; font-weight: 700; color: #167E89;">' + esc(l) + '</h3>') +
            '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px;">' + m.porLinea[l].map(tarjeta).join('') + '</div>' +
          '</div>';
        }).join('') +
      '</section>';
    }).join('');
  }

  // ---------- Ficha ----------
  var ficha = document.getElementById('ficha');
  if (!ficha) return;
  var id = '';
  try { id = new URLSearchParams(window.location.search).get('p') || ''; } catch (e) { id = ''; }
  var p = null;
  for (var i = 0; i < DATOS.length; i++) if (DATOS[i].id === id) p = DATOS[i];

  if (!p) {
    ficha.innerHTML = '<div style="max-width: 1200px; margin: 0 auto; padding: 64px 24px; display: flex; flex-direction: column; gap: 16px; align-items: flex-start;">' +
      '<h1 style="margin: 0; font-size: 32px; color: #013451;">No encontramos este producto</h1>' +
      '<a href="productos.html" style="font-size: 17px; font-weight: 700; color: #167E89;">Ver todos los productos →</a></div>';
    return;
  }

  document.title = p.nombre + ' · Productos · CTH · Propuesta para revisión';
  var pres = p.presentaciones || [];
  var desc = p.descripcion ? esc(p.descripcion) : '[Descripción según la ficha del fabricante]';
  var primera = -1;
  for (var k = 0; k < pres.length; k++) if (pres[k].existencia !== 'agotado') { primera = k; break; }
  var opciones = pres.length
    ? pres.map(function (x, j) {
        var et = x.nombre + ' · ' + (x.precio != null ? usd(x.precio) : 'consultar precio') + (x.existencia === 'agotado' ? ' (agotado)' : '');
        return '<option value="' + j + '"' + (x.existencia === 'agotado' ? ' disabled' : '') + (j === primera ? ' selected' : '') + '>' + esc(et) + '</option>';
      }).join('')
    : '<option value="" disabled selected>[Presentaciones por confirmar con CTH]</option>';
  var aporta = p.aporta.length ? p.aporta : [
    { t: '[Función 1]', d: '[Según la ficha del fabricante]' },
    { t: '[Función 2]', d: '[Según la ficha del fabricante]' },
    { t: '[Función 3]', d: '[Según la ficha del fabricante]' }
  ];
  var btn = 'display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 0 24px; border-radius: 999px; font-weight: 700; font-size: 17px; text-decoration: none; box-sizing: border-box; width: 100%; font-family: Roboto, Arial, sans-serif; cursor: pointer;';
  var btnCant = 'width: 44px; height: 44px; border-radius: 999px; border: 1px solid #C9D9DE; background: #FFFFFF; color: #013451; font-size: 22px; font-family: Roboto, Arial, sans-serif; cursor: pointer; display: flex; align-items: center; justify-content: center;';
  var icoChat = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 20.5l1.6-5.3A8.4 8.4 0 1 1 21 11.5z"></path></svg>';
  var icoCarro = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z"></path><path d="M6 6L5 3H2"></path><circle cx="9" cy="20" r="1.4"></circle><circle cx="18" cy="20" r="1.4"></circle></svg>';

  ficha.innerHTML =
    '<div style="border-bottom: 1px solid #E3ECEF;"><nav aria-label="Ruta" style="max-width: 1200px; margin: 0 auto; padding: 16px 24px; font-size: 14px; color: #514C4C;">' +
      '<a href="index.html" style="color: #167E89;">CTH</a> / <a href="productos.html" style="color: #167E89;">Productos</a> / ' + esc(p.marca) + (p.linea && p.linea !== p.marca ? ' / ' + esc(p.linea) : '') + ' / <span aria-current="page">' + esc(p.nombre) + '</span></nav></div>' +
    '<section style="max-width: 1200px; margin: 0 auto; padding: 32px 24px 40px; display: flex; flex-wrap: wrap; gap: 32px 48px; align-items: flex-start;">' +
      '<div style="flex: 1 1 280px; max-width: 460px; min-width: 0;">' + foto(p, 320) + '</div>' +
      '<div style="flex: 1 1 360px; min-width: 0; display: flex; flex-direction: column; gap: 14px;">' +
        '<p style="margin: 0; font-size: 13px; font-weight: 700; color: #167E89; text-transform: uppercase; letter-spacing: 0.12em;">' + esc(p.marca + (p.linea && p.linea !== p.marca ? ' · ' + p.linea : '')) + '</p>' +
        '<h1 style="margin: 0; font-size: 36px; line-height: 1.15; font-weight: 700; color: #013451;">' + esc(p.nombre) + '</h1>' +
        '<p style="margin: 0; font-size: 19px; color: #013451;">' + esc(p.tipo || TIPO_PEND) + '</p>' +
        '<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #514C4C;">' + desc + '</p>' +
        '<label style="display: flex; flex-direction: column; gap: 8px; font-size: 15px; font-weight: 700; color: #013451; margin-top: 6px;">Presentación' +
          '<select id="presentacion" style="min-height: 50px; max-width: 100%; padding: 0 14px; border-radius: 12px; border: 1px solid #C9D9DE; font-family: Roboto, Arial, sans-serif; font-size: 16px; color: #013451; background: #FFFFFF;">' + opciones + '</select></label>' +
        '<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 20px;">' +
          '<div style="display: flex; flex-direction: column; gap: 6px;">' +
            '<p id="precio" style="margin: 0; font-size: 26px; font-weight: 700; color: #013451;"></p>' +
            '<div id="estado"></div>' +
          '</div>' +
          '<div role="group" aria-label="Cantidad" style="display: flex; align-items: center; gap: 12px;">' +
            '<button type="button" id="menos" aria-label="Quitar una unidad" style="' + btnCant + '">−</button>' +
            '<span id="cantidad" aria-live="polite" style="min-width: 28px; text-align: center; font-size: 20px; font-weight: 700; color: #013451;">1</span>' +
            '<button type="button" id="mas" aria-label="Agregar una unidad" style="' + btnCant + '">+</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" id="btn-agregar" style="' + btn + ' border: 0; background: #84B953; color: #013451;">' + icoCarro + 'Agregar al pedido</button>' +
        '<p id="agregado" role="status" style="margin: 0; min-height: 22px; font-size: 15px; font-weight: 700; color: #2E5A10;"></p>' +
        '<a id="btn-especialista" target="_blank" rel="noopener" style="' + btn + ' background: #FFFFFF; color: #167E89; border: 2px solid #167E89;">' + icoChat + 'Consulta con un especialista</a>' +
        '<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #514C4C;">Precio por unidad en dólares. Envías tu pedido por WhatsApp y te confirmamos la disponibilidad, el pago y la entrega. ¿No sabes cuál elegir? El especialista puede orientarte.</p>' +
      '</div>' +
    '</section>' +
    '<section style="border-top: 1px solid #E3ECEF;"><div style="max-width: 1200px; margin: 0 auto; padding: 32px 24px 48px; display: flex; flex-direction: column; gap: 22px;">' +
      '<h2 style="margin: 0; font-size: 26px; font-weight: 700; color: #013451;">Qué aporta esta tecnología</h2>' +
      '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px 32px;">' +
        aporta.map(function (a) {
          return '<div style="display: flex; flex-direction: column; gap: 6px;"><h3 style="margin: 0; font-size: 17px; font-weight: 700; color: #013451;">' + esc(a.t) + '</h3>' +
            '<p style="margin: 0; font-size: 15px; line-height: 1.55; color: #514C4C;">' + esc(a.d) + '</p></div>';
        }).join('') +
      '</div>' +
      '<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 24px; padding-top: 22px; border-top: 1px solid #E3ECEF; font-size: 15px;">' +
        (p.ficha
          ? '<a href="' + esc(p.ficha) + '" target="_blank" rel="noopener" style="font-weight: 700; color: #167E89;">Ver la ficha técnica del fabricante ↗</a>'
          : '<span style="color: #514C4C;">[Ficha técnica del fabricante, por enviar]</span>') +
        '<a href="productos.html" style="font-weight: 700; color: #167E89;">← Ver todos los productos</a>' +
      '</div>' +
    '</div></section>';

  var sel = document.getElementById('presentacion');
  var elPrecio = document.getElementById('precio');
  var elEstado = document.getElementById('estado');
  var elCant = document.getElementById('cantidad');
  var bMenos = document.getElementById('menos');
  var bMas = document.getElementById('mas');
  var bAgregar = document.getElementById('btn-agregar');
  var elAgregado = document.getElementById('agregado');
  var bEsp = document.getElementById('btn-especialista');
  var cant = 1;

  function elegida() {
    var j = parseInt(sel.value, 10);
    return isNaN(j) ? null : pres[j];
  }
  function actualizar() {
    var x = elegida();
    var puede = !!(x && x.existencia !== 'agotado' && PEDIDO);
    elPrecio.textContent = !x ? 'Sin presentaciones disponibles' : (x.precio != null ? usd(x.precio) + ' c/u' : 'Consultar precio');
    elEstado.innerHTML = x ? insignia(x.existencia) : insignia('agotado');
    elCant.textContent = cant;
    bMenos.disabled = !puede || cant <= 1;
    bMas.disabled = !puede || cant >= 99;
    bAgregar.disabled = !puede;
    bAgregar.style.opacity = puede ? '1' : '0.5';
    bAgregar.style.cursor = puede ? 'pointer' : 'not-allowed';
    bEsp.href = wa('Hola, quiero consultar con un especialista sobre ' + p.nombre + (x ? ', presentación ' + x.nombre : ''));
  }
  sel.addEventListener('change', function () { cant = 1; elAgregado.textContent = ''; actualizar(); });
  bMenos.addEventListener('click', function () { if (cant > 1) cant--; actualizar(); });
  bMas.addEventListener('click', function () { if (cant < 99) cant++; actualizar(); });
  bAgregar.addEventListener('click', function () {
    var x = elegida();
    if (!x || !PEDIDO) return;
    if (PEDIDO.agregar(p.id, x.codigo, cant)) {
      elAgregado.innerHTML = 'Agregado a tu pedido: ' + cant + ' × ' + esc(x.nombre) + '. <a href="pedido.html" style="color: #167E89;">Ver pedido</a>';
      cant = 1;
      actualizar();
    }
  });
  actualizar();
})();
