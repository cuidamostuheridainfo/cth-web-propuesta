# MIGRACIÓN DE CTH — Inventario SEO y mapa de redirecciones

Inventario del sitio actual (Shopify) hecho el 24 nov 2026, solo con la parte pública. Sirve para llevar cuidamostuherida.com a Cloudflare Pages sin perder posicionamiento. **`_redirects` preparado el 1 ene 2027** en `docs/preparado-migracion/`, con `404.html` (ver «Redirecciones preparadas»).

Reglas vigentes (no se reabren): se conservan las rutas del blog `/blogs/aprenda-mas/<slug>` de los cuatro artículos de «Aprende» (1 ene 2027); 301 de servidor, sin cadenas; 404 o 410 si no hay equivalente real; nunca todas a la portada; decisión dirección por dirección con datos de Search Console.

## Qué se revisó

- Mapa del sitio de Shopify (`/sitemap.xml`): **111 direcciones**. Todas responden 200, con canónica propia y sin `noindex`.
- `www.cuidamostuherida.com` redirige con 301 a `cuidamostuherida.com`: la canónica es sin www.
- Inventario completo, con la propuesta de destino de cada dirección: `docs/seo/inventario-shopify.tsv`.

| Tipo | Cantidad | Propuesta |
|---|---|---|
| Portada | 1 | Se conserva |
| Blog y artículos | 1 + 32 | Se conservan la lista y cuatro artículos, ya hechos (1 ene 2027). Los otros 28: 22 con 301 y 6 con 410 (destinos propuestos en el inventario) |
| Productos con ficha en la propuesta | 5 | Se conservan (D1) |
| Productos Covalon y Platsul sin ficha | 11 | Dependen del catálogo (D1, D3) |
| Productos de minoristas | 16 | 410 (decidido el 9 dic: CTH ya no los ofrece) |
| Colecciones | 25 | 20 con 301 (19 a `/productos` y `frontpage` a la portada) y 5 de minoristas con 410 |
| Páginas | 20 | 9 con 301 a su equivalente; de los 11 casos clínicos, 10 con 301 y 1 con 410 (D6, 1 ene 2027; destinos propuestos en el inventario) |

## Decisiones que hacen falta

- **D1. Ruta de las fichas de producto. Cerrado el 1 ene 2027 (Jenny): opción A, hecha.** 19 páginas en `products/<ruta>.html`, una por subfamilia: 15 con la dirección que tienen hoy en Shopify, tres con una dirección vieja de CTH que ya no abre (`…silicone-aposito-autoadherente-espuma-de-silicona-sin-borde`, `…foam-aposito` y `…silicone-lite-aposito`) y una nueva (`…hydrocolloid-delgado`). Las crea `herramientas/generar-productos.js`. Cloudflare Pages sirve `products/x.html` como `/products/x`, sin barra final, igual que Shopify; comprobar allí las cuatro con «®». También cierra D3. Antes: la ficha es `producto.html?p=<id>`, y ya estaba previsto hacer una página estática por producto al migrar.
  - A: la página estática usa la misma ruta de Shopify (`/products/<slug>`). No hay redirección y se conserva todo el posicionamiento, igual que con el blog. Recomendado.
  - B: ruta nueva y 301 desde la de Shopify.
- **D2. La tienda de Shopify después de la migración: decidido (24 nov).** Al publicar la web nueva, **CTH deja de vender en línea por Shopify** y todas las compras se atienden por WhatsApp. La cuenta y la tienda se conservan por el historial y los pagos (decisión del mismo día). No hace falta un subdominio para la tienda: los productos, las colecciones y «¿Cómo comprar?» siguen el inventario (catálogo nuevo o 410). Antes de cambiar el dominio, cerrar los pedidos y pagos pendientes.
- **D3. Catálogo completo.** Hay 11 productos de Covalon y Platsul sin ficha. Depende de la planilla (fila 11): con ficha, se conservan; sin ficha, 301 a `/productos`. (7 dic: el catálogo ya tiene todos los productos de Covalon y Platsul de las listas de CTH, por subfamilia; D3 se resuelve junto con D1.)
- **D4. Artículos con el mismo tema.** Tres artículos sobre la diferencia entre gasa y apósito, y dos sobre colágeno y cicatrización. Con Search Console se decide si se unen (301 al que tenga más visitas) o se quedan los dos. **Cerrado el 9 dic:** ver «Datos de Search Console».
- **D5. Página de privacidad. 1 ene 2027: borrador hecho** (`politica-de-privacidad.html` y Doc https://claude.ai/artifact/NTqoWtvuvWXx9wPdYsPW1k); Jenny lo pasa al abogado de CTH. Las dos políticas de Shopify no se copian: la larga describe Google Analytics, cookies y publicidad, que la web nueva no usa. Antes: el sitio nuevo no la tiene: el enlace del pie va a `#inicio`. Shopify tiene `/pages/privacy` y `/policies/privacy-policy`. Hace falta la página y el texto vigente de CTH.
- **D6. Casos clínicos (11 páginas).** Ejemplos: «Úlcera por presión sacra grado IV» y «Quemadura de tercer grado». **Cerrado el 1 ene 2027 (reemplaza lo del 9 dic):** no se pasan; en la web nueva van solo los de Historias reales. Opciones que se vieron:
  - conservarlos como páginas propias, con la validación de la Dra. Milagros y el consentimiento de cada paciente;
  - 301 a «Historias reales» (para Google equivale a la portada);
  - 410.

## Datos de Search Console (8 dic) y decisiones (9 dic)

Exportación de 16 meses (fuera del repositorio: `Documents\CTH WEB\linea-base-search-console`). Cambia esto en el mapa:

- **D4.** **Cerrado el 9 dic (Jenny).** Colágeno: `apositos-de-colageno-aceleran-curacion` se une con 301 a `colageno-acelera-cicatrizacion`. `diferencias-aposito-gasa` («¿Qué es un apósito?») **se conserva como artículo propio** y se reescribe para responder en la primera frase: sus búsquedas son «que es un aposito» (15.539 impresiones, posición 5,7), no la diferencia con la gasa. `cual-es-la-diferencia-entre-una-gasa-y-un-aposito` (titulado «¿Qué compone a un apósito?») se une con 301 a ese artículo. `diferencia-entre-aposito-y-gasa` se conserva. Antes de unir, se pasa al principal lo útil que le falte.
- **D6: decidido (1 ene 2027).** Las 11 páginas de casos clínicos (27 clics en 16 meses) no se pasan. Dos ya están en Historias reales (glúteos y úlcera sacra) y su dirección va a esa ficha.
- **Minoristas: decidido (9 dic).** CTH ya no ofrece los 16 productos: 410 al migrar. Suman unos 440 clics en 16 meses.
- **Cuatro direcciones con clics fuera del mapa del sitio**, agregadas al inventario (`Por decidir`).
- **Fragmentos de productos:** 958 de los 2.702 clics vienen de los resultados con precio de Shopify. Las páginas de producto del sitio nuevo llevan datos estructurados con el precio (1 ene 2027). La disponibilidad no se declara: la web no la muestra y CTH la confirma por WhatsApp. Al publicar: `PUBLICADA = true` en `herramientas/generar-productos.js` y volver a crearlas.

## Artículos ya hechos en la propuesta (29 dic)

`aprende/consejos-en-caso-de-quemaduras/`, `aprende/que-aposito-usar-en-una-herida/` y `aprende/diferencia-entre-aposito-y-gasa/`: al migrar pasan a `/blogs/aprenda-mas/<slug>`, sin redirección. El texto de «¿Qué es un apósito?» (`diferencias-aposito-gasa`) está aprobado y su página está hecha (1 ene 2027). **El menú «Aprende» de todas las páginas apunta a `aprende/index.html` (1 ene 2027), y la tarjeta de quemaduras del inicio, a su artículo:** cambiar esos enlaces al mover la carpeta.

## Redirecciones preparadas (1 ene 2027)

- `docs/preparado-migracion/_redirects`: 144 reglas 301, creadas con `node herramientas/generar-redirecciones.js` desde `docs/seo/inventario-shopify.tsv`. Un cambio de destino se hace en el inventario y se vuelve a correr; el generador revisa que cada destino exista y que no haya cadenas.
- **Incluyen las redirecciones que ya tenía Shopify** (53, leídas del administrador el 1 ene 2027; `docs/seo/redirecciones-shopify.tsv`): 48 van directo a la página final, sin las cadenas de Shopify, y cinco eran de productos de farmacia retirados y responden 404. Cinco que terminaban en el apósito equivocado (con o sin plata) se corrigieron.
- **410:** Cloudflare Pages no lo admite en `_redirects`. Las 28 direcciones marcadas 410 responden 404 con `404.html` (para Google es equivalente).
- **Probado con el simulador de Cloudflare (`wrangler pages dev`):** las direcciones del inventario y las de comodín llegan en un solo salto a una página que existe, también las que llevan «®».
- `/pages/privacy` y `/policies/privacy-policy` van a `politica-de-privacidad.html`, que es un borrador en revisión legal: **no se publica la web hasta que esté aprobada.** Igual con `terminos-y-condiciones.html`, adonde van las políticas de términos, reembolsos y envíos de Shopify.

**El día de la publicación, en la carpeta que se publica:**
1. Copiar `_redirects` y `404.html` a la raíz.
2. Pasar los artículos de `aprende/` a `blogs/aprenda-mas/<slug>.html` y la lista a `blogs/aprenda-mas.html` (sin barra final, como en Shopify), con sus enlaces e imágenes, y cambiar los enlaces a «Aprende» del sitio.
3. `PUBLICADA = true` en `herramientas/generar-productos.js` y volver a crear las páginas de producto.
4. Quitar `noindex` y la franja «Propuesta de diseño» de todas las páginas; crear `sitemap.xml` y `robots.txt`.
5. Después: enviar el mapa del sitio en Search Console y probar las direcciones en el dominio real.

## Qué falta para cerrar el mapa

1. **Search Console:** visitas exportadas y analizadas el 8 dic (arriba). Faltan las decisiones de Jenny y revisar los enlaces externos (informe «Enlaces» de Search Console).
2. **Administrador de Shopify**:
   - ~~las redirecciones que ya existen~~: leídas e incluidas el 1 ene 2027;
   - qué productos tiene cada colección (la consulta pública se cortó por límite de consultas);
   - las páginas ocultas que no aparecen en el mapa del sitio.
3. ~~Contenido de los 32 artículos.~~ **Cerrado el 1 ene 2027:** solo van cuatro, ya hechos. Falta confirmar los destinos de los demás. Colágeno: los dos artículos van directo a `/productos`, para no crear una cadena.

## Notas técnicas para `_redirects`

- Cuatro productos tienen «®» en la ruta (`%C2%AE`). La canónica de Shopify lo escribe en minúsculas (`%c2%ae`): las dos formas deben responder igual.
- Rutas de Shopify fuera del mapa del sitio que también hay que cubrir con reglas generales:
  - `/collections/*/products/<slug>` va igual que `/products/<slug>`;
  - `/collections/all`;
  - `/blogs/aprenda-mas/tagged/*`;
  - `/policies/*`;
  - `/cart`, `/account` y `/search`.
- En Cloudflare Pages, las páginas nuevas se sirven sin `.html` (`/unidad`, `/productos`), como en la Cumbre.
- Modelo: `cumbre-web/docs/preparado-migracion/` (`_redirects` y `404.html`).
