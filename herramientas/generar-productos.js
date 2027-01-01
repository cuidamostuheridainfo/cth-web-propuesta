/* GENERADOR DE LAS PÁGINAS DE PRODUCTO (1 ene 2027)
   Crea products/<ruta>.html, una por subfamilia de assets/productos.js (19). Se usa así, desde la raíz del repositorio:
       node herramientas/generar-productos.js            → escribe las páginas
       node herramientas/generar-productos.js --revisar  → solo dice si alguna quedó desactualizada
   Correrlo cada vez que cambien assets/productos.js (precios, textos, fotos) o la cabecera, el menú o el pie de
   productos.html, que es la plantilla. Las páginas de products/ no se editan a mano.
   La dirección de cada producto (campo ruta) es la que Google ya conoce: no se cambia sin una redirección 301.
   Al publicar en cuidamostuherida.com: PUBLICADA = true (quita «noindex», agrega la dirección canónica y el título final). */
'use strict';
var PUBLICADA = false;
var SITIO = 'https://cuidamostuherida.com/';

var fs = require('fs'), path = require('path');
var RAIZ = path.join(__dirname, '..');
global.window = {};
require(path.join(RAIZ, 'assets/productos.js'));

function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function usd(n) { var s = n.toFixed(2).split('.'); return 'USD ' + s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + s[1]; }
function limpio(t) { return t.replace(/^[#*!]\s+/gm, '').replace(/\s*\n\s*/g, ' ').trim(); }
function corto(t, n) { return t.length <= n ? t : t.slice(0, n).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '') + '…'; }

// Plantilla: productos.html, con las rutas un nivel más arriba.
var plantilla = fs.readFileSync(path.join(RAIZ, 'productos.html'), 'utf8').replace(/\r\n/g, '\n');
var corte1 = plantilla.indexOf('<!-- CATÁLOGO DE PRODUCTOS'), corte2 = plantilla.indexOf('<!-- FOOTER -->');
if (corte1 < 0 || corte2 < 0) throw new Error('No encuentro las marcas de la plantilla en productos.html');
function subir(h) { return h.replace(/\b(href|src)="(?!https?:|#|mailto:|tel:|\/|data:)/g, '$1="../'); }
var antes = subir(plantilla.slice(0, corte1)), despues = subir(plantilla.slice(corte2));

// El mismo texto que arma assets/productos-pagina.js, completo y sin botones: lo lee Google y se ve si no carga el JavaScript.
function descripcion(t) {
  var h = '', lista = false;
  (t || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l) {
    var punto = /^\*\s+/.test(l);
    if (punto && !lista) h += '<ul>\n';
    if (!punto && lista) h += '</ul>\n';
    lista = punto;
    if (punto) h += '<li>' + esc(l.slice(2)) + '</li>\n';
    else if (/^#\s+/.test(l)) h += '<h2 style="font-size: 18px;">' + esc(l.slice(2)) + '</h2>\n';
    else h += '<p>' + esc(l.replace(/^!\s+/, '')) + '</p>\n';
  });
  return h + (lista ? '</ul>\n' : '');
}

var vistas = {}, cambios = 0, total = 0, revisar = process.argv.indexOf('--revisar') > 0;
window.CTH_CATALOGO.marcas.forEach(function (m) {
  m.familias.forEach(function (f) {
    f.subfamilias.forEach(function (s) {
      if (!s.ruta || vistas[s.ruta]) throw new Error('Ruta vacía o repetida: ' + f.id + '/' + s.id);
      vistas[s.ruta] = 1;
      var nombre = s.titulo || (f.nombre + (f.subfamilias.length === 1 ? '' : ' ' + s.nombre));
      var dir = SITIO + 'products/' + encodeURIComponent(s.ruta);
      var precios = s.productos.map(function (p) { return p.precio; }).filter(function (p) { return p != null; });
      var fotos = [s.foto].concat(s.fotos || []).filter(Boolean);
      var primera = limpio(s.descripcion || '').length ? s.descripcion.split('\n')[0] : '';
      var resumen = corto(nombre + '. ' + primera, 155);
      var datos = [{
        '@context': 'https://schema.org', '@type': 'Product', name: nombre, url: dir,
        description: limpio(s.descripcion || ''), image: fotos.map(function (x) { return SITIO + x; }),
        brand: { '@type': 'Brand', name: m.nombre }
      }, {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO },
          { '@type': 'ListItem', position: 2, name: 'Productos', item: SITIO + 'productos' },
          { '@type': 'ListItem', position: 3, name: nombre, item: dir }
        ]
      }];
      // Solo el precio, que es lo que la página muestra. La disponibilidad no se declara: CTH la confirma por WhatsApp.
      if (precios.length) datos[0].offers = {
        '@type': 'AggregateOffer', priceCurrency: 'USD', offerCount: precios.length,
        lowPrice: Math.min.apply(null, precios).toFixed(2), highPrice: Math.max.apply(null, precios).toFixed(2)
      };
      var cab = antes
        .replace(/<title>[^<]*<\/title>/, function () {
          return '<title>' + esc(nombre) + (PUBLICADA ? ' | Cuidamos Tu Herida' : ' · Productos · CTH · Propuesta para revisión') + '</title>\n' +
            '<meta name="description" content="' + esc(resumen) + '">\n' +
            (PUBLICADA ? '<link rel="canonical" href="' + dir + '">\n' : '') +
            datos.map(function (d) { return '<script type="application/ld+json">' + JSON.stringify(d).replace(/</g, '\\u003c') + '</script>'; }).join('\n');
        });
      if (PUBLICADA) cab = cab.replace(/<meta name="robots"[^>]*>\n/, '');
      var html = cab +
        '<!-- PÁGINA DE PRODUCTO. La crea herramientas/generar-productos.js con assets/productos.js: no se edita a mano. -->\n' +
        '<span id="inicio"></span>\n<section aria-label="Producto" style="background: #FFFFFF;">\n' +
        '<div style="max-width: 1200px; margin: 0 auto; padding: 32px 24px 72px; display: flex; flex-direction: column; gap: 20px;">\n' +
        '<div id="catalogo" data-base="../" data-m="' + m.id + '" data-f="' + f.id + '" data-s="' + s.id + '" style="display: flex; flex-direction: column; gap: 28px;">\n' +
        '<div>\n<h1>' + esc(nombre) + '</h1>\n' + (s.subtitulo ? '<p>' + esc(s.subtitulo) + '</p>\n' : '') +
        (s.foto ? '<img src="../' + esc(s.foto) + '" alt="' + esc(nombre) + '" style="max-width: 200px; height: auto;">\n' : '') +
        descripcion(s.descripcion) + '<ul>\n' +
        s.productos.map(function (p) { return '<li>' + esc(p.nombre) + ' (código ' + esc(p.codigo) + '): ' + (p.precio != null ? usd(p.precio) + ' por unidad' : 'consultar precio') + '</li>\n'; }).join('') +
        '</ul>\n</div>\n</div>\n' +
        '<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #514C4C;">Precios por unidad en dólares. Envías tu pedido por WhatsApp y te confirmamos la disponibilidad, el pago y la entrega.</p>\n' +
        '</div>\n</section>\n\n' + despues;
      var arch = path.join(RAIZ, 'products', s.ruta + '.html');
      var viejo = fs.existsSync(arch) ? fs.readFileSync(arch, 'utf8').replace(/\r\n/g, '\n') : '';
      total++;
      if (viejo !== html) { cambios++; if (revisar) console.log('Desactualizada: ' + s.ruta); else fs.writeFileSync(arch, html); }
    });
  });
});
console.log(total + ' páginas; ' + cambios + (revisar ? ' desactualizadas' : ' escritas'));
if (revisar && cambios) process.exitCode = 1;
