# ESTADO — Rediseño web de CTH

Última actualización: 1 ene 2027, cierre (web sin espacios vacíos, 41 páginas; productos, redirecciones y textos legales preparados para publicar).

## Dónde estamos

- **Fase actual:** propuesta de diseño con el inicio en **cuatro módulos** y **siete landing pages**. El 11 nov entraron las primeras respuestas de CTH y el texto de la Dra. Milagros sobre el equipo y los equipos (láser, fisiatría con láser, ecografía y Doppler).
- **Publicada en:** https://cuidamostuheridainfo.github.io/cth-web-propuesta/ (con `noindex`). Último commit del 1 ene antes de la revisión final de los documentos: `31492da`. Antes, `1ad6e98` (23 dic). El trabajo del 23 y el 29 dic va en un solo commit: «Aprende: tres artículos en carrusel enlazados desde el inicio; cierre del 29 dic». Antes, `6d4dcc4` (21 dic, Fisiatría). El 21 dic hubo ocho commits, de `929bd29` a `6d4dcc4` (ver `BITACORA.md`); el cierre del 23 dic va en un commit aparte. El 17 dic se publicó `e61a8c4`. El 16 dic hubo 14 commits, de `f3f24e4` (Historias reales) a `a7163a0` (fotos de uso primero en el catálogo), ver `BITACORA.md`; este cierre va en un commit aparte. El cierre del 15 dic fue `2db16c0`. El 15 dic hubo cuatro commits: `4e15a5c` (terapia láser con página propia, Prevención con etapas y «Quiero que me contacten»), `0152af4` (tarjeta del inicio y «Un equipo, muchos usos»), `84016dc` (título del láser) y `1ce2b4c` (Fisiatría); este cierre va en un commit aparte, con Prevención (ecografía Doppler y láser), Unidad y Atención domiciliaria (ecografía Doppler a domicilio). El 14 dic hubo tres commits: `0a1586b` (títulos sin punto final), `aacb3e7` y `6c91523` (Unidad revisada); este cierre va en un commit aparte. Antes, `878544d` (10 dic). El 10 dic se publicaron `30c3c86` (Telemedicina, con el cierre del 9 dic), `232f3d4` y `86a727f` (CovaWound Silicone con borde); el resto del 10 dic, con este cierre, va en un solo commit: «Telemedicina, preguntas frecuentes validadas y catálogo Covalon (10 dic)». El 9 dic hubo seis commits (de `963d1d0` a `76637d4`, ver `BITACORA.md`). El 8 dic se cerró con `47f54be`. El 8 dic hubo 12 commits (de `b67e9ef` a `00779fb`, ver `BITACORA.md`). Antes, `dffc0d7` (7 dic, video del inicio en pausa), `1cdd44d` (7 dic, los 22 precios que faltaban), `a58d58a` (7 dic, descripciones del fabricante y «Ver más»; también subió la carpeta `trabajo/`) y `50cff19` (4 dic, catálogo por niveles). El 4 dic se hizo por error en `cumbre-web` el commit `c89f1cc` con el mensaje de CTH; su contenido son documentos de la Cumbre (ver `BITACORA.md`).
- **No se publica todavía como sitio final:** el diseño y el contenido están listos; faltan las respuestas de otros y la fecha (ver «Qué falta para publicar» en `PENDIENTES.md`).
- **Documento de diseño completo:** Doc de Claude (enlace en `CLAUDE.md`), secciones 1 a 14. No se actualizó el 9 nov; la estructura vigente es la de este archivo y `DECISIONES-VIGENTES.md`.
- **Propuesta del área corporativa (9 nov):** Doc de Claude «CTH Corporativo — Propuesta para desarrollar el área de servicios a empresas»: https://claude.ai/artifact/B64YgbKyJW7if5Zo7WPfvW. Es para presentarla a CTH; contiene análisis comercial interno y **no** se sube a este repositorio público.
- **Ethical Shields Group (19 nov):** CTH es una de las cuatro empresas del grupo (antes «Grupo Medical Shields»). El logo es «Evolución de origen», con el descriptor «Salud · Tecnología · Innovación». **El encabezado y el pie del grupo se ven siempre** (pedido de Jenny el 19 nov; decisión cerrada el 20 nov), con `assets/grupo.js` y `assets/grupo.css`. El pie tiene las mismas medidas que el de la Cumbre. La sección del ecosistema, los puentes y el bloque del grupo en Corporativo siguen reservados e invisibles hasta la migración a Cloudflare Pages. Fuente de lo del grupo: `cumbre-web/docs/DECISIONES-VIGENTES.md`; el plan común «Grupo Medical Shields: un solo ecosistema web» está desactualizado desde el 11 nov (ver `DECISIONES-VIGENTES.md`).
- **Hosting (19 nov):** el sitio final irá a Cloudflare Pages (plan gratuito), no a Netlify. Primero se migra la Cumbre; después, CTH.
- El 9 nov se publicó la propuesta para la revisión del comité.
- 11 nov: llegaron las respuestas a los puntos 2, 3 y parte del 4 del mensaje del 30 oct (detalle en `PENDIENTES.md`). El logo del grupo quedó elegido el 16 nov (completado). El feedback de Social Media todavía no llega.

## 1 ene 2027

- **Tres personas más en el equipo de Unidad,** con las piezas que envió CTH: Dr. Jesús Lozada (cirugía plástica, jueves de 8:00 a. m. a 12:00 p. m.), Dra. Marianela Rojas (medicina interna e infectología, jueves de 8:00 a. m. a 12:00 p. m.) y Carmen Ayala (enfermera, coordinadora de la Unidad, lunes a viernes de 8:00 a. m. a 5:00 p. m.). Son siete personas publicadas.
- Vuelven los botones «Cirugía plástica» y «Medicina interna e infectología». Los tres salen también en «Cuidado de heridas».
- Servicios: los de sus piezas. Retratos recortados de las piezas, en `assets/equipo/`.
- **«Aprende» completo:** los tres artículos en carrusel llevan la cabecera, el menú, el carrito y el pie del sitio; página nueva de «¿Qué es un apósito?» (texto aprobado por la Dra. Milagros, más el aviso del hidrocoloide en el pie diabético), y `aprende/index.html`, adonde lleva «Ver todos los artículos», con esos cuatro artículos. Los otros 26 del blog no se pasan a la web nueva (Jenny, 1 ene): 64 visitas de Google en 16 meses.
- **«Abierto ahora»:** en las dos sedes de Unidad y en el pie de todas las páginas, con la hora de Caracas. CTH no atiende el 1 de enero, el 1 de mayo, el 24 de junio, el 5 de julio, el 12 de octubre ni el 25 de diciembre: esos días, los fines de semana y fuera de horario no se muestra nada.
- **Imágenes más livianas:** fotos grandes en WebP (las de Atención domiciliaria, Telemedicina, Fisiatría, Corporativo, Cumbre y los artículos pesan menos de la mitad), carga diferida de las que están más abajo y medidas declaradas.
- **Arreglos menores:** «Escríbenos» de Preguntas frecuentes abre WhatsApp (antes apuntaba a su propia sección); año del pie, 2027.
- Pruebas con Playwright en las 20 páginas a 1280 y 390 px: sin errores, sin desborde, sin enlaces internos ni imágenes rotas.
- **Productos con página propia:** 19 en `products/`, con precio en los datos para Google.
- **Redirecciones y página de error** listas en `docs/preparado-migracion/` (144 reglas, con las 53 que ya tenía Shopify).
- **Historias reales:** en la web nueva van solo esos casos; las 11 páginas de casos clínicos de Shopify no se pasan.
- **Política de privacidad y términos:** borradores en la web y en Docs para el abogado; las ocho preguntas de CTH, en otro Doc. Los tres están enviados.
- **Videos:** los Shorts aprobados en Unidad, Atención domiciliaria, Telemedicina y Prevención; «Cómo llegar» de las dos sedes abre su reel de Instagram.
- **Corporativo:** «Lo que gana la organización» va de primera, con cinco preguntas de una empresa y cuatro de una aseguradora; las aseguradoras reciben reportes solo con la autorización del asegurado; el formulario abre WhatsApp o el correo.
- **Cuidamos tu piel:** tres áreas (láser, dermatología y cosmetología) y foto con IA del láser en la cara. **Terapia láser:** foto con IA del láser en el hombro. Las dos, en un consultorio de CTH y con «Imagen ilustrativa» (135 créditos cada una).
- **Sin espacios vacíos:** los únicos corchetes que quedan son los de la política y los términos.
- **Enlaces:** el logo del grupo abre ethicalshieldsgroup.com; Ethical Shields AI, ethicalshields.ai (está en demo; Jenny la está cambiando); «Conocer la Cumbre», cumbrechp.org; las tarjetas de heridas del inicio llevan a un caso o a un artículo.
- **Menú del encabezado:** cada opción abre su página (Corporativo, Unidad, Prevención, Productos y Aprende); «Nosotros» sigue en la sección de la Cumbre del inicio. En Unidad, la franja «¿No puedes venir a la Unidad?» lleva a Atención domiciliaria y Telemedicina.

## 23 y 29 dic 2026

- **«Aprende» con tres artículos en carrusel (29 dic, Jenny):** las tarjetas del inicio llevan la portada de cada artículo y lo abren: «¿Qué ponerse en una quemadura por fuegos artificiales?» (primero, por las fechas), «¿Qué apósito usar en una herida?» y «¿Cuál es la diferencia entre una gasa y un apósito?». Salen por ahora «Causas de las úlceras por presión y cómo prevenirlas» y «Guía para el cuidado de heridas», que no tienen página.
- **Dónde están:** `aprende/<slug>/index.html`, con el mismo slug del blog actual (`consejos-en-caso-de-quemaduras`, `que-aposito-usar-en-una-herida`, `diferencia-entre-aposito-y-gasa`) y sus ilustraciones en `img/`. En `trabajo/` quedan los prompts; el enlace viejo de la maqueta de quemaduras lleva a la página nueva.
- **Dos carruseles nuevos (23 dic):** ocho y seis láminas, con los textos aprobados resumidos por lámina, fotos del catálogo y cinco ilustraciones de Magnific (675 créditos). Llevan dos avisos del catálogo: hidrocoloide en el pie diabético y contraindicaciones de ColActive® PLUS.
- **WhatsApp de los artículos:** «Hola, quiero agendar una cita», con los códigos `WEB-APRENDE-1` (apósito), `WEB-APRENDE-2` (gasa) y `WEB-APRENDE-3` (quemaduras). El de quemaduras decía «me quemé con pólvora»; se cambió por la regla de no poner datos clínicos.
- **Datos personales en el sitio actual (Shopify), corregido el 23 dic:** la página del caso de biopolímeros mostraba el nombre y la cédula de la paciente. Se quitaron del texto y se escribió una descripción para Google sin esos datos. También salían en «Casos Clínicos de Éxito», que repite el caso. En Search Console se pidió borrar el fragmento viejo y volver a leer las dos páginas; Google las leyó el mismo día y el 29 dic su copia ya no tiene la cédula. En el texto de los demás casos, las páginas y 30 artículos no se encontraron más cédulas ni nombres de pacientes en los casos (no se revisó el interior de las fotos).
- **Aprobaciones (Jenny, 23 dic):** la Dra. Milagros ya evaluó y aprobó los casos y todos los artículos, los de la página actual y los de la nueva. Los pacientes dieron permiso para usar sus casos sin exponer sus nombres.
- Pruebas con Playwright a 1280 y 390 px (sección «Aprende» y los tres artículos, lámina por lámina): sin errores, sin desborde, sin imágenes rotas.

## 21 dic 2026

- **Fisiatría (Jenny):** foto del encabezado hecha con IA (Magnific, GPT 2.6, 135 créditos), con «Imagen ilustrativa»: una fisiatra mide con un goniómetro cuánto dobla la rodilla un paciente en la silla de consulta verde menta (`assets/fisiatria-consulta.jpg`). Del reel de CTH del Dr. Carlos Blanca (Medicina Física) se tomó también información: «cicatrices que limitan el movimiento» en la lista de lo que se atiende, la tarjeta nueva «Cicatrices que limitan el movimiento» y la evaluación funcional en «Evaluación de tu caso». Textos ya validados por la Dra. Milagros (confirmado por Jenny el 1 ene 2027).
- **Historias reales en una fila con flechas (Jenny):** las tarjetas ya no se apilan en el teléfono; se pasan con las flechas (debajo de la fila) o con el dedo, como los videos. Tres a la vista en computadora, dos en tableta, una en teléfono con el borde de la siguiente. Las flechas se desactivan en los extremos y se ocultan si todos los casos caben. Cambio en `assets/casos.css` y `assets/casos-pagina.js`; la ficha del caso no cambia. Probado a 1280, 1024, 390 y 320 px.
- **Artículos de Aprende en carrusel (Jenny):** maqueta del artículo de quemaduras por pólvora en `trabajo/2026-12-21-articulo-quemaduras-carrusel/` (fuera de la web; ninguna página enlaza ahí). Ocho láminas que se pasan con el dedo, las flechas o los puntos: portada, tres pasos de qué hacer, qué no hacer, cuándo ir al médico, productos (Platsul-A crema y aerosol, CovaWound Hydrocolloid) y WhatsApp (`WEB-BLOG-QUEMADURAS`). El texto va en HTML, no dentro de la imagen. Ilustraciones nuevas de Magnific con los colores de CTH. Textos pendientes de la Dra. Milagros; los otros dos artículos (apósito y gasa) se harán igual cuando se apruebe este.
- **Preguntas frecuentes (Dra. Milagros, 20 dic):** «¿Qué tipos de heridas atienden?» empieza por las heridas posoperatorias; la de telemedicina habla del cuidado de la herida, de coordinar las indicaciones con quien hace las curaciones y de la videollamada de WhatsApp (sale «Escríbenos para conocer el precio…»); la primera consulta incluye valoración, diagnóstico y plan de tratamiento, y la curación cambia el precio (sale «También puedes pedir solo la valoración»).
- **Direcciones del comité (pregunta 9), en las 18 apariciones de cada sede:** «Centro Clínico Profesional Caracas (anexo de Clínicas Caracas), piso 13, consultorio 1308» y «Av. Francisco de Miranda, Edificio Banco del Orinoco, local 1, dentro de OH Laboratorio, diagonal al Centro Plaza, Urb. La Floresta».
- **Atención domiciliaria:** debajo de «Qué hacemos en tu casa», una línea dice que las demás especialidades de la Unidad, incluida la fisiatría, también atienden en casa, con enlace a las especialidades.
- **Fisiatría:** se da en las dos sedes y a domicilio; sale el corchete pendiente. Por telemedicina, solo cuidado de heridas (comité).
- **Telemedicina:** «Qué necesitas para conectarte: un teléfono con WhatsApp. La consulta es por videollamada.»
- **YouTube (17 dic):** CTH dio acceso al canal para que Jenny suba y programe los videos; como la cuenta de CTH pide el código a sus teléfonos, Jenny pidió por WhatsApp que inviten a `ethicalshields@gmail.com` como Editor (limitado). Video de la unidad (40 s, vertical, música de Magnific) listo en `Documents\CTH WEB\videos\CTH-Atencion-domiciliaria-unidad-v2.mp4`, para subirlo cuando llegue la invitación.
- **Historias reales: cuarto caso, heridas glúteas después de extraer biopolímeros** (pedido de la Dra. Milagros), tomado de la página de la web actual (`/pages/heridas-gluteas-bilateral-abiertas-dehiscente`) con el formato de los otros tres: tarjeta con la foto de los apósitos colocados, ficha en `caso.html?c=gluteas-biopolimeros` y siete fotos (500 × 307 px, sin metadatos; todas difuminadas; desde el 21 dic también la de los apósitos, que es la de la tarjeta, por pedido de Jenny, con el título «Heridas de glúteos abiertas después de extracción de polímeros»). Sin nombre ni documento. El texto dice que la cicatrización final se logró con cirugía plástica en el Hospital Vargas. Las tarjetas pasan a cuatro por fila (dos en tableta, una en teléfono). Textos aprobados por Jenny (21 dic).
- **Historias reales: quinto caso, úlcera por presión sacra en un paciente con lesión medular** (pedido de Jenny), de la página actual `/pages/ulcera-por-presion-sacra-y-testicular`: ficha en `caso.html?c=upp-sacra`, cuatro fotos (240 px de ancho, todas difuminadas), atención a domicilio, cicatrización en tres semanas. El documento solo sigue la úlcera sacra; la testicular queda en el diagnóstico. Con cinco casos, tres tarjetas por fila en computadora. Textos aprobados por Jenny.
- **Cabecera fija (Jenny):** en las 15 páginas, el logo, el menú, «Preguntas frecuentes» y el carrito quedan arriba al desplazarse (clase `cab-fija`, `position: sticky`). El logo lleva al inicio. `scroll-padding-top: 100px` para que los enlaces a secciones no queden tapados. La barra del grupo y el aviso de propuesta se van con el desplazamiento.
- **Menú:** sale «Fisiatría» (Jenny) en las 15 páginas.
- **Carrito en el encabezado (Jenny):** botón redondo con el carrito al final del menú (en el teléfono, junto a «Menú»), en las 15 páginas. Lleva a `pedido.html`, que ya arma el pedido y lo envía por WhatsApp, y muestra en verde cuántos productos tiene el pedido (se lee del navegador; sin pedido no hay número). `assets/app.js` cuenta y se actualiza cuando `assets/pedido.js` agrega algo (evento `cth-pedido`); versión `app.js?v=20261221`.
- **Inicio:** en el panel de Cuidamos tu herida sale la opción «Fisiatría y terapia láser» (Jenny): ya está explicada en su tarjeta. Quedan Unidad, Atención domiciliaria y Telemedicina.
- Pruebas con Playwright a 1280 y 390 px en las 16 páginas: sin errores, sin desborde, sin archivos rotos.

## 17 dic 2026

- **Respuestas de la Dra. Milagros** en la tabla de preguntas (1, 2 y 4) y un «sí» del comité a los videos (5). El resto de la tabla llega después.
- **Prevención:** la ecografía Doppler se presenta como herramienta de detección («permite identificar riesgos o alteraciones en la circulación…»).
- **Láser sin tratamiento de várices** (se ofrecerá a mediano o largo plazo, cuando haya quirófano): sale la tarjeta de `laser.html`, el punto de «¿Para qué sirve?» de Unidad y la palabra en la tarjeta del inicio. En Prevención las várices siguen como motivo para la ecografía Doppler.
- **Catálogo: las 19 fichas con el mismo formato.** Los tres Hydrocolloid con nombre de Shopify, Beneficios y Usos, exudado leve a moderado según Covalon (la Dra. Milagros pidió usar lo del fabricante) y el aviso del pie diabético.
- **Artículo «¿Qué es un apósito?»** (Doc de Claude): espuma «leve a abundante, según el modelo» e hidrocoloide «leve a moderado, sin infección», como el catálogo.
- **Imagen del sacro:** confirmada por la Dra. Milagros.
- Pruebas con Playwright a 1280 y 390 px (inicio, láser, Prevención, Unidad y los tres Hydrocolloid): sin errores, sin desborde, sin archivos rotos.

## 16 dic 2026

- **Historias reales, con tres casos de éxito** de la Dra. Milagros: úlcera de pie diabético con tendón expuesto, úlcera venosa de gran extensión y heridas en ambas piernas tras el doble sismo (atención a domicilio). En el inicio, tres tarjetas (foto, categoría, título, descripción, resultado y «Ver caso completo»); cada caso tiene su ficha en `caso.html?c=<id>` con Información clínica, El desafío, Nuestro abordaje, El resultado, Resultado destacado, galería «Evolución de la herida» por etapas (flechas, deslizar, ampliar), llamado a WhatsApp (`WEB-CASOS`) y aviso. Contenido en `assets/casos.js`, separado del diseño. Textos de Jenny, en el lenguaje de la Dra. Milagros. Sin nombres ni datos que identifiquen a los pacientes; fotos sin metadatos y con nombres neutros (`assets/casos/`). La tarjeta testimonio entre corchetes salió.
- **Hidrocoloides en pie diabético:** la Dra. Milagros respondió el 10 dic (había quedado como «sin respuesta»): solo con indicación de un especialista. Aviso siempre visible en los tres Hydrocolloid.
- **Prevención cerrada:** «¿Por qué prevenir?» con texto de Jenny, después de «Cómo funciona», con botón «Solicitar una valoración preventiva». «Dónde te atendemos» y el cierre quedan como estaban. La tarjeta «Cuidamos tu piel» espera al comité. Sigue pendiente la imagen de Jenny para el encabezado.
- **Pregunta frecuente del láser:** «Hacemos ecografía Doppler. La terapia láser para heridas y fisiatría estará disponible próximamente.» **Pie de las 15 páginas:** «Terapia láser y fisiatría».
- **Cuidamos tu piel y Corporativo:** no se tocan hasta tener la información del comité.
- **Catálogo:** 16 de 19 fichas completas y con el mismo formato (Beneficios y Usos; ColActive® PLUS sin plata, además Aplicación). ColActive® PLUS Ag con descripción completa (texto de Jenny y folleto de Covalon) y contraindicación. Platsul-A crema, aerosol y Platsul® Ag con nombre de Shopify, subtítulo y secciones. Faltan los tres Hydrocolloid (cantidad de líquido, Dra. Milagros).
- **Fotos del catálogo:** 15 fotos de la tienda Shopify de CTH (incluida la de uso de SurgiClear®) y cuatro hechas con IA (Hydrocolloid delgado en el tobillo, Hydrocolloid sin borde sobre una quemadura leve, Silicone sin borde en la pierna y Silicone con borde Lite en la espalda; 945 créditos con las correcciones). La foto de uso va primero en la ficha y en la tarjeta; las familias de Covalon también. medicalshields.com no tenía fotos de uso nuevas.
- Pruebas con Playwright a 1280 y 390 px después de cada cambio: sin errores, sin desborde, sin enlaces internos ni fotos rotas.

## 15 dic 2026

- **«Quiero que me contacten»** en todos los botones del sitio (14 en 9 páginas), en lugar de «Prefiero que me contacten».
- **Prevención de complicaciones,** sección por sección: encabezado nuevo con el texto de Jenny («¿Tienes una herida reciente o una cirugía programada?»), sección nueva «Te acompañamos en cada etapa de tu cicatrización» (herida reciente, cirugía programada, después de operarse). «Cuándo prevenir» se probó con dos tarjetas y volvió a las tres. «Cómo funciona» sin cambios. La ecografía Doppler pasa antes del láser, con texto de Jenny; el láser lleva «Próximamente», texto de Jenny y enlace a `laser.html`.
- **Terapia láser, página nueva `laser.html`:** encabezado «Láser terapéutico para el dolor, la rehabilitación y el cuidado de heridas», «¿Cómo puede ayudarte la terapia láser?», «Un equipo, muchos usos» (fisioterapia, várices y estética corporal, del catálogo de Triangel que envió Jenny) y cierre en ficha verde claro. Todo «Próximamente». Foto del equipo pendiente. El video del fabricante (comercial de Triangel, en inglés, 848 px, con cirugías que CTH no hace) no se usa.
- **Inicio:** la tarjeta pasa a «Terapia láser y fisiatría», con el diseño de las demás; en el panel, «Conoce la terapia láser» y «Consulta de fisiatría».
- **Fisiatría:** pasa a ser la página de la consulta; sale «Quién te atiende»; el láser, «Próximamente».
- **Ecografía Doppler también a domicilio:** dicho en Unidad y en Atención domiciliaria.
- **Ficha «Heridas que tratamos» del láser:** se pidió agregar más tipos de heridas; ni el catálogo ni el protocolo del fabricante los nombran, y queda como la escribió la Dra. Milagros.
- **Videos de Instagram:** revisados 14 reels y un carrusel en el Chrome de Jenny, y clasificados los 273 reels del perfil por su texto. Selección de siete para la web, como Shorts (ver `DECISIONES-VIGENTES.md`); borrador del mensaje a Social Media dado a Jenny.
- **Tabla de preguntas** para la Dra. Milagros y el comité (Sheet de Claude, enlace en `CLAUDE.md`), con el contexto de cada pregunta.
- Pruebas a 1280 y 390 px después de cada cambio: sin errores, sin desborde y sin enlaces internos rotos.

## 14 dic 2026

- **Títulos sin punto final** (norma de la RAE): los dos del inicio que lo tenían (portada y cierre). Regla nueva en `CLAUDE.md`.
- **Unidad revisada completa,** sección por sección con Jenny. Quedó así: encabezado («Equipo multidisciplinario y personal dedicado a darte la mejor atención. Equipos de última generación.») con los dos videos «Cómo llegar», Nuestras sedes, Tratamos heridas, Ecografía Doppler, Láser (próximamente), Una unidad multidisciplinaria, Cómo te atendemos, ¿Tienes dudas? y el cierre. Salen «Dónde te atendemos» y «¿Por qué elegir la Unidad?» por redundantes. En el teléfono pasó de unos 12.200 a unos 9.900 píxeles de alto.
- **Videos «Cómo llegar»:** en lugar de las dos fotos verticales del encabezado, uno por sede, con portada provisional y «[video pendiente]». CTH tiene los reels (Altamira, Instagram 31 ago, 47 s, recorrido real hasta la puerta del consultorio; y San Bernardino) y está pidiendo los originales. En «Nuestras sedes», «Ver cómo llegar ↑» sube al video de esa sede y lo reproduce (`assets/app.js`). Sin Google Maps ni Waze. Se descartó hacer el video con Magnific: un mapa o un edificio inventados no sirven para guiar.
- **Láser:** el equipo (Triangel, láser de diodo 980 + 1470 nm; protocolo de várices y video de armado del fabricante, enviados por Jenny) ya está en San Bernardino, pero falta armarlo. En Unidad la sección dice «Próximamente», con Heridas que tratamos, ¿Cómo actúa?, ¿Para qué sirve? (heridas, fisiatría y dolor, várices, cuidado de la piel) y Ventajas, en fichas blancas. Fisiatría, el inicio, Prevención y la pregunta frecuente no se tocan (CTH).
- **Ecografía Doppler** (nombre correcto): ya se hace, en San Bernardino; va antes del láser y sale de los botones de especialidades. Corregido también en Prevención y en la pregunta frecuente.
- **OH Laboratorio:** se presenta como aliado (procesa los exámenes), en el panel de laboratorio de Unidad.
- Las dos sedes tienen todas las especialidades; el láser y la ecografía, solo San Bernardino.
- Pruebas a 1280 y 390 px después de cada cambio: sin errores, sin desborde y sin enlaces internos rotos.

## 10 dic 2026

- **Telemedicina completa:** sale «Cuándo te sirve»; «¿Por qué elegir la telemedicina?» con tres tarjetas (Consulta sin traslados, Orientación para tu caso, Seguimiento de tu tratamiento). La página dice que el especialista **orienta**, no que indica el tratamiento (como la pregunta frecuente). Foto con IA: una señora con su hijo adulto en videollamada con el especialista, «Imagen ilustrativa» (135 créditos; se borró una bandera que el modelo agregó). El botón «Preguntas frecuentes» abre la de telemedicina. Falta la plataforma y los requisitos para conectarse.
- **Preguntas frecuentes validadas por la Dra. Milagros** (las 12), con sus cambios: «heridas posoperatorias agudas y complicadas, incluidas las que no cierran»; en telemedicina, «el especialista» y la coordinación con el personal que hace las curas; «En la sección Productos»; sale «Con el láser solo se siente un calor suave». Sin avisos de «Por validar».
- **Artículo «¿Qué es un apósito?»:** corregido en su Doc con la revisión de la Dra. Milagros (espuma, hidrocoloide, «cicatrizar», señal de 21 a 28 días, enlace al artículo de la gasa). Quedan dos puntos por confirmar con ella (ver `PENDIENTES.md`).
- **Catálogo: 13 de 19 subfamilias con nombre de Shopify, texto aprobado y fotos.** Hoy: los cuatro CovaWound™ Silicone, los dos Foam, SuperAbsorbent, IV Clear® y SurgiClear®. Faltan los tres Hydrocolloid (esperan a la Dra. Milagros) y los tres Platsul (esperan los prospectos de Venezuela).
- **Fotos y usos por presentación:** cada medida puede mostrar solo sus fotos y su propio texto de usos (talón y sacro). Las fotos salen de las fichas de Shopify de CTH y de medicalshields.com, sin costo; la del sacro en uso se hizo con IA (135 créditos), con «Imagen ilustrativa».
- **Dolor:** la Dra. Milagros confirmó que los apósitos CovaWound y ColActive ayudan a aliviar el dolor (no son analgésicos). Cerrado lo de «reduce el dolor».
- **Avisos en IV Clear® y SurgiClear®:** «No se usa si hay alergia o sensibilidad a la clorhexidina o a la plata» (en IV Clear, además, «Lo coloca el personal de salud»), siempre visibles. Por confirmar con las instrucciones de uso.
- **Precios:** el catálogo usa la «Lista de precios DISTRIBUIDOR» de CTH; Shopify cobra 30 % más en todos los que se compararon. Jenny lo pregunta; no se cambia nada.
- Pruebas a 1280 y 390 px después de cada cambio, con los 74 productos abiertos uno por uno: sin errores ni desborde.

## 9 dic 2026

- **Search Console, las cuatro decisiones cerradas:**
  - artículos repetidos: se unen los de colágeno; «¿Qué es un apósito?» se conserva como artículo propio (Google lo muestra para esa búsqueda, posición 5,7);
  - casos clínicos: no se retiran, se editan y llegan otros nuevos de la Dra. Milagros (cambiado el 1 ene 2027: solo van los de Historias reales);
  - los 16 productos de minoristas: 410 al migrar;
  - preguntas frecuentes: repartidas en servicios, productos y cuidados.
- **Preguntas frecuentes:** 12 en una sola lista (antes 29, repartidas en siete temas). Los enlaces de otras páginas abren la pregunta que corresponde. Por validar con la Dra. Milagros: https://claude.ai/artifact/4pu71gSXBqzqUMFiCdVA4F.
- **Artículo «¿Qué es un apósito?»:** borrador listo, por revisar Jenny y validar la Dra. Milagros: https://claude.ai/artifact/JJBbthPspHbeZynMxDJjVU.
- **Especialistas:** se publican solo los cuatro con ficha de CTH; con los demás no hay acuerdo todavía.
- **Atención domiciliaria:** textos de Jenny, página más corta y carrusel con dos fotos hechas con IA («Imagen ilustrativa»). Falta la foto real de la unidad móvil y las zonas.
- **Lista «Web» de YouTube:** conectada; trae los siete Shorts que ya se mostraban. La tarea de GitHub no corre cada hora: puede tardar unas 12 horas o más.
- **Sitio actual (Shopify):** 47 de 112 páginas llevan al número de Medical Shields (+58 414-9172701). Jenny está pidiendo confirmación antes de corregirlo.
- **Archivos con versión:** `app.js` y `equipo.js` se cargan con `?v=`, para que el navegador no muestre copias viejas.
- Pruebas a 1280 y 390 px después de cada cambio: sin errores ni desborde.

## 8 dic 2026

- **Search Console, 16 meses exportados y analizados.** El Excel está **fuera del repositorio**: `Documents\CTH WEB\linea-base-search-console` (como la línea base de la Cumbre). Hallazgos:
  - visibilidad en baja: de unos 200 clics al mes (ago 2025 a mar 2026) a unos 120 (ago a nov 2026); impresiones a la mitad desde junio; posición media de 9 a 20;
  - la marca posiciona («cuidamos tu herida», 376 clics, posición 1,07); el resto del tráfico es de productos y de artículos; las búsquedas de servicios son casi nulas;
  - **los fragmentos de productos traen el 35 % de los clics** (958 de 2.702): la web nueva necesita datos de producto para Google (precio y disponibilidad);
  - Venezuela trae el 44 % de los clics; 72 % desde el teléfono;
  - el Excel trae las 1.000 consultas principales (906 clics); las páginas están completas.
  - Decisiones que salen de esto (D4, D6, minoristas con visitas y reparto de las preguntas frecuentes): en `PENDIENTES.md`, con la recomendación de cada una. Cerradas el 9 dic.
- **Shorts de YouTube en «Aprende»** (`b67e9ef`): tarjetas de los Shorts del canal de CTH (@Cuidamostuherida), actualizadas solas cada hora por una tarea programada de GitHub (única excepción a la regla de commits, solo para `assets/shorts.js`). Primera corrida a mano: terminó bien. Social Media recibió el mensaje para crear la lista «Web» y subir los Shorts de Instagram.
- **Especialistas** (`4585c3c`): fotos (recortadas de las piezas de CTH) y días y horarios de la Dra. Milagros Jaimes, el Dr. Pedro Hinojosa, la Dra. Risnel Cedeño y la Lic. Zerimar Fernández. El horario va sin sede (se acuerda al agendar).
- **Catálogo:** cuatro subfamilias con el nombre de Shopify (título y subtítulo), el texto de Jenny por secciones y galería de fotos: ColActive® PLUS Ag, ColActive® PLUS (sin plata), CovaWound™ Alginate Ag y CovaWound™ Alginate. Cuatro fotos con IA en Magnific (260 créditos): ColActive® PLUS sin plata en ambiente y las dos de CovaWound Alginate en uso sobre una pierna, sin herida a la vista. La galería muestra la foto de la presentación al abrir cada producto. Se corrigió el aviso de precios, que salía dos veces.
- Pruebas a 1280 y 390 px después de cada cambio: sin errores ni desborde.

## 7 dic 2026 (tarde)

- **Precios completos:** CTH envió la lista de Covalon con los 22 precios que faltaban («PRECIOS_VENTAS__CTH_1»). Comparada código por código: los mismos 69 productos, ningún otro precio ni existencia cambió y ninguno dice «No se vende». Los 74 productos tienen precio; ya no queda «Consultar precio». Publicado (`1cdd44d`).
- **Video del inicio en pausa** hasta que la persona toca «Ver el video» (botón en el centro). No se descarga antes (6,2 MB menos al abrir la página). Al reproducirse aparecen «Activar sonido» y pausa, como antes. Prueba a 1280 y 390 px: sin errores ni desborde. Publicado (`dffc0d7`).
- **Análisis con el artículo de Graticle sobre la web de 2027** (agencia de diseño; predicciones especulativas, sin datos). La web ya cumple: preguntas en texto simple, accesibilidad, contacto con un toque por WhatsApp, menú visible y sin 3D. Falta: velocidad en el teléfono (video, resuelto; imágenes sin carga diferida), pruebas reales (casos y equipo), datos estructurados para Google (al migrar), teléfono para llamar, «Abierto ahora» y transiciones entre páginas. Detalle en `PENDIENTES.md`.
- **Casos reales:** la Dra. Milagros los está editando (los del sitio actual son largos y con datos clínicos innecesarios). El caso de la portada será el de una paciente del terremoto de La Guaira.
- **Search Console verificado:** la propiedad de dominio `cuidamostuherida.com` está en la cuenta de Jenny (la de la Cumbre y Ethical Shields AI), verificada el 7 dic con un TXT nuevo en el DNS. El dominio está en la cuenta de GoDaddy de **Greg** (no en la de Daniel), y Jenny tiene acceso delegado «Domains Only» a esa cuenta desde el 7 dic. Historial de 16 meses disponible: 2.710 clics, 296.000 impresiones, posición media 12,2. La exportación queda para la próxima sesión.
- **Fotos con IA:** la carpeta `trabajo/` subió al repositorio con `a58d58a`; no está enlazada desde ninguna página. Jenny la deja así.

## 7 dic 2026 (catálogo)

- **Descripciones del fabricante en las 18 subfamilias** del catálogo (Covalon y Platsul), en `assets/productos.js`. Fuentes: páginas de Covalon y sus fichas en WoundSource; para Platsul (Soubeiran Chobet), la información publicada del fabricante. Platsul tiene permiso sanitario en Venezuela (Jenny).
- **«Ver más» en la descripción** (`assets/productos-pagina.js`): al abrir un producto se ve la primera oración; los avisos («No se usa…», «Medicamento:…») se ven siempre. En el teléfono el precio queda en la primera pantalla.
- **22 precios que faltan:** tabla en Excel «CTH precios que faltan» y mensaje para pedírselos a Ros (7 dic).
- Prueba a 1280 y 390 px: sin errores de JavaScript ni desborde; «Ver más» abre y cierra.

## 7 dic 2026 (fotos de producto)

- **Fotos de producto con IA para Covalon,** con Magnific y la foto real como referencia. ColActive PLUS Ag: la v1 (bodegón de piedra y lino) se descartó; la v2 (ambiente hospitalario amable con manos enguantadas) tiene la etiqueta correcta. Todo en `trabajo/` (ver `trabajo/README.md`). No se ha subido a la web ni a redes.

## 4 dic 2026

- **Productos con precio y pedido por WhatsApp** (decisión de Jenny): 74 productos de las listas de CTH (Covalon y Platsul) en un catálogo por niveles: Marca › Familia › Subfamilia › productos, un nivel por pantalla, con la foto de la lista en cada subfamilia; cada producto se abre con presentación, precio público por unidad en USD y botones, sin mostrar la existencia. 52 tienen precio y 22 dicen «Consultar precio». Todos se pueden pedir: la lista marca 17 como agotados y CTH confirma la disponibilidad por WhatsApp. La ficha agrega al pedido; la página nueva `pedido.html` lo envía por WhatsApp (`WEB-PEDIDO`). La web no cobra ni guarda pedidos.
- **Propuesta para la gerencia:** migrar la web a Cloudflare, salir de Shopify (USD 39 al mes, 1 pedido en 30 días) y, más adelante, vender y cobrar desde la tienda de GESPRO. Doc de Claude «CTH — Migración a Cloudflare, salida de Shopify y tienda con GESPRO» (https://claude.ai/artifact/BhobdsFuzR5TcGrocyKc1u) y presentación «CTH: nueva web, salida de Shopify y tienda con GESPRO» (https://claude.ai/artifact/3s6JsNed1cxjoJ53AyCDVD). Contienen datos internos: no van en este repositorio.
- **GESPRO:** el usuario de Jenny solo ve Medical Shields; no se sabe si la empresa CTH está creada. La tienda en línea de GESPRO existe (catálogo, carrito, pagos con comprobante y en línea); su API no cobra.

## 24 nov 2026

- **Inventario SEO** del sitio actual (Shopify): 111 direcciones, todas en 200 y con canónica propia; propuesta de destino de cada una y seis decisiones (D1 a D6). D2 decidida: al publicar la web nueva, CTH deja de vender en línea por Shopify y las compras van por WhatsApp; la cuenta se conserva.
- **Shopify revisado y asegurado** (detalle de seguridad fuera de este repositorio): correo y teléfono de la tienda al día, Cristina fuera de las notificaciones, Carmen agregada, una sola app (de Shopify). El canal de Google está con la cuenta de la administradora anterior y sin acceso; Facebook & Instagram queda por revisar en Meta.
- **Search Console:** propiedad de dominio creada con la cuenta de CTH, pendiente del TXT en GoDaddy.
- **Grupo:** los títulos de las marcas del 23 nov copiados de la Cumbre en `assets/grupo.js`, y anotados en el Registro de cambios del plan común.

## Qué tiene la propuesta

### Inicio (`index.html`)

0. Encabezado del grupo, arriba de todo (19 nov): «Parte de» + logo de Ethical Shields Group + «Salud · Tecnología · Innovación» + «Conoce el grupo», que abre la lista de las cuatro marcas. En teléfono, sin el descriptor. El pie del grupo va debajo del pie de CTH en las doce páginas, con las medidas de la Cumbre (80 px; 70 px en teléfono; 58 px desde 340 px).
1. Cabecera: logo, menú (ver punto 6) y botón «Preguntas frecuentes».
2. Hero (sin cambios): video de la Unidad, «Soy paciente» abre Cuidamos tu herida y «Soy institución» abre Corporativo.
3. «¿Cómo podemos ayudarte?»: cuatro tarjetas en este orden: **Corporativo e instituciones**, **Cuidamos tu herida**, **Terapia láser y fisiatría** (15 dic; antes «Fisiatría avanzada y terapia láser») y **Prevención y cuidado de la piel**. Al hacer clic se abre la tarjeta con sus opciones (en escritorio, debajo de las cuatro; en el teléfono, debajo de la tocada) y cada opción lleva a su landing. El menú abre la tarjeta correspondiente. Desde el 21 dic, Cuidamos tu herida tiene tres opciones (Unidad, Atención domiciliaria y Telemedicina): la fisiatría se ve solo en su tarjeta, «Terapia láser y fisiatría».
4. «¿Dónde podemos ayudarte?» (11 nov, pedido del cliente): las tres modalidades como segmento propio, en este orden: A domicilio · Por telemedicina · En nuestra Unidad, cada una con su enlace, y el botón «Solicitar una cita».
5. Cifras, «Tratamos heridas simples y de difícil cicatrización», Historias reales (16 dic: tres casos de éxito en tarjetas, cada uno con su ficha en `caso.html`), «Productos que usamos en tu tratamiento» (bloque corto, 19 nov), Cumbre (organizadores, edición 2026 y 2027), Aprende, Preguntas frecuentes, cierre y pie.
6. Menú: Corporativo · Cuidamos tu herida · Prevención · Productos · Aprende · Nosotros, más «Preguntas frecuentes» y el carrito (21 dic: sale «Fisiatría», que ya tiene su tarjeta en el inicio). Desplegable por debajo de 1100 px; el carrito queda siempre a la vista, junto a «Menú».

### Landing pages

| Página | Módulo | Código de WhatsApp |
|---|---|---|
| `corporativo.html` | Corporativo e instituciones (Empresas, Aseguradoras, Instituciones, Hospitales clínicas y cirujanos, cómo trabajamos, formulario de propuesta) | `WEB-CORPORATIVO` |
| `unidad.html` | Cuidamos tu herida (encabezado con videos «Cómo llegar», sedes, qué atendemos, ecografía Doppler con jornadas, láser «Próximamente», unidad multidisciplinaria con las siete personas del equipo publicadas (1 ene) y OH Laboratorio, cómo te atendemos; 14 dic) | `WEB-UNIDAD` (jornadas: `WEB-ECOGRAFIA`) |
| `atencion-domiciliaria.html` | Cuidamos tu herida | `WEB-DOMICILIO` |
| `telemedicina.html` | Cuidamos tu herida | `WEB-TELEMEDICINA` |
| `prevencion-de-complicaciones.html` | Prevención y cuidado de la piel (15 dic: para quien tiene una herida reciente o una cirugía programada; etapas de la cicatrización, cuándo prevenir, cómo funciona, ecografía Doppler y láser «Próximamente») | `WEB-PREVENCION` |
| `cuidado-de-la-piel.html` | Prevención y cuidado de la piel (Próximamente; láser y estética facial del Dr. Lozada) | `WEB-PIEL` |
| `fisiatria.html` | Consulta de fisiatría (15 dic): encabezado de la consulta, evaluación, terapias no quirúrgicas y manejo del dolor, terapia láser «Próximamente» con enlace a `laser.html`, dónde (las dos sedes), preguntas | `WEB-FISIATRIA` |
| `laser.html` (15 dic) | Terapia láser, «Próximamente»: cómo puede ayudarte, un equipo con muchos usos (fisioterapia, várices, estética corporal) y cierre en ficha verde claro | `WEB-LASER` |

Páginas nuevas (19 nov), con la misma cabecera y el mismo pie:

| Página | Qué es | Código de WhatsApp |
|---|---|---|
| `pedido.html` (4 dic) | «Tu pedido»: productos, cantidades y total; lo envía por WhatsApp | `WEB-PEDIDO` |
| `cita.html` | «Solicita tu cita» para pacientes y familiares: abre WhatsApp o el correo con el mensaje listo | `WEB-CITA` |
| `productos.html` | Catálogo por niveles: marcas › familias › subfamilias › productos (4 dic) | `WEB-PRODUCTOS` |
| `products/<ruta>.html` (19, 1 ene 2027) | Una página por producto, con sus presentaciones, precios y pedido. Las crea `herramientas/generar-productos.js` | `WEB-PRODUCTOS` |
| `politica-de-privacidad.html` (1 ene 2027) | Borrador en revisión legal | `WEB-PRIVACIDAD` |
| `terminos-y-condiciones.html` (1 ene 2027) | Borrador en revisión legal | `WEB-TERMINOS` |
| `producto.html` | Ya no se usa (4 dic): lleva al catálogo | — |
| `caso.html?c=<id>` (16 dic) | Ficha de un caso de éxito de Historias reales, armada con `assets/casos.js` | `WEB-CASOS` |

Botones de WhatsApp (19 nov): un solo número; «quiero agendar una cita», «quisiera el enlace para IRIS» o «quiero información», con el código de la página. El formulario de Corporativo («Hablemos de una colaboración») abre WhatsApp o el correo con el mensaje listo (1 ene 2027).

El contenido que CTH todavía no ha dado ya no se muestra entre corchetes (1 ene 2027), salvo en la política de privacidad y los términos. Detalle en `PENDIENTES.md`.

Revisión del 11 nov: las nueve páginas sin enlaces internos rotos, sin errores de JavaScript y sin desborde a 1280, 1100, 1024 y 390 px. Cabecera en una sola línea desde 1100 px.

## Próximo paso

1. ~~Enviar al comité el mensaje con todas las dudas.~~ Enviado el 19 nov con la planilla en Excel: esperar las respuestas.
2. Recibir de CTH el contenido que falta, las fotos y el video.
3. Presentar a CTH la propuesta del área corporativa.
4. Completar productos, fichas y demás contenido con las respuestas de la planilla del 19 nov. **Productos:** catálogo publicado con los 74 precios (7 dic) y las descripciones del fabricante; faltan el permiso de CTH para las fotos (Jenny ya lo pidió), quién atiende los pedidos `WEB-PEDIDO` y los tres textos por confirmar.
4b. **Propuesta para la gerencia (4 dic):** presentarla y conseguir las respuestas de José Alberto (empresa CTH en GESPRO, tienda, enlaces, kits, clave de lectura) y las decisiones de la gerencia (formas de pago, entrega, atención, lista de precios).
4c. **SEO, datos para Google y preguntas frecuentes:** las cuatro decisiones quedaron cerradas el 9 dic y las preguntas de servicios están en la página. Siguen: cuenta de CTH como usuario en Search Console, revisar el TXT `bCZRo9S5`, los datos para Google y las preguntas de productos y cuidados.
4d. **Catálogo producto por producto (8 dic):** las 19 fichas completas, con el mismo formato y con fotos (17 dic).
4e. **Páginas con beneficios vacíos (9 dic):** Atención domiciliaria, Telemedicina, Unidad, Fisiatría, `laser.html` y Prevención de complicaciones, revisadas (Prevención cerrada el 16 dic; falta su foto). **Cuidamos tu piel y Corporativo esperan la información del comité.** Unidad: cambiar el enlace «Conoce Fisiatría avanzada y terapia láser →» de `assets/equipo.js`.
4f. **Videos de Instagram (15 dic):** Social Media los sube como Shorts a la lista «Web»; al llegar, se colocan en cada página (selección en `DECISIONES-VIGENTES.md`).
4g. **Tabla de preguntas para la Dra. Milagros y el comité (15 dic):** la Dra. Milagros respondió el 17 dic (aplicado); el comité respondió solo los videos. El resto llega después (ver `PENDIENTES.md`).
4h. **Historias reales (16 dic):** publicadas con cinco casos (21 dic). Siguen solo los casos nuevos que envíe la Dra. Milagros; las 11 páginas de casos del sitio actual no se pasan (Jenny, 1 ene 2027).
4i. **Artículos de «Aprende» (29 dic):** los tres carruseles están en la propuesta. «¿Qué es un apósito?» y la lista de artículos, hechos el 1 ene. Los otros 26 del blog no se pasan (1 ene).
5. Inventario SEO y mapa de redirecciones: **inventario hecho el 24 nov** (`docs/MIGRACION-CTH.md` y `docs/seo/inventario-shopify.tsv`, 111 direcciones con su propuesta). Falta la decisión D5, la política de privacidad (D1 y D3, cerradas el 1 ene 2027) y los datos del administrador de Shopify; `_redirects` y `404.html`, preparados el 1 ene 2027 en `docs/preparado-migracion/`.
6. Al migrar CTH a Cloudflare Pages (después de la Cumbre): evaluación de seguridad de los datos médicos, envío de los formularios y aplicación de las piezas del grupo.

## Fases del proyecto

- **Fase 1:** sitio en código propio en Cloudflare Pages (antes Netlify); formularios envían el lead por correo, sin guardarlo en ninguna base (mecanismo de envío pendiente). Contenido separado del código.
- **Fase 2A:** conexión con GMS (cada lead crea su caso comercial). Depende de la incorporación de CTH a GMS.
- **Fase 2B:** traspaso del manejo de contenido al equipo con un gestor de contenido.
