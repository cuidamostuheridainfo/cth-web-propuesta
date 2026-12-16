# CLAUDE.md — Rediseño web de CTH (cuidamostuherida.com)

Frente: rediseño de la web de Cuidamos Tu Herida (CTH), una de las cuatro empresas de Ethical Shields Group (Medical Shields, Cuidamos tu Herida, Cumbre CHP y Ethical Shields AI; nunca «Ethical Shields» solo). Lo lidera Jenny López.
Idioma de trabajo: español neutro de Venezuela, tuteo, sin voseo.

## Ritual de inicio (obligatorio, antes de proponer o cambiar algo)

1. Leer este archivo completo.
2. Leer `docs/ESTADO.md`: dónde quedamos.
3. Leer `docs/PENDIENTES.md`: qué falta y quién lo responde.
4. Leer `docs/DECISIONES-VIGENTES.md`: lo que ya se decidió. No se reabre sin que Jenny lo pida.
5. Si la tarea toca el diseño completo, leer también el documento de diseño (enlace abajo).
6. Para lo del grupo (Ethical Shields Group: nombre, logo, encabezado, pie, sección del ecosistema, hosting), leer en el repositorio `cumbre-web`, **solo lectura**, `docs/DECISIONES-VIGENTES.md` desde «Cambios del 16 nov 2026» en adelante (copia local: `C:\Users\Jenny Lopez\Documents\GitHub\cumbre-web`). El plan común «Grupo Medical Shields: un solo ecosistema web» está desactualizado desde el 11 nov: se usa solo su «Registro de cambios» y, para lo demás, queda como referencia histórica hasta que se actualice (decisión de Jenny, 19 nov).
7. Devolver a Jenny un resumen corto: estado, próximos pasos y dudas.

## Ritual de cierre

Al terminar cada sesión: actualizar `ESTADO.md`, `PENDIENTES.md` y `DECISIONES-VIGENTES.md`, agregar una entrada en `BITACORA.md` y dar a Jenny el mensaje de commit y el mensaje para iniciar el próximo chat.

## Dónde vive cada cosa

| Qué | Dónde |
|---|---|
| Propuesta navegable (fuente de verdad del diseño) | Este repositorio: `index.html`, `preguntas-frecuentes.html`, las siete landing pages, `cita.html`, `productos.html`, `producto.html` y `assets/` |
| Enlace publicado para el equipo | https://cuidamostuheridainfo.github.io/cth-web-propuesta/ (GitHub Pages, rama `main`, raíz) |
| Documento de diseño completo (análisis, embudos, SEO, identidad visual) | Doc de Claude «CTH — Rediseño web: análisis y documento de diseño»: https://claude.ai/artifact/X1GBNNn2zR5BkboAvNYihx |
| Propuesta del área corporativa para CTH (interna, no va en este repositorio) | Doc de Claude «CTH Corporativo — Propuesta para desarrollar el área de servicios a empresas»: https://claude.ai/artifact/B64YgbKyJW7if5Zo7WPfvW |
| Lienzo de diseño original (referencia, ya no se sincroniza) | https://claude.ai/artifact/LUGmeDURncLakjJXKwQMcF |
| Decisiones vigentes del grupo (desde el 16 nov) | Repositorio `cumbre-web`, `docs/DECISIONES-VIGENTES.md` (solo lectura para este frente). Aplicadas en su `index.html`, `assets/js/ecosistema-propuesta.js` y `assets/css/ecosistema-propuesta.css`; referencia visual en https://cumbrechp.pages.dev |
| Plan común de las cuatro webs (Registro de cambios; el resto, desactualizado desde el 11 nov) | Doc de Claude «Grupo Medical Shields: un solo ecosistema web»: https://claude.ai/artifact/C9587Udj2jDw2fovZcsVv1 |
| Hosting, migración y SEO de las cuatro webs | Doc de Claude «Grupo Ethical Shields: hosting, migración y SEO de las cuatro webs»: https://claude.ai/artifact/3cC3bMZQAJq3sAQMzE2N5c |
| Logo del grupo (archivos) | Repositorio `cumbre-web`, `assets/img/grupo-oficial/`: `logo-esg-compacto-claro.svg` y `-oscuro.svg` (encabezado), `logo-esg-horizontal-claro.svg` y `-oscuro.svg` (pie y sección). La carpeta `assets/img/grupo/` tiene las propuestas descartadas: no se usa |
| Datos oficiales de CTH (sedes, horario, preguntas del bot) | Repositorio privado `IRIS-cth` (solo lectura para este frente) |
| Fotos de producto con IA (Covalon; desde el 7 dic) | Este repositorio: `trabajo/` (leer `trabajo/README.md`). Perfil de marca en `trabajo/marcas/covalon.json`; cada pieza en su carpeta con la foto real, `prompts.md` y los resultados. No es parte de la web |
| Exportación de Search Console (16 meses, 8 dic; datos internos, no va al repositorio) | `C:\Users\Jenny Lopez\Documents\CTH WEB\linea-base-search-console` |
| Canal de YouTube de CTH (Shorts de «Aprende») | https://www.youtube.com/@Cuidamostuherida (`UC2JZ2Y65wNYozIfnQ9vyWOQ`) |
| Textos revisados por la Dra. Milagros (enviados el 9 dic, respondidos el 10 dic) | Docs de Claude: «CTH — Preguntas frecuentes para revisar» (https://claude.ai/artifact/4pu71gSXBqzqUMFiCdVA4F) y «CTH — Artículo ¿Qué es un apósito? (borrador)» (https://claude.ai/artifact/JJBbthPspHbeZynMxDJjVU) |
| Preguntas pendientes para la Dra. Milagros y el comité de CTH (15 dic; tabla para completar, se descarga en Excel) | Sheet de Claude «CTH · Preguntas pendientes para la página web (15 dic)»: https://claude.ai/artifact/WdSTqQjshDQPJ4dSpYN2jK |
| Tabulador de consultas de CTH (precios de los servicios) | Drive, documento de la Dra. Milagros del 11 ago. Los montos no van en este repositorio ni en la web |
| Sitio actual | cuidamostuherida.com (Shopify) |
| Sitio final | Cloudflare Pages, proyecto propio de CTH en la cuenta del grupo. Se migra después de la Cumbre |

## Reglas de este frente

- **El repositorio es público** (GitHub Pages gratis). No se suben aquí datos internos sensibles: costos, márgenes, precios que no sean los de venta al público, datos de pacientes, credenciales, detalles técnicos de GMS o IRIS. Esos van en sus propios repositorios privados.
- **Todas las páginas llevan** `<meta name="robots" content="noindex, nofollow">` y la franja «Propuesta de diseño para revisión interna» mientras sean propuesta.
- **Contenido pendiente entre corchetes** `[...]`. No se inventan cifras, nombres, credenciales ni testimonios.
- **Afirmaciones clínicas** (beneficios, tiempos de cierre, prevención): no se publican sin validación de la Dra. Milagros Jaimes. Los textos que ella misma envía cuentan como validados y van tal cual, salvo las reglas de lenguaje vigentes («herida», «úlceras vasculares»).
- **Textos de productos (19 nov):** las funciones e indicaciones de cada producto se publican tal como las declara el fabricante (ficha técnica o instrucciones de uso), sin reformularlas para que digan más. No llevan validación de la Dra. Milagros.
- **Pantallas simples (Jenny, 19 nov):** cada pantalla, ordenada y con una acción clara; sin desplazamiento interminable en el teléfono. Antes de agregar un bloque o una línea, preguntar si de verdad hace falta.
- **Un solo WhatsApp:** todos los botones van al mismo número (+58 416-618-1760). El texto del mensaje dice qué necesita la persona («quiero agendar una cita», «quisiera el enlace para IRIS») y el código dice de qué página viene.
- **Productos con precio y pedido por WhatsApp (4 dic):** la web muestra el precio público final por unidad, en USD, de las listas que envía CTH, y arma un pedido que se envía por WhatsApp. La web no cobra ni guarda pedidos. Los servicios siguen sin precios.
- **Ningún dato clínico** en formularios, en el mensaje precargado de WhatsApp ni en Analytics. El código de origen es neutro (por ejemplo `WEB-INICIO`), nunca el nombre de una lesión.
- **Títulos y subtítulos sin punto final (14 dic, norma de la RAE):** un título que va solo en su línea no lleva punto al final. Si tiene dos oraciones en la misma línea, se conserva el punto del medio; si cada oración va en su propia línea, no lleva ninguno.
- **Material ya publicado (15 dic):** lo que CTH ya publicó (sitio actual, Instagram) y lo que publican las marcas (fichas, instrucciones de uso, fotos) se usa sin pedir permiso ni aclararlo. No se agregan a CTH preguntas sobre eso.
- **Preguntas a otros (15 dic):** cada pregunta que va a la Dra. Milagros o al comité lleva su propio contexto (qué se hizo, qué se pide y por qué), porque no conocen esta conversación.
- **Videos en la web (15 dic):** se usan reels ya publicados de CTH, subidos por Social Media como Shorts a la lista «Web» de YouTube; cada uno con portada que abre el Short y un título, sin nombres de especialistas. Uno por sección como máximo; portada sin heridas y aviso antes si muestra modelos o imágenes fuertes.
- **Tono:** «tú» para pacientes; «usted» para instituciones queda pendiente de confirmar.
- **Accesibilidad:** cada animación respeta «reducir movimiento»; contraste mínimo AA (ver identidad visual en el documento de diseño).
- **Cambios:** se edita el HTML de este repositorio, se prueba en escritorio y en teléfono (390 px), y se sube a `main`. GitHub Pages publica solo en 1 o 2 minutos.
- **Commits:** Jenny decide cuándo. Mensajes en español. **Única excepción (8 dic):** la tarea programada «Shorts de YouTube» (`.github/workflows/shorts-youtube.yml`) hace commits sola, solo si cambió la lista (está programada cada hora, pero GitHub la corre mucho menos), en `assets/shorts.js`. Por eso, **antes de subir cambios, traer primero lo del repositorio** (pull): si no, GitHub rechaza la subida.
- **Ethical Shields Group:** las piezas comunes (encabezado del grupo, pie, sección del ecosistema y puentes) siguen la regla del grupo del 19 nov (ver paso 6 del ritual). En CTH, el encabezado y el pie del grupo se ven siempre (pedido de Jenny el 19 nov; decisión cerrada el 20 nov, no se vuelve a preguntar); la sección del ecosistema, los puentes y el bloque del grupo en Corporativo siguen reservados e invisibles hasta la migración a Cloudflare Pages. Todo cambio en CTH que afecte a las otras marcas se anota en el «Registro de cambios» del plan común.

## Estructura del código

- `index.html` y `preguntas-frecuentes.html`: HTML estático, estilos en línea y un bloque `<style>` en el `<head>`.
- Ocho landing pages: `corporativo.html`, `unidad.html`, `atencion-domiciliaria.html`, `telemedicina.html`, `prevencion-de-complicaciones.html`, `cuidado-de-la-piel.html` (9 nov), `fisiatria.html` (11 nov; desde el 15 dic, la página de la consulta de fisiatría) y `laser.html` (15 dic, terapia láser, «Próximamente», código `WEB-LASER`; su cierre es una ficha verde claro y no la franja oscura). Cada una lleva su propia copia de la cabecera, el cierre y el pie del inicio, con los enlaces del menú apuntando a `index.html#...` (salvo Productos, que va a `productos.html`).
- Tres páginas más (19 nov), con la misma cabecera y el mismo pie, sin cierre: `cita.html` (formulario «Solicita tu cita» para pacientes), `productos.html` (catálogo) y `producto.html?p=<id>` (ficha de cada producto). Desde el 4 dic, también `pedido.html` (el pedido, que se envía por WhatsApp). Son trece páginas.
- **`assets/pedido.js` (4 dic):** el pedido del visitante, guardado solo en su navegador; la barra «Tu pedido» de las páginas de productos y el mensaje de WhatsApp (código `WEB-PEDIDO`).
- **Un cambio en la cabecera, el menú o el pie se replica en las catorce páginas; el cierre, en las diez que lo tienen.** Al terminar, revisar que todos los enlaces internos lleven a páginas y anclas que existen.
- Menú (11 nov): por debajo de 1100 px se vuelve desplegable con el botón «Menú» (`.nav-toggle`, `#nav-principal`). Si se agrega una opción, comprobar que en 1100 px la cabecera siga en una sola línea.
- **`assets/equipo.js` es contenido, no código (11 nov):** especialidades, especialistas y servicios (Laboratorio, Ecografía y Doppler) del panel de Unidad y de «Quién te atiende» en Fisiatría. Para agregar un médico o una especialidad se agrega un bloque ahí; las instrucciones están al principio del archivo. Un especialista puede estar en varias especialidades (campo `en`). Una página muestra los especialistas de una especialidad con `<div data-equipo="mf">`.
- Espacios reservados del grupo: comentarios `ETHICAL SHIELDS GROUP ·` con un contenedor oculto `data-grupo` (`barra`, `pie`, `ecosistema`, `puente-productos`, `puente-cumbre`, `grupo-corporativo`). Se buscan con `data-grupo=`. El de `barra` es el encabezado del grupo, arriba de todo; el de `pie` va debajo del pie de CTH, como en la Cumbre. Esos dos ya están visibles; los demás siguen con `hidden`.
- **Formato de las descripciones de producto (8 dic):** una descripción con saltos de línea se muestra por líneas: la primera se ve y las demás se abren con «Ver más»; «# » es un subtítulo, «* » un punto de lista, «! » un aviso que se ve siempre y «Rótulo. Texto» lleva el rótulo en negrita. Campos opcionales de la subfamilia: `titulo` y `subtitulo` (nombre como en Shopify), `fotos` (miniaturas), `fotoTarjeta` y `fotoPresentacion`; cada producto puede llevar su `foto` (la de su medida), que pasa a la galería al abrirlo. Las fotos «…-ambiente.jpg» llenan el recuadro. Reglas de lenguaje también en los textos que envía Jenny («úlceras vasculares», «úlceras por presión», «herida» y no «lesión»), avisándole.
- **Fotos y usos por presentación (10 dic):** un producto puede llevar `fotos` (al abrirlo, su tarjeta muestra solo esas) y `usos` (reemplaza la sección «# Usos» solo en esa presentación, por ejemplo talón o sacro). Una foto con «-ilustrativa-» en el nombre lleva el rótulo «Imagen ilustrativa». Fuentes de fotos: las fichas de Shopify de CTH y de medicalshields.com; las hechas con IA se guardan en `trabajo/`.
- **`assets/productos.js` es contenido, no código (19 nov; por niveles desde el 4 dic):** `window.CTH_CATALOGO` con marcas › familias › subfamilias › productos (código, presentación, precio por unidad, existencia que no se muestra), con la foto y la descripción de cada subfamilia. Sale de las listas de CTH: al llegar una lista nueva se actualizan precio y existencia por código. Fotos en `assets/productos/`. Lo arma `assets/productos-pagina.js` en `productos.html` (un nivel por pantalla, con `?m=&f=&s=`). Para agregar un producto se agrega un bloque; las instrucciones están al principio del archivo. `producto.html` ya no se usa: lleva al catálogo.
- **`assets/cita.js` (19 nov):** el formulario de pacientes no guarda datos: abre WhatsApp con el mensaje listo (código `WEB-CITA`) o, si la persona elige correo, su programa de correo dirigido a info@cuidamostuherida.com.
- **`assets/grupo.js` y `assets/grupo.css` (19 nov):** arman el encabezado del grupo («Parte de», logo compacto, descriptor y «Conoce el grupo» con la lista de las cuatro marcas) y el pie del grupo dentro de `data-grupo="barra"` y `data-grupo="pie"`. Un cambio en esas piezas se hace ahí, no en las doce páginas. El pie del grupo tiene las mismas medidas que el de la Cumbre (20 nov). Las marcas, sus textos y su orden son los de la Cumbre (`cumbre-web/assets/js/ecosistema-propuesta.js`); si allá cambian, se copian aquí. Logos en `assets/grupo/`, copiados sin cambios de `cumbre-web`.
- **Shorts de YouTube en «Aprende» (8 dic):** `assets/shorts.js` lo genera la tarea programada (`.github/workflows/shorts-youtube.yml` con `.github/scripts/actualizar_shorts.py`) desde la lista pública del canal de CTH (`@Cuidamostuherida`, `UC2JZ2Y65wNYozIfnQ9vyWOQ`): no se edita a mano. `assets/shorts-aprende.js` arma las tarjetas en `<div data-shorts>` del inicio; cada una abre el Short en YouTube. La fuente se cambia en el `env` del flujo: `LISTA_WEB` (ID de la lista «Web») y `EXCLUIR`. Se puede lanzar a mano en GitHub › Actions › «Shorts de YouTube» › Run workflow. Al migrar a Cloudflare Pages se reemplaza por una función que lee la misma lista (sin commits) y la CSP debe permitir imágenes de `i.ytimg.com`.
- **Versión de los archivos (9 dic):** las páginas cargan `assets/app.js` y `assets/equipo.js` con `?v=AAAAMMDD`. Al cambiar uno de esos dos archivos, se sube la versión en todas las páginas (si hay varios cambios el mismo día, se agrega una letra); si no, el navegador puede mostrar la copia vieja.
- **Videos «Cómo llegar» (14 dic):** en el encabezado de `unidad.html`, `<figure class="llegar" id="llegar-san-bernardino">` y `id="llegar-altamira"`, con estilos en el `<style>` de la página. Al llegar cada archivo: `<source>` en su `<video>`, portada con un cuadro del propio video y quitar «[video pendiente]». Los enlaces `<a href="#id" data-reproducir>` («Ver cómo llegar ↑») suben al video y lo reproducen (`assets/app.js`).
- **Sección del láser de Unidad (14 dic):** clases `laser-g`, `laser-f`, `laser-n`, `laser-d` y `laser-l` en el `<style>` de la página. Cuando el láser funcione, se quita «Próximamente».
- **Carrusel de fotos (9 dic):** `<div data-carrusel>` en `atencion-domiciliaria.html`, con sus estilos en el `<style>` de la página y el comportamiento en `assets/app.js`. Para agregar una foto se copia un `<li>`.
- `assets/app.js`: comportamiento (video con sonido y pausa, conteo de cifras, tarjetas de los cuatro módulos del inicio, paneles de «Cómo te atendemos», especialidades desde `equipo.js`, menú desplegable, preguntas). Las anclas `#corporativo`, `#cuidamos-tu-herida`, `#fisiatria` y `#prevencion-y-piel` abren la tarjeta del módulo correspondiente. Usa atributos `data-*`: `data-click`, `data-if`, `data-text`, `data-class`, `data-ref`, `data-attr-*`.
- `assets/`: logo, fotos (las `tira-*` son verticales 480×800 para la franja de Instituciones) y el video `unidad-completo.mp4` (1280 px, H.264).
