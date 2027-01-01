/* GENERADOR DE LAS REDIRECCIONES (1 ene 2027)
   Crea docs/preparado-migracion/_redirects (formato de Cloudflare Pages) con docs/seo/inventario-shopify.tsv:
       node herramientas/generar-redirecciones.js
   Un cambio de destino se hace en el inventario y se vuelve a correr. Revisa que cada destino exista y que no haya cadenas.
   Cloudflare Pages no tiene código 410 en _redirects: las direcciones marcadas 410 no llevan regla y responden 404 con 404.html. */
'use strict';
var fs = require('fs'), path = require('path');
var R = path.join(__dirname, '..'), B = '/blogs/aprenda-mas';
var filas = fs.readFileSync(path.join(R, 'docs/seo/inventario-shopify.tsv'), 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(function (l) {
  var c = l.split('\t'); return { tipo: c[0], de: c[1], accion: c[3], a: c[4] };
});
// Direcciones viejas que Google tuvo (Search Console, 16 meses) y no están en el mapa del sitio.
var EXTRA = [
  ['/products/covalon-covawound-aposito-1', '/productos?m=covalon&f=covawound'],
  ['/products/platsul-a%C2%AE-crema-de-application-topica-dermica', '/products/platsul-a%C2%AE-crema-de-aplicacion-topica-dermica'],
  [B + '/diferencia-entre-aposito-gasa', B + '/diferencia-entre-aposito-y-gasa'],
  [B + '/diferencia-en-tre-aposito-gasa', B + '/diferencia-entre-aposito-y-gasa'],
  [B + '/diferencia-en-tre-aposito-y-gasa', B + '/diferencia-entre-aposito-y-gasa'],
  [B + '/diferencia-mejor-aposito-gasa', B + '/diferencia-entre-aposito-y-gasa']
];
// Redirecciones que ya tenía Shopify (53, leídas del administrador el 1 ene 2027): docs/seo/redirecciones-shopify.tsv.
// Muchas van en cadena; aquí cada una lleva directo a la página final. Las que terminan en un producto retirado responden 404.
var YA = {}, INV = {};
filas.forEach(function (f) { INV[f.de] = f; });
fs.readFileSync(path.join(R, 'docs/seo/redirecciones-shopify.tsv'), 'utf8').split(/\r?\n/).slice(1).filter(Boolean).forEach(function (l) { var c = l.split('\t'); YA[c[0]] = c[1]; });
// En Shopify, estas cinco terminan en el apósito equivocado (con plata en lugar de sin plata, o al revés): aquí van según su nombre.
var AG = '/products/covalon-covawound-aposito-alginato-calcio-plata', SIN = '/products/covalon-covawound-aposito-alginato-calcio';
YA['/products/covawound-alginate-aposito'] = SIN;
YA['/products/copia-de-covawound%E2%84%A2-alginate-aposito-de-alginato-de-calcio'] = SIN;
YA['/products/covawound-aposito-con-plata'] = AG;
YA['/products/aposito-de-alginato-de-calcio-con-plata-covawound-alginate-ag'] = AG;
YA['/products/colactive%C2%AE-plus-ag-aposito-de-matriz-de-colageno-y-alginato'] = '/products/covalon-colactive-ag-aposito-alginato-plata';
var VIEJAS = [], sinDestino = 0;
Object.keys(YA).forEach(function (de) {
  var a = YA[de], n = 0;
  while (YA[a] && n++ < 10) a = YA[a];
  var f = INV[a];
  if (f && f.accion === '410') { sinDestino++; return; }
  if (f && f.accion === '301') a = f.a;
  VIEJAS.push([de, a]);
  // «™» y «®» pueden llegar con el código en minúsculas.
  var min = de.replace(/%[0-9A-F]{2}/g, function (x) { return x.toLowerCase(); });
  if (min !== de) VIEJAS.push([min, a]);
});
// Direcciones propias de la tienda de Shopify.
var TIENDA = [['/collections', '/productos'], ['/products', '/productos'], ['/cart', '/pedido'], ['/search', '/productos'], ['/policies/privacy-policy', '/politica-de-privacidad'],
  ['/policies/terms-of-service', '/terminos-y-condiciones'], ['/policies/refund-policy', '/terminos-y-condiciones'], ['/policies/shipping-policy', '/terminos-y-condiciones']];
// Las que llevan comodín van al final. La primera que coincide gana. CovaGuard y CovaView, antes, para no encadenar dos saltos.
var COMODIN = [
  ['/collections/:coleccion/products/covaguard-desinfectante-antimicrobiano', '/productos'],
  ['/collections/:coleccion/products/covalon-covaview-aposito-para-iv', '/productos'],
  ['/collections/:coleccion/products/:producto', '/products/:producto'],
  [B + '/tagged/*', B]
];

// Una página existe si está su archivo. Los artículos viven hoy en aprende/ y al publicar pasan a blogs/aprenda-mas/.
function archivo(ruta) {
  var p = decodeURIComponent(ruta.split(/[?#]/)[0]);
  if (p === '/') return 'index.html';
  if (p === B) return 'aprende/index.html';
  if (p.indexOf(B + '/') === 0) return 'aprende/' + p.slice(B.length + 1) + '/index.html';
  return p.slice(1) + '.html';
}
var fallas = [], faltan = [], vistos = {};
function revisar(r) {
  if (vistos[r[0]]) fallas.push('Repetida: ' + r[0]); vistos[r[0]] = 1;
  if (r[1].indexOf(':producto') >= 0) return true;
  var f = path.join(R, archivo(r[1])), ancla = (r[1].split('#')[1] || '');
  if (!fs.existsSync(f)) { (archivo(r[1]) === 'politica-de-privacidad.html' ? faltan : fallas).push(r[0] + ' → ' + r[1] + ' (no existe la página)'); return false; }
  if (ancla && fs.readFileSync(f, 'utf8').indexOf('id="' + ancla + '"') < 0) fallas.push(r[0] + ' → ' + r[1] + ' (no existe el ancla)');
  return true;
}
var titulos = { 'página': 'Páginas y casos clínicos', 'artículo': 'Artículos del blog que no pasan a la web nueva', 'colección': 'Colecciones de la tienda', producto: 'Productos que no están en las listas de CTH' };
var grupos = Object.keys(titulos).map(function (t) {
  return [titulos[t], filas.filter(function (f) { return f.tipo === t && f.accion === '301'; }).map(function (f) { return [f.de, f.a]; })];
}).concat([['Direcciones viejas con visitas o impresiones en Google, fuera del mapa del sitio', EXTRA], ['Redirecciones que ya tenía Shopify', VIEJAS], ['Direcciones propias de Shopify', TIENDA], ['Con comodín', COMODIN]]);

var todas = {}, n = 0, txt = '# Redirecciones permanentes de la tienda de Shopify a la web nueva de cuidamostuherida.com.\n' +
  '# Lo crea herramientas/generar-redirecciones.js con docs/seo/inventario-shopify.tsv: no se edita a mano.\n' +
  '# Al publicar se copia a la raíz, con 404.html. Solo lo aplica Cloudflare Pages. Lo que no está aquí y no existe responde 404.\n';
grupos.forEach(function (g) { g[1].forEach(function (r) { todas[r[0]] = r[1]; }); });
grupos.forEach(function (g) {
  txt += '\n# ' + g[0] + '\n';
  g[1].forEach(function (r) {
    var ok = revisar(r);
    if (todas[r[1].split(/[?#]/)[0]]) fallas.push('Cadena: ' + r[0] + ' → ' + r[1]);
    if (ok) n++;
    txt += (ok ? '' : '# FALTA LA PÁGINA: ') + r[0] + ' ' + r[1] + ' 301\n';
  });
});
filas.forEach(function (f) { if (f.accion === 'Conservar' && (todas[f.de] || !fs.existsSync(path.join(R, archivo(f.de))))) fallas.push('Se conserva, pero no tiene página o tiene redirección: ' + f.de); });
filas.forEach(function (f) { if (['Conservar', '301', '410'].indexOf(f.accion) < 0) fallas.push('Sin decidir: ' + f.de); });
fs.writeFileSync(path.join(R, 'docs/preparado-migracion/_redirects'), txt);
console.log(n + ' reglas activas; ' + filas.filter(function (f) { return f.accion === 'Conservar'; }).length + ' direcciones se conservan; ' + filas.filter(function (f) { return f.accion === '410'; }).length + ' responden 404; ' + sinDestino + ' redirecciones viejas de productos retirados, sin regla');
if (faltan.length) console.log('En espera:\n  ' + faltan.join('\n  '));
if (fallas.length) { console.log('FALLAS:\n  ' + fallas.join('\n  ')); process.exitCode = 1; }
