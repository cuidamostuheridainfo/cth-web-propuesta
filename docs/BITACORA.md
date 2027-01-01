# BITÁCORA — Rediseño web de CTH

## 30 oct 2026

- Análisis del sitio actual (Shopify, 111 URLs indexables), de los dos diseños aprobados, de la referencia de Mercantil Seguros y de la web de la Cumbre.
- Documento de diseño en un Doc de Claude (secciones 1 a 14): decisiones, embudos, captación, SEO, identidad visual y ampliación a prevención y cuidado de la piel.
- Consulta de solo lectura a GMS sobre leads: la web crea un caso comercial (fase 2A). Revisión externa de Codex incorporada.
- Datos oficiales tomados de IRIS (sedes, preguntas del bot, catálogo) y de los documentos legales (razón social y RIF).
- Mockup de inicio y de preguntas frecuentes en un lienzo de diseño. Iteraciones: hero con video y sonido, tarjetas con movimiento, «Cómo te atendemos» con paneles, especialidades interactivas, instituciones con fotos en bucle, menú y WhatsApp flotante.
- Propuesta convertida a sitio estático y publicada en GitHub Pages (`cth-web-propuesta`). Enviada al equipo y a Social Media para feedback.

## 9 nov 2026

- Ritual de inicio. Sin respuestas todavía de CTH ni de Social Media.
- Daniel pidió resaltar cada servicio por separado y darle más peso a lo corporativo. Se reorganizó el inicio en tres módulos (Corporativo e instituciones, Cuidamos tu herida, Prevención y cuidado de la piel) con tarjetas que se abren y llevan a seis landing pages nuevas.
- Propuesta del área corporativa en un Doc de Claude para presentarla a CTH: segmentos, cinco modelos de convenio, piloto de 90 días, riesgos (incluido el posible encuadre como medicina prepagada) y decisiones pendientes.
- Ajustes de Jenny: sección «Dónde te atendemos» en Unidad y Prevención, nuevo encabezado de Unidad, «heridas» en lugar de «lesiones» en todo el sitio, «úlceras vasculares», Cumbre 2026 y 2027 (CTH sigue como organizador).
- Menú y pie actualizados en las ocho páginas. Revisión final: estructura, enlaces internos, JavaScript y ancho a 390 px sin problemas.

## 11 nov 2026

- Lectura del plan común «Grupo Medical Shields: un solo ecosistema web» (decisiones del 10 nov: cuatro marcas, barra y pie iguales, sección del ecosistema, puentes y sello de cuatro anillos).
- Espacios reservados, invisibles, para las piezas del grupo en las ocho páginas. Comprobado que las páginas se ven idénticas a antes, en escritorio y en teléfono.
- Se mantiene «herida» como provisional; el nombre y el logo de la Cumbre quedan como están hasta que Jenny lo indique.

## 11 nov 2026 (segunda sesión)

- Ritual de inicio. Llegaron las respuestas de CTH a los puntos 2, 3 y parte del 4, y el texto de la Dra. Milagros sobre el equipo y los equipos. El comité sigue decidiendo el logo del grupo.
- Panel de especialistas abierto: `assets/equipo.js` con los nueve especialistas, Traumatología y ortopedia nueva, Ecografía y Doppler como servicio. El panel se arma solo desde ese archivo.
- Láser: sección «Unidad de Cicatrización Avanzada con Tecnología Láser» en Unidad, bloque en Prevención y tarjeta actualizada en Cuidamos tu piel, más la estética facial del Dr. Lozada en Cosmetología.
- Módulo nuevo «Fisiatría avanzada y terapia láser»: cuarta tarjeta del inicio, landing `fisiatria.html`, opción dentro de Cuidamos tu herida y enlaces desde Unidad.
- Menú con siete opciones («Fisiatría» corto, tras ver las dos opciones en capturas) y desplegable por debajo de 1100 px, en las nueve páginas.
- Ecografía y Doppler con jornadas en Unidad y Prevención; mención en Fisiatría.
- Preguntas frecuentes: sección nueva «Láser y ecografía», equipos especiales actualizados y respuestas de productos (la web no vende).
- Formulario de productos en el inicio.
- Revisión final: nueve páginas sin enlaces internos rotos, sin errores de JavaScript y sin desborde a 1280, 1100, 1024 y 390 px.
- Quedó sin hacer el punto 5 (tres modalidades y ecosistema) porque necesita la decisión de Jenny; la sesión se cerró porque entró otro proyecto.

## 11 nov 2026 (tercera sesión)

- El cliente pidió resaltar dónde se atiende como un segmento. Sección «¿Dónde podemos ayudarte?» en el inicio, después de los módulos. Revisada en escritorio y a 390 px, sin enlaces rotos ni errores.

## 19 nov 2026

- Ritual de inicio. Se revisaron los cambios del grupo del 16 al 19 nov en `cumbre-web/docs/DECISIONES-VIGENTES.md` (solo lectura): nombre Ethical Shields Group, logo «Evolución de origen» con «Salud · Tecnología · Innovación», regla del encabezado y del pie, líneas de CTH y de Ethical Shields AI, y hosting en Cloudflare Pages. El plan común y su Registro de cambios no los tenían.
- Decisiones de Jenny: mientras el plan común se actualiza aparte, `CLAUDE.md` apunta a `cumbre-web` para lo del grupo; el pie del grupo va debajo del de CTH, como en la Cumbre; las marcas van en el mismo orden de la Cumbre; el envío de los formularios queda pendiente hasta la migración.
- Comentarios de los espacios reservados actualizados en las nueve páginas, y el pie del grupo reservado ahora debajo del pie de CTH. Comprobado que, sin comentarios, las nueve páginas son idénticas a antes: nada cambia a la vista.
- `CLAUDE.md`, `ESTADO`, `PENDIENTES` y `DECISIONES-VIGENTES` al día con el nombre, el logo y Cloudflare. Queda contestado si el ecosistema se muestra ya: se aplica al migrar.
- Más tarde, a pedido de Jenny (para que el equipo vea los cambios): el encabezado y el pie del grupo pasan a verse en las nueve páginas, con `assets/grupo.js` y `assets/grupo.css`, la estructura de la Cumbre y los colores de CTH. Logos copiados sin cambios de `cumbre-web` a `assets/grupo/`. La sección del ecosistema y los puentes siguen reservados.
- Revisión en navegador: nueve páginas a 1440, 1280, 1100, 1024, 900, 768, 414, 390, 375, 360, 340 y 320 px. El grupo no se sale del ancho en ninguna; encabezado en una línea; «Conoce el grupo» abre la lista con «Estás aquí» y cierra con Escape o con un clic afuera; sin errores de JavaScript. Ajustes en la prueba: el pie pasa a dos filas desde 1100 px, el grupo se alinea con la columna de CTH y el logo del pie se reduce en teléfonos angostos. Queda un desborde de 4 px a 320 px en el inicio y en Unidad que ya existía.
- Inventario de lo que falta para terminar la página y planilla «CTH · Información pendiente para la página web» (36 datos) para el equipo de CTH, con el formato de la de la Cumbre. Nuevos pendientes de Jenny: video de inicio con las dos sedes y la unidad móvil, videos de casos clínicos y videos de Instagram para Aprende.
- Formularios, WhatsApp y productos (pedido de Jenny): formulario de Corporativo reducido a cinco campos y una autorización («Hablemos de una colaboración»); página nueva `cita.html` («Solicita tu cita»), que abre WhatsApp o el correo con el mensaje listo; todos los botones al mismo WhatsApp, con un mensaje según lo que se necesita; catálogo `productos.html` y ficha `producto.html` según el modelo de Jenny, con datos en `assets/productos.js`; en el inicio, un bloque corto de productos después de Historias reales, sin formulario; el menú «Productos» lleva al catálogo; respuesta de preguntas frecuentes sobre compras al día.
- Regla nueva: los textos de productos declarados por el fabricante no llevan validación de la Dra. Milagros. Criterio de diseño: pantallas simples, una acción clara y sin desplazamiento interminable en el teléfono.
- Revisión en navegador: doce páginas sin enlaces internos rotos ni errores de JavaScript, y sin desborde de 1440 a 360 px (sigue el de 4 px a 320 px en el inicio y en Unidad, que ya existía). Probados el formulario de pacientes (WhatsApp y correo), las fichas (con datos, sin datos e inexistente), el catálogo, la validación del formulario de Corporativo y los mensajes de cada botón.

## 20 nov 2026

- Ritual de inicio y revisión de CTH contra los cambios del grupo del 16 al 19 nov (`cumbre-web`, solo lectura). Casi todo ya estaba aplicado el 19 nov; los logos son idénticos a los de `cumbre-web` y `assets/grupo.js` tiene las mismas marcas, textos y orden que la Cumbre. Netlify ya no aparece en ninguna parte vigente.
- Decisiones de Jenny, cerradas: el encabezado y el pie del grupo se ven siempre; los nombres de las empresas son Cumbre CHP y Ethical Shields AI; el logo del grupo queda como completado; el pie del grupo, igual que el de la Cumbre.
- `assets/grupo.css`: el pie del grupo en teléfono pasa a 70 px con 16 px de margen y a 58 px desde 340 px (antes 62 y 54 px con 24 px de margen). «Nueve páginas» por «doce» en los comentarios de las doce páginas, en `grupo.js` y en los documentos. `DECISIONES-VIGENTES` marca como superado que el grupo «no cambia a la vista» en CTH.
- Revisión en navegador: doce páginas a 1440, 1100, 1024, 768, 414, 390, 375, 360, 340 y 320 px, comparadas con cumbrechp.pages.dev. El pie del grupo mide lo mismo que en la Cumbre; sin desborde ni errores de JavaScript. Sigue el desborde de 4 px a 320 px en el inicio y en Unidad, que ya estaba antes y no viene del grupo.
- El mensaje al comité se envió el 19 nov con la planilla en Excel (Jenny). Revisado contra la planilla: cubre los puntos 1 a 9 del comité y los puntos 4, 6, 8 y 9 del mensaje del 30 oct. Siguen abiertos fuera de la planilla: «¿Aceptan seguros médicos?», el documento de alcance, el acceso a Shopify y a Search Console y la fecha de publicación.

## 24 nov 2026

- Ritual de inicio. En la Cumbre, el comité cambió el 23 nov los títulos de las marcas: copiados en `assets/grupo.js` (Casa de representación, Atención médica especializada, Educación médica continua) y anotados en el Registro de cambios del plan común.
- Shopify: PENDIENTES al día con la revisión de seguridad de Jenny (el detalle no va en este repositorio). En vivo con Jenny: correo y teléfono de la tienda (el de CTH), Cristina eliminada de las notificaciones a empleados, Carmen agregada (atiende las compras), una sola app instalada (Messaging, de Shopify). Canal Google & YouTube conectado con la cuenta de la administradora anterior y sin acceso: no se toca hasta la migración. Canal Facebook & Instagram: activo con el píxel; la app pidió permisos nuevos sobre datos de clientes y no se aceptaron. Quedan los teléfonos de Genesis y la revisión en Meta Business Suite.
- Inventario SEO (`docs/MIGRACION-CTH.md` y `docs/seo/inventario-shopify.tsv`): 111 direcciones del mapa del sitio, todas en 200 con canónica propia. Propuesta por dirección: se conservan la portada, el blog (33) y 5 productos con ficha; 301 para 20 colecciones y 9 páginas; 410 para 16 productos y 5 colecciones de minoristas; por decidir 11 productos sin ficha y 11 casos clínicos. Hallazgo: la propuesta no tiene página de privacidad.
- Decisión de Jenny (respuesta del equipo de CTH): al publicar la web nueva se deja de vender por Shopify; se reconfirma que no se usa WordPress. Anotado en `DECISIONES-VIGENTES.md`.
- Search Console: la administradora anterior no compartió Search Console, Merchant Center ni Google Ads con la cuenta de CTH (comprobado en el Chrome de Jenny, solo mirando). Propiedad de dominio `cuidamostuherida.com` creada con la cuenta de CTH, en «verificar más tarde»; falta el TXT en GoDaddy (cuenta de Greg, se le pidió acceso delegado).
- Commit `76abfaf`: por error lleva el mensaje del commit de la Cumbre («Simulacro de inscripción: aviso arriba y título de vista previa»). Su contenido es el trabajo de CTH de este día (inventario SEO, MIGRACION-CTH, decisiones de Shopify, PENDIENTES y `grupo.js`). No se reescribe el historial.

## 4 dic 2026

- Ritual de inicio. Nada nuevo del grupo que copiar: la Cumbre quitó su barra del grupo el 25 nov solo para su web, y el logo de CTH en vector quedó en `cumbre-web/assets/img/marcas/`.
- Revisión de la tienda en línea de GESPRO (solo mirando, en la empresa Medical Shields, porque el usuario de Jenny no ve CTH) y del Centro de Ayuda GesPro: catálogo, carrito, pagos con comprobante y en línea (Stripe, PayPal, Binance Pay, C2P Mercantil). La API de GESPRO lee catálogo, crea clientes y pedidos, y no cobra.
- Revisión de Shopify (solo mirando): plan Basic USD 39 al mes; pagos solo manuales; 1 pedido y USD 72,43 en 30 días; 49 pedidos antiguos por preparar.
- Propuesta para la gerencia en Doc y presentación (enlaces en `ESTADO.md`; fuera de este repositorio): migrar a Cloudflare como la Cumbre, cancelar Shopify después de comprobar la web nueva y, más adelante, la tienda de GESPRO, en dos escenarios (CTH creada o no en GESPRO).
- Decisión de Jenny: por ahora, productos con precio y pedido por WhatsApp. Con las listas de CTH: 13 productos, 74 presentaciones, precio por unidad en USD redondeado a dos decimales, existencia, «Consultar precio» y agotados sin botón. Nuevos `assets/pedido.js` y `pedido.html`; cambian `assets/productos.js`, `assets/productos-pagina.js`, `productos.html`, `producto.html` y dos respuestas de preguntas frecuentes.
- Prueba en navegador (1280 y 390 px): 13 tarjetas, sin desborde ni errores de JavaScript; agotados deshabilitados; la barra «Ver tu pedido» suma bien; el mensaje de WhatsApp lleva productos, presentación, código, cantidades, precio y total con `WEB-PEDIDO`; vaciar y producto inexistente funcionan. Ajuste en la prueba: «Quitar» pasa debajo del nombre y la barra muestra solo el precio en la segunda línea.
- Después del commit `985d6ab` (Jenny): el catálogo pasa a agruparse por marca y línea, con un tipo por cada grupo de la lista de CTH (19 fichas en lugar de 13), a pedido de Jenny. Campo nuevo `linea` en `assets/productos.js`; la ruta de la ficha dice marca › línea › tipo. Las 74 presentaciones de los dos Excel están todas. Prueba a 1280 y 390 px: 19 tarjetas, sin desborde ni errores. Nota: ese mismo día se hizo por error en `cumbre-web` un commit (`c89f1cc`) con el mensaje de CTH; su contenido son documentos de la Cumbre y no se corrige el historial.
- Más tarde, después del commit `18a2b81`: catálogo por niveles a pedido de Jenny (Marca › Familia › Subfamilia › productos, un nivel por pantalla). Las listas reenviadas son idénticas a las primeras: 74 productos (69 + 5), 16 títulos. Fotos de las listas en `assets/productos/` (20 imágenes, una por subfamilia más el logo de Covalon). La existencia ya no se muestra ni limita el pedido; botones «Agregar al pedido», «Consultar disponibilidad» y «Consulta con un especialista». `assets/productos.js` pasa a `window.CTH_CATALOGO`; `pedido.js` busca por código; `producto.html` lleva al catálogo. Prueba a 1280 y 390 px: cuatro niveles, sin errores ni desborde, mensajes de WhatsApp correctos; en el teléfono las tarjetas de marca, familia y subfamilia son filas compactas.

## 7 dic 2026

- Cierre técnico de la sesión del 4 dic: los tres commits del día (`985d6ab`, `18a2b81`, `50cff19`) están en `main` y publicados. `ESTADO.md` al día con el último commit y el próximo paso.

## 7 dic 2026 (fotos de producto)

- Primera foto de producto con IA para Covalon (ColActive PLUS Ag), con el plugin Creative Architect y Magnific, usando la foto real de la lista de CTH como referencia.
- v1: bodegón editorial con travertino y lino. Jenny la descartó porque parecía un producto de baño; además, las líneas pequeñas en francés y español de la etiqueta salieron con palabras inventadas.
- v2: ambiente hospitalario amable, caja sobre mesa médica de acero y apósito en manos con guantes, fondo clínico desenfocado. Etiqueta revisada letra por letra: correcta. El apósito sale algo más cálido que en la foto real.
- Perfil de marca de Covalon actualizado con la nueva dirección. Todo copiado a `trabajo/` de este repositorio (antes estaba en la carpeta local de Ethical Shields AI) y documentado en `trabajo/README.md`, `CLAUDE.md`, `ESTADO.md`, `PENDIENTES.md` y `DECISIONES-VIGENTES.md`.

## 7 dic 2026 (catálogo)

- Ritual de inicio. Nada nuevo del grupo que copiar; el Registro de cambios del plan común sigue en el 24 nov. El commit `c89f1cc` de cumbre-web todavía no está anotado allá (cumbre-web no tiene `BITACORA.md`): queda para el chat de la Cumbre.
- 22 precios que faltan: tabla en Excel «CTH precios que faltan» y mensaje para Ros, a pedido de Jenny.
- Descripciones del fabricante en las 18 subfamilias (`assets/productos.js`): Covalon desde sus páginas de producto y sus fichas en WoundSource; Platsul (Soubeiran Chobet) desde la información publicada del fabricante. Antes de cargar Platsul se consultó a Jenny por ser medicamento: tiene permiso sanitario en Venezuela.
- «Ver más» en la descripción (`assets/productos-pagina.js`), con los avisos siempre visibles. Prueba a 1280 y 390 px: sin errores ni desborde.
- Documentación al día: se corrigió en `ESTADO.md` la línea del 4 dic que se contradecía sobre la existencia, en `PENDIENTES.md` los «13 productos» y en `DECISIONES-VIGENTES.md` los «sin precios» que seguían sin marcar. En paralelo, otra sesión documentó las fotos de producto con IA (`trabajo/`); no se tocó.

## 7 dic 2026 (tarde)

- Ritual de inicio. Hallazgo: `a58d58a` subió `trabajo/` al repositorio público; Jenny lo deja así porque no está enlazado.
- Lista de Covalon con los 22 precios que faltaban: comparada código por código (sin otros cambios); cargada en `assets/productos.js`. Commit `1cdd44d`.
- Análisis de la web contra el artículo de Graticle sobre la web de 2027 (solo análisis). Jenny eligió aplicar el video en pausa; aprobó «Abierto ahora»; pedirá el teléfono para llamar; propuso un video con mapa que se acerca a cada sede.
- Video del inicio en pausa con botón «Ver el video» y `preload="none"` (`index.html`, `assets/app.js`). Prueba a 1280 y 390 px. Commit `dffc0d7`.
- Search Console, en el Chrome de Jenny: la cuenta de la Cumbre no tiene CTH y la de CTH la tiene sin verificar. Se creó la propiedad de dominio en la cuenta de Jenny (pedido de Jenny) y se obtuvo su TXT. En GoDaddy, con el acceso delegado a la cuenta de Daniel: cuidamostuherida.com no está ahí; sigue en la cuenta de Greg. No se cambió nada en GoDaddy. Más tarde, con la sesión de Greg abierta en el Chrome de Jenny: se invitó a Jenny como delegada («Domains Only») y ella aceptó desde su cuenta (en incógnito, porque con la sesión de Greg la invitación falla). Se agregó un solo registro TXT nuevo en el DNS de cuidamostuherida.com (código por SMS ingresado por Jenny); Google lo ve. Search Console verificado en la cuenta de Jenny: historial de 16 meses (2.710 clics, 296.000 impresiones, posición media 12,2). Hay otro TXT de verificación de Google de una cuenta desconocida: no se tocó. La exportación queda para la próxima sesión.

## 8 dic 2026

- Ritual de inicio. Del grupo, nada nuevo que copiar: la Cumbre no tiene commits después del 4 dic y el Registro de cambios del plan común sigue en el 24 nov. Nada de esta sesión afecta a las otras marcas: no hay entrada nueva en el Registro.
- Search Console: exportación de 16 meses desde el Chrome de Jenny (Rendimiento, búsqueda web, 16 meses, Excel), guardada fuera del repositorio en `Documents\CTH WEB\linea-base-search-console`. Análisis contra el inventario SEO: tendencia, marca, productos, países, dispositivos, fragmentos de productos, D4, D6, minoristas con visitas y cuatro direcciones fuera del mapa del sitio (agregadas al inventario). Las decisiones quedan para Jenny (`PENDIENTES.md`).
- Videos de «Aprende»: Jenny pidió que se actualicen solos. Se descartó Instagram (clave que vence, filtrar lo que se publica) y se eligieron los Shorts del canal de YouTube de CTH. Tarea programada `.github/workflows/shorts-youtube.yml` y `.github/scripts/actualizar_shorts.py` (lista pública de YouTube, sin clave; commit solo si cambia), `assets/shorts.js` y `assets/shorts-aprende.js`; bloque «Videos cortos» en el inicio. Se excluye `jratgTBm6Ls` (portada con una úlcera) hasta que exista la lista «Web». Prueba en la página publicada a 1920 y 390 px. Primera corrida a mano en GitHub: en verde. Mensaje para Social Media.
- Especialistas: de la carpeta de Drive de CTH, cuatro piezas (IMG_7001 a 7004). Retratos recortados (3:4, `assets/equipo/`), campo `foto` en `equipo.js`, tarjeta con foto vertical (en el teléfono, arriba del texto); se corrigió de paso un desborde de 10 px de la tarjeta de la Dra. Milagros. Días y horarios cargados sin sede. Jenny confirma con la Dra. Milagros las piezas que faltan y quiénes siguen (seis o nueve).
- Catálogo, producto por producto: ColActive® PLUS Ag, ColActive® PLUS, CovaWound™ Alginate Ag y CovaWound™ Alginate, con el nombre de Shopify (título y subtítulo), el texto de Jenny (formato nuevo por líneas, con «Ver más») y galería (fotos de las fichas de Shopify de CTH; la de la presentación cambia al abrir cada producto). Reglas de lenguaje aplicadas en los textos de Jenny, avisándole; se conservó la contraindicación del fabricante de ColActive® PLUS sin plata. Aviso de precios duplicado corregido.
- Fotos con IA en Magnific (Nano Banana 2.1, 2k; 260 créditos, cada uno aprobado por Jenny): ColActive® PLUS sin plata en ambiente (apósito blanco, como la foto real); CovaWound™ Alginate Ag en uso sobre una pierna, vista desde arriba, sin herida a la vista (la v1 salió con cuatro manos; la edición para dejar dos dañó la etiqueta; la final combina la edición con la caja de la v1); CovaWound™ Alginate sin plata con la misma escena editada (apósito blanco y su sobre; la letra pequeña inventada del sobre, difuminada). Todo en `trabajo/` con sus prompts. Nueva regla: se puede mostrar la pierna del paciente, sin cara ni herida a la vista.
- Pruebas: después de cada cambio, en un servidor local con Playwright (1280, 1024, 390 y 320 px según el caso): sin errores de JavaScript ni desborde (salvo los 4 px de 320 px que ya estaban).
- Commits del día (Jenny): `b67e9ef`, `4585c3c`, `ca9e715`, `a11818f`, `3c2cbd2`, `004a566`, `36632d6`, `3cbb27a`, `8569f7d`, `292a1e4`, `c3e1e3f` y `00779fb`. El cierre va en un commit aparte.

## 9 dic 2026

- Ritual de inicio. Del grupo, nada nuevo que copiar; el Registro de cambios del plan común sigue en el 24 nov. El commit `c89f1cc` de cumbre-web ya está anotado allá (su `ESTADO.md`, 8 dic): cerrado.
- Search Console: Jenny cerró D4, D6, minoristas y preguntas frecuentes. Corrección propia: se había recomendado unir `diferencias-aposito-gasa` por su dirección; al leerlo, su tema es «¿Qué es un apósito?», y Search Console confirmó que sale por esa búsqueda. Se conserva.
- Lista «Web» de YouTube: ID puesto en la tarea y corrida a mano (la 4, en verde, «Sin cambios»). Al principio traía cuatro Shorts; Social Media agregó los otros tres el mismo día. Revisado el historial: GitHub corrió la tarea sola dos veces en un día, no cada hora.
- Sitio actual: revisadas las 112 páginas de Shopify (solo lectura). El +58 414-9172701, de Medical Shields, está en 47: en 35 detrás del número correcto y en 12 artículos a la vista. No se cambió nada.
- Preguntas frecuentes: primero 34 (siete nuevas de servicios y dos unidas), luego 35 con la de la valoración antes de una cirugía; Jenny las revisó con Codex y quedaron en 12, con ajustes: palabras que la gente busca, direcciones a la vista, prevención en pacientes de alto riesgo, aviso de los medicamentos Platsul y cuándo ir a una emergencia. La primera consulta, según el tabulador de la Dra. Milagros, sin montos.
- Especialistas: se quitaron cinco de `assets/equipo.js` (sin acuerdo todavía) y las tres especialidades que quedaban vacías. El texto del láser con «infectología» se queda (Jenny).
- Artículo «¿Qué es un apósito?»: borrador en un Doc, con fuentes.
- Atención domiciliaria: textos de Jenny; sale «Para quién es» y se llena «Qué hacemos en tu casa». Carrusel nuevo (`data-carrusel` en `assets/app.js`).
- Fotos con IA en Magnific (GPT 2.6, 405 créditos, cada una aprobada por Jenny): talón v1, descartada (pie torcido y con cuatro dedos); talón v2, en uso; brazo, en uso, con el logo de la bata reemplazado por el real. Se usó solución salina en lugar de agua oxigenada y no se puso la fecha de vencimiento.
- El carrusel publicado mostraba una sola foto en el navegador de Jenny por una copia vieja de `app.js`: `app.js` y `equipo.js` llevan ahora `?v=`.
- Nada de hoy se anotó en el Registro de cambios del plan común. Queda por confirmar con Jenny lo del 4 dic.
- Pruebas con Playwright a 1280 y 390 px (el carrusel, también a 320 px): sin errores de JavaScript ni desborde.
- Commits del día (Jenny): `963d1d0`, `927e655`, `e5f2daa`, `5bb57f2`, `47d662f` y `76637d4`. El cierre va en un commit aparte.

## 10 dic 2026

- Ritual de inicio. Del grupo, nada nuevo que copiar; el Registro de cambios del plan común seguía en el 24 nov. No se pudo leer `cumbre-web/docs` (acceso no aprobado); no hizo falta para esta sesión.
- Telemedicina: textos aprobados por Jenny, página más corta y foto con IA (GPT 2.6, 135 créditos; se borró una bandera que el modelo agregó). El botón «Preguntas frecuentes» abre la de telemedicina (`id="telemedicina"` nuevo en `preguntas-frecuentes.html`). Commit de Jenny `30c3c86`, que llevó también el cierre del 9 dic.
- CovaWound Silicone con borde: texto preparado con la ficha del fabricante y la de Shopify, aprobado por Jenny; fotos de Shopify (`232f3d4`). Luego, a pedido de Jenny: usos propios para talón y sacro (campo `usos`), fotos propias por medida (campo `fotos`, dentro de la tarjeta abierta) e imagen con IA del sacro (GPT 2.6, 135 créditos, con la foto real de referencia; salió bien a la primera) (`86a727f`). Cambios de código en `assets/productos-pagina.js`.
- Precios: Shopify cobra 30 % más que la lista de CTH en cinco productos comparados; la lista de Drive se llama «Lista de precios DISTRIBUIDOR». Jenny pregunta a CTH.
- Silicone sin borde (fotos de medicalshields.com: la ficha de Shopify da 404), Silicone sin borde Lite (Shopify), Silicone con borde Lite (Medical Shields), Foam sin borde y con borde (Medical Shields y Shopify; se borró la fecha de vencimiento del sobre del talón), SuperAbsorbent, IV Clear® y SurgiClear® (Shopify y Medical Shields): textos aprobados por Jenny y fotos. IV Clear® y SurgiClear® llevan aviso de alergia, agregado por nosotras.
- Respuestas de la Dra. Milagros (dos .docx): preguntas frecuentes aplicadas en la web y artículo corregido en su Doc. Se detectaron tres cambios hechos sin marcar en el texto («el especialista», sin la frase del láser, «cicatrizar»). Dos correcciones no coinciden con el fabricante y quedan en un mensaje de tres puntos para ella.
- Pruebas con Playwright a 1280 y 390 px después de cada cambio, con los 74 productos abiertos uno por uno: sin errores ni desborde.
- Registro de cambios del plan común: anotado el uso de fotos de medicalshields.com en CTH y las diferencias de nivel de exudado en esa web. Sigue sin confirmar lo del 4 dic.
- Commits del día (Jenny): `30c3c86`, `232f3d4` y `86a727f`. El resto (preguntas frecuentes, catálogo y este cierre) va en un solo commit: «Telemedicina, preguntas frecuentes validadas y catálogo Covalon (10 dic)».

## 14 dic 2026

- Ritual de inicio (11 dic). Del grupo, nada nuevo: `cumbre-web` sin commits después del 8 dic (copia local, solo lectura; no se pudo actualizar) y el Registro de cambios del plan común termina en la entrada del 10 dic. Al revisar el repositorio, git dejó un archivo de bloqueo; se renombró a `.git/stale-maintenance-lock-11dic` (se puede borrar). Nada de hoy afecta a las otras marcas: no hay entrada nueva en el Registro.
- Títulos sin punto final (consulta de un tercero a Jenny; norma de la RAE). Commit de Jenny `0a1586b`.
- Unidad, sección por sección, con capturas a 1280 y 390 px (Playwright en una copia) después de cada cambio. Commits de Jenny `aacb3e7` y `6c91523`.
- Video con Magnific para «cómo llegar»: analizado y descartado (costos consultados: Kling 2.5, 650 créditos; Seedance 2.0 Mini, 1.400; Seedance 2.5, 7.900; no se generó nada). CTH ya tenía los reels; el de Altamira se revisó cuadro por cuadro en el Chrome de Jenny.
- Láser: PDF del protocolo de várices (EVLT) y video de armado del fabricante, revisados. Búsqueda web de las funciones del equipo (páginas de venta de Triangel en Made-in-China: información comercial, no clínica). CTH: el equipo está en la sede y falta armarlo; Fisiatría no se toca.
- `assets/app.js` (enlace «Ver cómo llegar») y `assets/equipo.js` (sin ecografía; OH Laboratorio) cambiaron: versiones `?v=20261214` y `?v=20261214b`.
- La enfermera Carmen no estaba en las piezas del 8 dic; Jenny la pide a CTH. La búsqueda en Drive con la cuenta conectada no encontró las piezas.
- El cierre va en un commit aparte.

## 15 dic 2026

- Ritual de inicio. Del grupo, nada nuevo para CTH: `cumbre-web` sin commits después del 8 dic (copia local, solo lectura); el 25 nov la Cumbre quitó su barra del grupo, decisión que no aplica a CTH. El Registro de cambios del plan común termina en la entrada del 10 dic. Al revisar el repositorio, git dejó otro archivo de bloqueo; se renombró a `.git/stale-maintenance-lock-15dic` (se puede borrar). Nada de hoy afecta a las otras marcas: no hay entrada nueva en el Registro.
- Prevención de complicaciones, sección por sección con capturas a 1280 y 390 px (Playwright en una copia). Commit de Jenny `4e15a5c`, que llevó también «Quiero que me contacten» en todo el sitio y la primera versión de `laser.html`.
- Láser: catálogo de Triangel en PDF (980 + 1470 nm, «Laseev») y video comercial del fabricante, revisados. Instrucciones de Jenny en texto pegado para la tarjeta del inicio y la página del láser; se hizo una página aparte (`laser.html`) y el láser va «Próximamente». Commits de Jenny `0152af4` y `84016dc`.
- Fisiatría convertida en la página de la consulta. Commit de Jenny `1ce2b4c`.
- Videos de Instagram en el Chrome de Jenny: 14 reels y un carrusel revisados cuadro por cuadro, y el texto de los 273 reels del perfil leído para clasificarlos. Instagram dejó de cargar páginas después de esa lectura: se cerró la pestaña sin insistir.
- Tabla de preguntas para la Dra. Milagros y el comité, creada como Sheet de Claude y redactada con Jenny pregunta por pregunta.
- El cierre va en un commit aparte, con Prevención (ecografía Doppler y láser), Unidad y Atención domiciliaria.

## 16 dic 2026

- Ritual de inicio. Del grupo, nada nuevo para CTH: `cumbre-web` sin commits después del 8 dic (copia local, solo lectura); el Registro de cambios del plan común termina en la entrada del 10 dic. Nada de hoy afecta a las otras marcas: no hay entrada nueva en el Registro.
- Jenny reenvió las respuestas de la Dra. Milagros del 10 dic (preguntas frecuentes y artículo): ya estaban aplicadas. En el correo de ese día venía también la respuesta sobre los hidrocoloides en el pie diabético, que había quedado como «sin respuesta»; aplicada hoy.
- Historias reales: tres casos de la Dra. Milagros (.docx), con instrucciones de Jenny en texto pegado. Fotos extraídas, sin duplicados ni logos, sin metadatos. Pruebas con Playwright a 1280 y 390 px: tarjetas, fichas, galería (flechas, etapas, ampliar, Esc) y enlaces. Commit de Jenny `f3f24e4`.
- Prevención, pregunta frecuente del láser y pie: commits `79ded0d` y `692915d`.
- Catálogo: fotos y textos de la tienda Shopify de CTH leídos en el Chrome de Jenny (`/products.json`), y fotos de medicalshields.com (API de la tienda); fotos bajadas del CDN de Shopify. Folleto de Covalon de ColActive® PLUS Ag por búsqueda web. Commits `4840775`, `73575f7`, `8143a03`, `4d28cb7`, `31299ec`, `dae88f1` y `a7163a0`.
- Fotos con IA en Magnific (GPT 2.6, 1:1, 2k; 135 créditos cada una, aprobadas por Jenny): Hydrocolloid delgado (v1 demasiado transparente, v2 más denso), Hydrocolloid sin borde (codo descartado, parecía una amputación; v2 sobre una quemadura leve), Silicone sin borde (v1 con la rodilla torcida, v2 corregida) y Silicone con borde Lite (espalda). 945 créditos en total. Todo en `trabajo/` con sus prompts. Commits `ee15851`, `e6388c2`, `31ac37e` y `512e10d`.
- El cierre va en un commit aparte.

## 17 dic 2026

- Ritual de inicio: repositorio limpio en `7dc9866`; nada nuevo del grupo en `cumbre-web` ni en el Registro de cambios.
- Respuestas de la Dra. Milagros en la tabla de preguntas, aplicadas con la aprobación de Jenny: ecografía Doppler como herramienta de detección (Prevención), láser sin várices (`laser.html`, Unidad, inicio), los tres Hydrocolloid en el formato nuevo (catálogo con las 19 fichas) y el artículo «¿Qué es un apósito?» con la cantidad de líquido del fabricante.
- Documentación corregida: la tarjeta del inicio en `ESTADO.md` y las quince páginas en `CLAUDE.md`.
- Pruebas a 1280 y 390 px: sin errores ni desborde.

## 21 dic 2026

- Ritual de inicio: repositorio limpio en `e61a8c4`, sin cambios en GitHub. Lo «subido por Duet» son las respuestas del comité en la hoja de preguntas (Google Sheets), no commits.
- Aplicado: preguntas frecuentes con la revisión de la Dra. Milagros del 20 dic (1, telemedicina y primera consulta); direcciones del comité en las 15 páginas; atención domiciliaria con todas las especialidades; fisiatría a domicilio; telemedicina por videollamada de WhatsApp.
- Por decidir con Jenny: escleroterapia y cicatrices, estética facial y equipo de luminiscencia.
- 17 dic (sin cierre ese día): video de la unidad de atención domiciliaria hecho con las fotos y el video de CTH (dos versiones; la segunda con textos grandes al estilo de los reels «Cómo llegar»); acceso al canal de YouTube y mensaje a CTH para invitar a `ethicalshields@gmail.com` como Editor (limitado).
- Pruebas a 1280 y 390 px en las 16 páginas: sin errores ni desborde.
- Inicio: sale «Fisiatría y terapia láser» del panel de Cuidamos tu herida (pedido de Jenny).
- Menú sin «Fisiatría» y carrito en el encabezado de las 15 páginas, con el número de productos del pedido (pedido de Jenny). Probado a 1280, 1100, 1024, 390 y 320 px: el carrito se ve en todas; a 320 px el inicio y Unidad siguen saliéndose 4 px, como antes.
- Cuarto caso en Historias reales: heridas glúteas después de extraer biopolímeros (de la web actual, pedido de la Dra. Milagros). La página de Shopify muestra nombre y cédula de la paciente: avisado a Jenny.
- Quinto caso en Historias reales: úlcera por presión sacra en un paciente con lesión medular (de la web actual). Con cinco casos, la rejilla pasa a tres por fila en computadora.
- Cabecera fija en las 15 páginas (pedido de Jenny). Probado a 1280 y 390 px: queda arriba al desplazarse, el menú se abre con la página bajada, el logo lleva al inicio y las anclas no quedan tapadas.
- Artículos de apósitos (pedido de Jenny): con Search Console (16 meses) y los textos actuales se propuso agruparlos. Jenny eligió tres artículos cortos: «¿Qué apósito usar en una herida?», «¿Cuál es la diferencia entre una gasa y un apósito?» y «¿Qué ponerse en una quemadura por fuegos artificiales?» (con la información del carrusel de quemaduras por pólvora de Medical Shields, sin sus imágenes). Borradores en un Doc de Claude, con tabla para la Dra. Milagros.
- Formato carrusel (Jenny): maqueta del de quemaduras en `trabajo/2026-12-21-articulo-quemaduras-carrusel/`, ocho láminas con el texto en HTML. Primero con dibujos SVG; Jenny pidió mejorar las imágenes: seis ilustraciones en Magnific (810 créditos, aprobados). Probado a 1280 y 390 px: sin errores, sin desborde, sin archivos rotos.
- Historias reales en una fila con flechas, como los videos (pedido de Jenny: en el teléfono se amontonaban). Probado a 1280, 1024, 390 y 320 px: dos, tres, cuatro y cuatro clics hasta el último caso; sin errores. Siguen igual dos cosas de antes: la miniatura rota del Short `AZMBD2HJwrI` y los 4 px de más del inicio a 320 px.
- Caso de biopolímeros (Jenny): título «Heridas de glúteos abiertas después de extracción de polímeros», y la foto de la tarjeta difuminada con «Imagen clínica · toca para ver» (también la misma foto en la galería: ahora todas están difuminadas).
- Fisiatría: reel de CTH del Dr. Carlos Blanca leído en el Chrome de Jenny (texto y cuadros del video). Foto realista de la consulta en Magnific (GPT 2.6, 135 créditos, aprobados; salió bien a la primera) y textos nuevos sobre cicatrices que limitan el movimiento. Jenny pidió permiso para usar el reel en la página.

## 23 dic 2026 (cierre)

- Repositorio limpio y publicado en `6d4dcc4`. Commits del 21 dic: `929bd29` y `7dd2763` (comité y Dra. Milagros, menú y carrito), `6b42c42`, `ceb47ee` y `3df0e3a` (casos de biopolímeros y úlcera sacra, cabecera fija), `16c1cf1` (maqueta del carrusel de quemaduras), `5d8d28a` (Historias reales con flechas; caso de glúteos) y `6d4dcc4` (Fisiatría).
- Créditos de Magnific gastados el 21 dic: 945 (seis ilustraciones del carrusel, 810; foto de Fisiatría, 135). Todo con su prompt en `trabajo/`.
- Queda abierto, en `PENDIENTES.md`: validación de la Dra. Milagros (artículos cortos y carrusel de quemaduras, textos nuevos de Fisiatría); decisión de Jenny sobre «¿Qué es un apósito?» (propio, como el 9 dic, o unido a «¿Qué apósito usar en una herida?»); carruseles de los otros dos artículos; permiso para usar el reel del Dr. Carlos Blanca; invitación al canal de YouTube; fotos originales de los casos de biopolímeros y úlcera sacra.
- Nada de estos días afecta a las otras marcas: no hay entrada nueva en el Registro de cambios del plan común.

## 23 dic 2026 (sesión nueva) y 29 dic 2026 (cierre)

- Ritual de inicio: repositorio limpio en `1ad6e98`; nada nuevo del grupo que afecte a CTH.
- Shopify (sitio actual), en el Chrome de Jenny y con su aprobación: nombre y cédula de la paciente retirados del caso de biopolímeros, y descripción para Google escrita. Search Console: «Borrar fragmento» y «Solicitar indexación» para ese caso y para «Casos Clínicos de Éxito», cuya copia en Google también los tenía. Comprobado el 29 dic: las dos solicitudes aparecen como «Borrada», último rastreo el 23 dic, sin la cédula.
- Jenny confirma que la Dra. Milagros ya aprobó los casos y todos los artículos, y que «¿Qué es un apósito?» queda como artículo propio.
- Carruseles de «¿Qué apósito usar en una herida?» y «¿Cuál es la diferencia entre una gasa y un apósito?», con cinco ilustraciones de Magnific (675 créditos, aprobados; todas a la primera). Ajuste del mensaje de WhatsApp del de quemaduras.
- 29 dic: los tres artículos pasan de `trabajo/` a `aprende/<slug>/` y quedan enlazados desde «Aprende» en el inicio. Probado a 1280 y 390 px, sin errores.
- Inventario SEO: los 11 casos clínicos pasan de «Por decidir» a «Conservar» (decisión del 9 dic, que no se había pasado a la tabla).
- Siguen esperando: validación de Fisiatría, permiso del reel del Dr. Carlos Blanca, invitación al canal de YouTube, fotos originales de los dos casos y respuestas del comité (7, 8, 12, 14 y 16).
- Nada de esto afecta a las otras marcas: no hay entrada nueva en el Registro de cambios del plan común.

## 1 ene 2027

- Fichas de la Dra. Marianela Rojas, el Dr. Jesús Lozada y Carmen Ayala (piezas de CTH enviadas por Jenny) en `assets/equipo.js`, con sus retratos; vuelven los botones «Cirugía plástica» y «Medicina interna e infectología». `equipo.js?v=20270101` en las tres páginas que lo cargan.
- Mensaje de Jenny sobre los médicos sin ficha; la Dra. Milagros responde que todavía no se publican: el equipo queda con las siete personas que ya tienen ficha.
- «Aprende»: cabecera y pie en los artículos, página de «¿Qué es un apósito?» y lista de los 30 artículos que se conservan. «Abierto ahora» en Unidad y en el pie. Fotos grandes en WebP y carga diferida. «Escríbenos» de Preguntas frecuentes abre WhatsApp. `app.js`, `equipo.js` y `grupo.js` con `?v=20270101`.
- Más tarde, con las visitas de Search Console, Jenny decide no pasar los otros 26 artículos del blog: se quita la lista por temas y «Aprende» queda con cuatro. Destinos propuestos en el inventario SEO. Lo mismo con las 11 páginas de casos clínicos: en la web nueva van solo los de Historias reales.
- Productos: 19 páginas propias en `products/`, creadas con `herramientas/generar-productos.js`, con el precio en los datos para Google. Enlaces del catálogo, del pedido y de los artículos cambiados a estas páginas. `productos.js`, `pedido.js` y `productos-pagina.js` con `?v=20270101b`. Probado a 1280 y 390 px, las 74 presentaciones: sin errores, sin desborde, sin enlaces ni imágenes rotas.
- Redirecciones preparadas en `docs/preparado-migracion/` (81 reglas y `404.html`), con `herramientas/generar-redirecciones.js`. Probadas con el simulador de Cloudflare: 122 comprobaciones, sin fallas. Después, con la sesión de Jenny en Shopify, se leyeron las 53 que ya existían (sin cambiar nada) y se agregaron: 144 reglas.
- Política de privacidad: borrador para el abogado de CTH, en un Doc y en `politica-de-privacidad.html`, con el aviso «Borrador en revisión legal». El enlace del pie de todas las páginas lleva a ella.
- Términos y condiciones: borrador con el mismo formato (`terminos-y-condiciones.html` y Doc), a partir de lo que publica Shopify (términos, reembolsos y envíos) y de cómo funcionan los pedidos por WhatsApp.
- Videos: los seis Shorts aprobados por el comité que ya están en el canal, colocados en Unidad, Atención domiciliaria, Telemedicina y Prevención. «Cómo llegar» de las dos sedes abre su reel de Instagram.
- Corporativo: «Lo que gana la organización» con nueve preguntas (cinco de empresa y cuatro de aseguradora). Va de primera. Sin corchetes en la página, y el formulario abre WhatsApp o el correo.
- Cuidamos tu piel: fuera péptidos, otros servicios y beneficios; quedan tres áreas. Foto del encabezado con IA (Magnific, GPT 2.6): láser en la cara, en el consultorio de CTH.
- Últimos espacios vacíos: Prevención, zonas de Atención domiciliaria, fecha de la Cumbre en el inicio y foto de `laser.html` con IA (135 créditos).
- Enlaces: «Conocer la Cumbre», el logo del grupo, Ethical Shields AI y las cuatro tarjetas de heridas del inicio, que no llevaban a ninguna parte.
- El menú del encabezado va directo a cada página, en las 41 páginas. Franja en Unidad hacia domicilio y telemedicina.
- Cierre: documentos al día y lista «Qué falta para publicar» en `PENDIENTES.md`.
- Para las otras marcas: en CTH, el logo del grupo y Ethical Shields AI ya llevan enlace. Queda a criterio de Jenny si la Cumbre hace lo mismo (ese chat lo lleva ella).
