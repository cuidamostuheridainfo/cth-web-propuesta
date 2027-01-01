/* PEDIDO DE PRODUCTOS (4 dic 2026)
   El visitante arma su pedido en productos.html y lo envía por WhatsApp desde pedido.html.
   - El pedido se guarda solo en el navegador de la persona (localStorage). La web no lo envía a ningún servidor.
   - Cada línea guarda el código del producto y la cantidad. El nombre y el precio se leen siempre de
     assets/productos.js: si CTH cambia un precio, el pedido lo toma.
   - La existencia no se muestra ni limita el pedido (Jenny, 4 dic): CTH confirma la disponibilidad por WhatsApp.
     Un producto sin precio se pide con «precio por consultar».
   - El mensaje de WhatsApp lleva producto, presentación, código, cantidad, precio y total, con el código WEB-PEDIDO.
     Sin nombre ni datos clínicos: el nombre y el teléfono llegan con el WhatsApp de la persona.
   Expone window.CTH_PEDIDO para el catálogo (productos-pagina.js). */
(function () {
  'use strict';

  var CLAVE = 'cth-pedido';
  var WA = 'https://wa.me/584166181760?text=';
  var CODIGO = 'WEB-PEDIDO';
  var memoria = [];

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function usd(n) {
    var s = n.toFixed(2).split('.');
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return 'USD ' + s[0] + ',' + s[1];
  }

  // Índice por código: nombre completo, presentación, precio y página de su producto.
  var INDICE = {};
  ((window.CTH_CATALOGO || {}).marcas || []).forEach(function (m) {
    (m.familias || []).forEach(function (f) {
      var una = (f.subfamilias || []).length === 1;
      (f.subfamilias || []).forEach(function (s) {
        var grupo = s.titulo || (f.nombre + (una ? '' : ' ' + s.nombre));
        (s.productos || []).forEach(function (x) {
          INDICE[x.codigo] = {
            codigo: x.codigo, grupo: grupo, presentacion: x.nombre, precio: x.precio,
            enlace: 'products/' + encodeURIComponent(s.ruta) + '.html'
          };
        });
      });
    });
  });

  // ---------- Guardado (solo en este navegador) ----------
  function leer() {
    try {
      var v = JSON.parse(window.localStorage.getItem(CLAVE) || '[]');
      if (Object.prototype.toString.call(v) === '[object Array]') return v;
    } catch (e) { /* sin almacenamiento: se usa la memoria de la página */ }
    return memoria;
  }
  function guardar(lista) {
    memoria = lista;
    try { window.localStorage.setItem(CLAVE, JSON.stringify(lista)); } catch (e) { /* queda en memoria */ }
    pintarBarra();
    try { window.dispatchEvent(new Event('cth-pedido')); } catch (e) { /* navegadores viejos: se actualiza al cambiar de página */ }
  }
  // Líneas válidas: el código existe en assets/productos.js y la cantidad es un entero de 1 a 99.
  function lineas() {
    var out = [];
    leer().forEach(function (l) {
      var x = l && INDICE[l.c];
      var n = parseInt(l && l.n, 10);
      if (x && n > 0) out.push({ x: x, n: Math.min(n, 99) });
    });
    return out;
  }
  function agregar(cod, n) {
    if (!INDICE[cod]) return false;
    var lista = leer().filter(function (l) { return l && INDICE[l.c]; }), hallado = false;
    lista.forEach(function (l) {
      if (l.c === cod) { l.n = Math.min((parseInt(l.n, 10) || 0) + n, 99); hallado = true; }
    });
    if (!hallado) lista.push({ c: cod, n: Math.min(n, 99) });
    guardar(lista);
    return true;
  }
  function cambiar(cod, n) {
    var lista = leer().filter(function (l) { return l && INDICE[l.c] && (l.c !== cod || n > 0); });
    lista.forEach(function (l) { if (l.c === cod) l.n = Math.min(n, 99); });
    guardar(lista);
  }
  function resumen() {
    var ls = lineas(), r = { unidades: 0, total: 0, consultar: 0, lineas: ls };
    ls.forEach(function (l) {
      r.unidades += l.n;
      if (l.x.precio == null) r.consultar++;
      else r.total += Math.round(l.x.precio * 100) * l.n;
    });
    r.total = r.total / 100;
    return r;
  }

  // ---------- Barra «Ver tu pedido» (catálogo) ----------
  var barra = null;
  function pintarBarra() {
    if (document.getElementById('pedido')) return; // en pedido.html no hace falta
    var r = resumen();
    if (!barra) {
      barra = document.createElement('a');
      var c = document.getElementById('catalogo');
      barra.href = ((c && c.getAttribute('data-base')) || '') + 'pedido.html'; // en products/ sube un nivel
      barra.id = 'barra-pedido';
      barra.setAttribute('style', 'position: fixed; left: 16px; bottom: 24px; z-index: 49; max-width: calc(100% - 118px); box-sizing: border-box; display: none; align-items: center; gap: 12px; min-height: 62px; padding: 8px 20px 8px 10px; border-radius: 999px; background: #013451; color: #FFFFFF; text-decoration: none; font-family: Roboto, Arial, sans-serif; box-shadow: 0 8px 22px rgba(1,52,81,.28);');
      document.body.appendChild(barra);
    }
    if (!r.unidades) { barra.style.display = 'none'; return; }
    var precio = r.total ? usd(r.total) + (r.consultar ? ' + por consultar' : '') : 'Precio por consultar';
    barra.innerHTML =
      '<span aria-hidden="true" style="flex: none; width: 44px; height: 44px; border-radius: 999px; background: #84B953; color: #013451; display: flex; align-items: center; justify-content: center;">' +
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h15l-1.5 9h-12z"></path><path d="M6 6L5 3H2"></path><circle cx="9" cy="20" r="1.4"></circle><circle cx="18" cy="20" r="1.4"></circle></svg></span>' +
      '<span style="display: flex; flex-direction: column; min-width: 0;">' +
        '<span style="font-size: 15px; font-weight: 700;">Ver tu pedido (' + r.unidades + ')</span>' +
        '<span style="font-size: 13px; color: #D4E7EE; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">' + esc(precio) + '</span>' +
      '</span>';
    barra.setAttribute('aria-label', 'Ver tu pedido: ' + r.unidades + (r.unidades === 1 ? ' unidad' : ' unidades'));
    barra.style.display = 'flex';
  }

  // ---------- Página del pedido (pedido.html) ----------
  function mensaje(r) {
    var t = 'Hola, quiero hacer este pedido:\n';
    r.lineas.forEach(function (l, k) {
      t += '\n' + (k + 1) + ') ' + l.x.grupo + ' · ' + l.x.presentacion + ' (cód. ' + l.x.codigo + ')\n   ' + l.n + ' × ' +
        (l.x.precio == null ? 'precio por consultar' : usd(l.x.precio) + ' = ' + usd(Math.round(l.x.precio * 100) * l.n / 100));
    });
    if (r.total) t += '\n\nTotal: ' + usd(r.total);
    if (r.consultar) t += (r.total ? '\nMás ' : '\n\n') + r.consultar + (r.consultar === 1 ? ' producto' : ' productos') + ' con precio por consultar';
    t += '\n\nQuiero confirmar la disponibilidad, el pago y la entrega.';
    return WA + encodeURIComponent(t + '\n\n(' + CODIGO + ')');
  }

  var pag = document.getElementById('pedido');
  function pintarPedido() {
    var r = resumen();
    if (!r.lineas.length) {
      pag.innerHTML =
        '<div style="display: flex; flex-direction: column; gap: 14px; align-items: flex-start; padding: 8px 0 24px;">' +
          '<p style="margin: 0; font-size: 20px; font-weight: 700; color: #013451;">Tu pedido está vacío</p>' +
          '<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #514C4C;">En Productos, abre el producto que necesitas, elige la cantidad y agrégalo a tu pedido.</p>' +
          '<a href="productos.html" style="display: inline-flex; align-items: center; min-height: 52px; padding: 0 24px; border-radius: 999px; background: #84B953; color: #013451; font-weight: 700; font-size: 17px; text-decoration: none;">Ver productos</a>' +
        '</div>';
      return;
    }
    var btnCant = 'width: 40px; height: 40px; border-radius: 999px; border: 1px solid #C9D9DE; background: #FFFFFF; color: #013451; font-size: 20px; font-family: Roboto, Arial, sans-serif; cursor: pointer; display: flex; align-items: center; justify-content: center;';
    var filas = r.lineas.map(function (l, i) {
      var sub = l.x.precio == null ? '<span style="color: #514C4C;">Precio por consultar</span>'
        : '<span style="font-size: 13px; color: #514C4C;">' + usd(l.x.precio) + ' c/u</span><span style="font-weight: 700; color: #013451;">' + usd(Math.round(l.x.precio * 100) * l.n / 100) + '</span>';
      return '<li style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 20px; padding: 18px 0; border-bottom: 1px solid #E3ECEF;">' +
        '<div style="flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 4px;">' +
          '<a href="' + l.x.enlace + '" style="font-size: 17px; font-weight: 700; color: #013451; text-decoration: none;">' + esc(l.x.grupo) + '</a>' +
          '<span style="font-size: 15px; color: #514C4C;">' + esc(l.x.presentacion) + ' · cód. ' + esc(l.x.codigo) + '</span>' +
          '<button type="button" data-quitar="' + i + '" style="align-self: flex-start; border: 0; background: none; padding: 4px 0; color: #167E89; font-size: 14px; font-weight: 700; font-family: Roboto, Arial, sans-serif; text-decoration: underline; cursor: pointer;">Quitar</button>' +
        '</div>' +
        '<div style="flex: 1 1 260px; display: flex; align-items: center; justify-content: space-between; gap: 20px;">' +
          '<div role="group" aria-label="Cantidad de ' + esc(l.x.grupo + ' ' + l.x.presentacion) + '" style="display: flex; align-items: center; gap: 10px;">' +
            '<button type="button" data-menos="' + i + '" aria-label="Quitar una unidad" style="' + btnCant + '">−</button>' +
            '<span style="min-width: 24px; text-align: center; font-size: 17px; font-weight: 700; color: #013451;">' + l.n + '</span>' +
            '<button type="button" data-mas="' + i + '" aria-label="Agregar una unidad" style="' + btnCant + '"' + (l.n >= 99 ? ' disabled' : '') + '>+</button>' +
          '</div>' +
          '<div style="min-width: 112px; display: flex; flex-direction: column; align-items: flex-end; gap: 2px; font-size: 16px;">' + sub + '</div>' +
        '</div>' +
      '</li>';
    }).join('');
    var nota = r.consultar ? (r.consultar === 1 ? 'Un producto tiene precio por consultar: te lo confirmamos por WhatsApp.' : r.consultar + ' productos tienen precio por consultar: te los confirmamos por WhatsApp.') : '';
    pag.innerHTML =
      '<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #E3ECEF;">' + filas + '</ul>' +
      '<div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-end; padding: 20px 0 4px; text-align: right;">' +
        '<p style="margin: 0; font-size: 22px; font-weight: 700; color: #013451;">Total: ' + (r.total ? usd(r.total) : 'por consultar') + '</p>' +
        (nota ? '<p style="margin: 0; font-size: 15px; line-height: 1.5; color: #514C4C;">' + nota + '</p>' : '') +
        '<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #514C4C;">Precios en dólares, por unidad. La disponibilidad, el pago y la entrega se confirman por WhatsApp.</p>' +
      '</div>' +
      '<div style="display: flex; flex-wrap: wrap; gap: 14px 20px; align-items: center; justify-content: flex-end; padding-top: 12px;">' +
        '<button type="button" id="vaciar" style="border: 0; background: none; padding: 8px 0; color: #514C4C; font-size: 15px; font-family: Roboto, Arial, sans-serif; text-decoration: underline; cursor: pointer;">Vaciar pedido</button>' +
        '<a href="productos.html" style="font-size: 16px; font-weight: 700; color: #167E89;">Seguir viendo productos</a>' +
        '<a href="' + mensaje(r) + '" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 0 28px; border-radius: 999px; background: #84B953; color: #013451; font-weight: 700; font-size: 17px; text-decoration: none;">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 20.5l1.6-5.3A8.4 8.4 0 1 1 21 11.5z"></path></svg>Enviar pedido por WhatsApp</a>' +
      '</div>';
  }
  if (pag) {
    pag.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (!b) return;
      if (b.id === 'vaciar') { guardar([]); pintarPedido(); return; }
      var i = b.getAttribute('data-mas') || b.getAttribute('data-menos') || b.getAttribute('data-quitar');
      var l = lineas()[parseInt(i, 10)];
      if (!l) return;
      var n = b.hasAttribute('data-quitar') ? 0 : l.n + (b.hasAttribute('data-mas') ? 1 : -1);
      cambiar(l.x.codigo, n);
      pintarPedido();
    });
    pintarPedido();
  }
  // Si la persona cambia el pedido en otra pestaña, esta se pone al día.
  window.addEventListener('storage', function (e) {
    if (e.key !== CLAVE) return;
    if (pag) pintarPedido();
    pintarBarra();
  });
  pintarBarra();

  window.CTH_PEDIDO = { agregar: agregar, usd: usd };
})();
