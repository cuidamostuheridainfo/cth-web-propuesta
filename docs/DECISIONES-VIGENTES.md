# DECISIONES VIGENTES — Rediseño web de CTH

Solo se agregan decisiones. Si una cambia, se marca la anterior como superada con la fecha.

## Enfoque (30 oct 2026)

- Tres frentes: pacientes (B2C), instituciones (aseguradoras, hospitales, clínicas, cirujanos y empresas) y productos con asesoría, ~~sin precios~~ (reemplazado el 4 dic para los productos: ver «Carrito con precios y pedido por WhatsApp»).
- Tres pilares para pacientes: **tratamos** heridas, **prevenimos** complicaciones (antes y después de una cirugía, pacientes en cama, personas con diabetes) y **cuidamos la piel** (área nueva, Próximamente).
- Lema: «Cuidamos tu piel, curamos tu herida».
- CTH es **organizador** de la Cumbre Internacional para el Cuidado Avanzado de Heridas y Piel (no patrocinador).

## Plataforma y fases

- ~~Fase 1: código propio en **Netlify** (Jenny ya tiene cuenta), con redirecciones 301 de servidor.~~ Reemplazado el 19 nov: ver «Ethical Shields Group y Cloudflare (16 al 19 nov 2026)». GitHub Pages solo para la propuesta, no para el sitio final (sigue vigente).
- El contenido se guarda separado del código para que en la fase 2B el equipo lo maneje con un gestor de contenido. No se migra a WordPress.
- Fase 1: los formularios envían el lead por correo ~~desde una función de Netlify~~, sin guardarlo en ninguna base. El mecanismo de envío queda pendiente desde el 19 nov: ver «Ethical Shields Group y Cloudflare (16 al 19 nov 2026)».
- Fase 2A: cada lead crea un caso comercial en GMS, con la función de servidor ya decidida del lado de GMS. Sin bandeja propia ni proyecto aparte.

## Datos oficiales

- Razón social y RIF: **Cuidamos Tu Herida, S.A. · RIF J-50456402-8**. El «C.A.» del diseño aprobado es un error. El domicilio fiscal no se publica.
- Dos sedes, ambas abiertas: **San Bernardino** (principal): Centro Clínico Profesional Caracas, piso 13, consultorio 1308. **Altamira**: Av. Francisco de Miranda, Edificio Banco del Orinoco, dentro de OH Laboratorio, Urb. La Floresta. El piso 12 y el consultorio 1303 del diseño son un error. Cada sede tiene un estado abierta o cerrada en los datos.
- Horario publicado: **lunes a viernes, 8:00 a. m. a 5:00 p. m.** La atención de emergencias del fin de semana no se publica.
- WhatsApp: +58 416-618-1760. Correo: info@cuidamostuherida.com.
- La unidad móvil es la atención domiciliaria: solo se usa «Atención domiciliaria».

## Servicios y especialidades

- Centro: **Cuidado de heridas** (incluye enfermería; presencial, domiciliaria y telemedicina) y **Cuidados preventivos**.
- Especialidades: cirugía general, cirugía cardiovascular, cirugía plástica, medicina general, medicina interna e infectología, medicina física y rehabilitación, nutrición clínica.
- **Laboratorio**: solo el nombre y «Solicita más información». Sin lista de exámenes ni precios. Los exámenes los hace OH Laboratorio; ~~no se presenta como aliado hasta decidirlo~~ (superado el 14 dic: se presenta como aliado, ver «OH Laboratorio»).
- Productos: catálogo comercial de CTH (Covalon y Platsul), una ficha por familia. Los minoristas (Walgreens, NeilMed, New Skin, Band-Aid, Feel Good) se retiran, salvo que CTH diga lo contrario.

## Captación y datos

- Botones: «Solicitar una cita» (WhatsApp) y «Prefiero que me contacten» (formulario). En productos: «Saber más sobre este producto» abre la ficha; dentro, «Consulta con un especialista». (19 nov: «Prefiero que me contacten» lleva a `cita.html`; ver «Formularios, WhatsApp y productos».)
- ~~«Agenda con nosotros una evaluación de tu herida» lleva al formulario de IRIS.~~ Reemplazado el 19 nov: ver «Formularios, WhatsApp y productos (19 nov 2026)». No se usa «Evalúa tu herida» (sigue vigente).
- Los formularios no piden tipo de herida, fotos ni ningún dato clínico.
- Página, producto y campaña se miden en Google Analytics, sin datos personales.

## Diseño (mockup, 30 oct)

- Tipografía: Roboto, por confirmar con el archivo fuente. Colores del logo: celeste #46B7E0, verde #84B953, petróleo #167E89; azul marino #013451 para textos.
- Texto de botones en azul marino sobre verde (contraste AA). Botón secundario en verde claro #D9EBC6.
- Cabecera sin botones: solo logo, menú y «Preguntas frecuentes». Botón flotante de WhatsApp.
- Hero con el video completo de la Unidad: arranca sin sonido y tiene el botón «Activar sonido».
- Sección de instalaciones eliminada (el video ya está en el hero).
- Preguntas frecuentes: página propia con las preguntas del bot de IRIS, en «tú». Fuera: fin de semana, precio de telemedicina y cómo llegar en autobús.

## SEO

- Conservar las rutas del blog `/blogs/aprenda-mas/<slug>` (desde el 1 ene 2027, solo las de los cuatro artículos de «Aprende»). Decisión URL por URL con datos de Search Console. 301 de servidor, sin cadenas; 404 o 410 si no hay equivalente real.

## Estructura del sitio (9 nov 2026, pedido de Daniel a través de Jenny)

- **Corporativo es el norte del negocio.** En el inicio va primero.
- El inicio muestra tres módulos, en este orden:
  1. **Corporativo e instituciones**: un solo módulo. Corporativo son las empresas con fines de lucro y las aseguradoras; instituciones, el Estado y las organizaciones sin fines de lucro. En la misma página van los hospitales, clínicas y cirujanos como aliados clínicos.
  2. **Cuidamos tu herida**: Unidad (las dos sedes), Atención domiciliaria y Telemedicina, en ese orden.
  3. **Prevención y cuidado de la piel**: un módulo con dos áreas, **Prevención de complicaciones** (antes y después de una cirugía, pacientes en cama, personas con diabetes) y **Cuidamos tu piel** (láser, dermatología con una dermatóloga, cosmetología y péptidos; Próximamente). Precisa los tres pilares del 30 oct, no los reemplaza.
- Navegación: en el inicio, la tarjeta del módulo se abre con sus opciones y cada opción lleva a su landing page. Así el inicio queda corto.
- Seis landing pages: `corporativo.html`, `unidad.html`, `atencion-domiciliaria.html`, `telemedicina.html`, `prevencion-de-complicaciones.html`, `cuidado-de-la-piel.html`.
- Menú: Corporativo · Cuidamos tu herida · Prevención · Productos · Aprende · Nosotros, más el botón «Preguntas frecuentes». El nombre completo del módulo va en la tarjeta, la página y el pie.
- Salen del inicio y pasan a las landing pages: «No esperes a que tu herida se complique» y «Cuidado integral de tu piel» (a Prevención y a Cuidamos tu piel), «Cómo te atendemos» y «Una unidad multidisciplinaria» (a Unidad) y «Para instituciones» (a Corporativo).
- En Unidad y en Prevención de complicaciones, después de «Cómo te atendemos» o «Cómo funciona» va la sección **«Dónde te atendemos»** con las tres modalidades (sedes, a domicilio, telemedicina), porque no todos ofrecen telemedicina y atención domiciliaria.
- Encabezado de Unidad: «Dos sedes en Caracas, telemedicina y atención domiciliaria, con un equipo multidisciplinario y personal dedicado a darte la mejor atención. Un médico evalúa tu caso, diseña tu plan de curación y te acompaña en cada control.»
- Cumbre: se **reconfirma** que CTH es organizador, no patrocinador. Se resalta la edición 2026 y que se repite en 2027.
- Cada landing tiene su código neutro de WhatsApp: `WEB-CORPORATIVO`, `WEB-UNIDAD`, `WEB-DOMICILIO`, `WEB-TELEMEDICINA`, `WEB-PREVENCION`, `WEB-PIEL`.

## Lenguaje (9 nov 2026)

- **Se dice «herida», no «lesión»**, en todo el sitio: en Venezuela «lesión» tiene otro contexto. Por ejemplo: «Tratamos heridas simples y de difícil cicatrización». **Provisional desde el 10 nov:** para las cuatro webs del grupo lo deciden la Dra. Milagros Jaimes y Social media, con criterio médico; mientras tanto, en CTH se sigue usando «herida».
- «Úlceras vasculares» (antes «úlceras venosas»).

## Ecosistema del Grupo Medical Shields (10 y 11 nov 2026, nombre anterior del grupo)

- CTH sigue el plan común de las cuatro webs: documento «Grupo Medical Shields: un solo ecosistema web» (https://claude.ai/artifact/C9587Udj2jDw2fovZcsVv1). Las decisiones del grupo se toman allí, no en este repositorio. (19 nov: el plan quedó desactualizado; mientras tanto, la fuente es `cumbre-web/docs/DECISIONES-VIGENTES.md`.)
- Cuatro marcas: Medical Shields, Cuidamos tu Herida, Cumbre y Ethical Shields (20 nov: los nombres vigentes son **Cumbre CHP** y **Ethical Shields AI**; ver «Cierre de los ajustes del grupo (20 nov 2026)»). Cada una conserva su web y su dominio. ~~Nombre visible: «Grupo Medical Shields». Lema: «Ecosistema de Salud y Bienestar Integral».~~ Reemplazado el 19 nov: ver «Ethical Shields Group y Cloudflare (16 al 19 nov 2026)».
- Piezas comunes: barra del grupo arriba, pie del grupo, sección «Un solo ecosistema», puentes en contexto y ~~sello de cuatro anillos en rombo~~ logo del grupo. Reemplazado el 19 nov: ver «Ethical Shields Group y Cloudflare (16 al 19 nov 2026)».
- **En CTH las piezas están reservadas, invisibles, en el código (11 nov).** ~~Se aplican cuando el cliente apruebe el plan con el video (fase 2 del plan).~~ Reemplazado el 19 nov: ver «Ethical Shields Group y Cloudflare (16 al 19 nov 2026)». Cada reserva lleva un comentario que dice qué va y un contenedor oculto con `data-grupo`:
  - `barra` y `pie`: en las ocho páginas.
  - `ecosistema`: en el inicio, antes de la Cumbre.
  - `puente-productos` (hacia Medical Shields): en el inicio, después de «Tratamos heridas…», y en Unidad, después de «Qué atendemos».
  - `puente-cumbre`: en Unidad, después de la unidad multidisciplinaria.
  - `grupo-corporativo` (el grupo ante empresas y aseguradoras, con puentes a Medical Shields y la Cumbre): en Corporativo, antes de «Cómo trabajamos».
- Los puentes hacia productos se presentan como criterio clínico, nunca como venta al paciente. Sus textos los valida la Dra. Milagros Jaimes.
- Prioridad del mensaje: la fuerza del grupo ante empresas y aseguradoras. En CTH va sobre todo en Corporativo e instituciones.
- Nombre y logo de la Cumbre: por decisión de Jenny (11 nov), CTH mantiene por ahora el nombre y el logo actuales, aunque el plan pide «II Cumbre Internacional para el Cuidado Avanzado de Heridas, Piel y Longevidad». Se cambian cuando Jenny lo indique.
- Todo cambio en CTH que afecte a las otras marcas se anota en el «Registro de cambios», al final del documento del plan.

## Respuestas de CTH y estructura (11 nov 2026, segunda sesión)

- **Corporativo:** CTH respondió «Seguros y corporativos», pero a nivel comercial manda Daniel: queda como él lo orientó el 9 nov (empresas, aseguradoras, Estado y organizaciones sin fines de lucro). No se cambia la página.
- **Productos:** ~~la web no vende ni muestra precios~~ (reemplazado el 4 dic: ver «Carrito con precios y pedido por WhatsApp»); una persona de CTH atiende la compra, como hasta ahora. ~~Para captar el contacto hay un formulario «¿Te interesa un producto?» en la sección Productos del inicio (`#info-producto`): nombre y teléfono obligatorios, producto de interés y correo opcional, código `WEB-PRODUCTOS`. La llamada la hace la ejecutiva de telemarketing.~~ Reemplazado el 19 nov: ver «Formularios, WhatsApp y productos (19 nov 2026)».
- **Textos de la Dra. Milagros Jaimes** (equipo, láser, fisiatría con láser, ecografía y Doppler): están validados por ella y van tal cual. Solo se aplican las reglas de lenguaje vigentes («Heridas que tratamos», «úlceras vasculares»). «Lesión» se mantiene donde se refiere a músculos, tendones o articulaciones.
- **Equipo de la Unidad:** nueve especialistas con nombre, especialidad y áreas. Entra **Traumatología y ortopedia** (Dr. José Gregorio Barrio). **Medicina general** la atiende la Dra. Milagros. El equipo va a crecer: se mantiene en `assets/equipo.js`, separado del código.
- **Láser:** es un solo equipo con varias funciones. Está activo en Cuidamos tu herida (cicatrización avanzada) y también se usa en fisiatría, en la prevención (antes y después de una cirugía) y, próximamente, en cosmetología y cuidado antienvejecimiento.
- **Fisiatría avanzada y terapia láser** es un **módulo aparte**, para darle más relevancia, y además se incluye en Cuidamos tu herida. Va **después de Cuidamos tu herida**: Corporativo · Cuidamos tu herida · Fisiatría avanzada y terapia láser · Prevención y cuidado de la piel. Landing `fisiatria.html`, código `WEB-FISIATRIA`. Precisa la estructura del 9 nov, no la reemplaza.
- **Menú:** dice solo «Fisiatría» para que la cabecera quepa en una línea en escritorio y no pese en el teléfono. El nombre completo va en la tarjeta, la landing y el pie. Por debajo de 1100 px el menú es desplegable.
- **Ecografía y Doppler** es un servicio de Cuidamos tu herida y de Prevención y cuidado de la piel. Se dice que **se hacen jornadas de ecografía** y que **próximamente se publicará la nueva jornada**. Código `WEB-ECOGRAFIA`.
- **Dermatóloga:** queda pendiente; CTH sigue conversando con ella. La **estética facial del Dr. Lozada** va en Cosmetología, dentro de Cuidamos tu piel.
- **Publicación:** todavía no se publica como sitio final.

## Dónde podemos ayudarte (11 nov 2026, pedido del cliente)

- Los sitios donde se atiende al paciente se resaltan como un **segmento propio** en el inicio, justo después de «¿Cómo podemos ayudarte?»: **«¿Dónde podemos ayudarte?»** con A domicilio, Por telemedicina y En nuestra Unidad, cada una con enlace a su landing.

## Ethical Shields Group y Cloudflare (16 al 19 nov 2026)

Decisiones del grupo tomadas en las sesiones de la Cumbre y de la web del grupo. Detalle en el repositorio `cumbre-web`, `docs/DECISIONES-VIGENTES.md` (secciones del 16 al 19 nov). ~~En CTH se aplicaron el 19 nov solo en los comentarios de los espacios reservados: la propuesta no cambia a la vista.~~ Superado el 19 nov (más tarde) y cerrado el 20 nov: el encabezado y el pie del grupo se ven siempre (ver «Cierre de los ajustes del grupo (20 nov 2026)»).

- **Nombre del grupo: «Ethical Shields Group»** (dominio ethicalshieldsgroup.com). Reemplaza a «Grupo Medical Shields» y a «Grupo Ethical Shields». Cuatro empresas: Medical Shields, Cuidamos tu Herida (CTH), Ethical Shields AI y Cumbre CHP. Cada una conserva su identidad, su dominio y sus servicios.
- **Textos visibles del grupo:** «Parte de Ethical Shields Group» y «En Ethical Shields Group encuentras…». En el pie no va «Página del grupo: próximamente».
- **Logo del grupo:** «Evolución de origen», versión B: ETHICAL SHIELDS GROUP en mayúsculas, con una raya de acento debajo de ETHICAL. Descriptor: «Salud · Tecnología · Innovación». Ya no se usa «Ecosistema de Salud y Bienestar Integral». El sello de anillos queda descartado.
- **Regla del logo en las webs de las empresas (19 nov):**
  - encabezado en computadora y tablet: «Parte de» + logo compacto (sin descriptor) + línea divisoria + «Salud · Tecnología · Innovación» como texto legible al lado + botón «Conoce el grupo»;
  - encabezado en teléfono: «Parte de» + logo compacto + «Conoce el grupo», sin descriptor;
  - «Conoce el grupo» no es un enlace: abre la lista de las cuatro marcas, con «Estás aquí» en la propia;
  - pie: logo completo del grupo, en tamaño legible.
- ~~**En CTH se aplica al migrar el sitio a Cloudflare Pages.** Mientras tanto queda en los espacios reservados (`data-grupo`) de las nueve páginas.~~ Reemplaza «cuando el cliente apruebe el plan con el video». **Superado para el encabezado y el pie** (19 nov, más tarde; cerrado el 20 nov): se ven siempre. Sigue vigente para la sección del ecosistema, los puentes y el bloque del grupo en Corporativo, que se aplican al migrar.
- **Pie del grupo debajo del pie de CTH**, como en la Cumbre (Jenny, 19 nov). Antes estaba reservado encima.
- **Orden de las marcas** en la lista de «Conoce el grupo», la sección y el pie: Medical Shields · Cuidamos tu Herida · Cumbre · Ethical Shields AI, el mismo de la Cumbre (Jenny, 19 nov).
- **Líneas de las marcas** (las mismas de la Cumbre, `assets/js/ecosistema-propuesta.js`):
  - CTH: «Atención médica de heridas y piel y fisiatría avanzada, en sede, a domicilio y por telemedicina.»;
  - Ethical Shields AI: descripción corta «Inteligencia artificial para empresas» y línea «Implementación de inteligencia artificial en empresas. GesPro, su panel de control financiero.». Ya no se usa «IA financiera».
- **Hosting: Cloudflare Pages, plan gratuito**, con un proyecto y un repositorio por web, en la cuenta del grupo. Reemplaza a Netlify. GitHub Pages sigue solo para la propuesta. Los dominios siguen registrados en GoDaddy.
- **Migración gradual:** primero la Cumbre (ya desplegada en cumbrechp.pages.dev, sin dominio todavía) y después CTH, protegiendo el SEO y el correo. Plan en el Doc de Claude «Grupo Ethical Shields: hosting, migración y SEO de las cuatro webs» (https://claude.ai/artifact/3cC3bMZQAJq3sAQMzE2N5c).
- **La seguridad de los datos médicos de CTH e IRIS** se evalúa por separado al migrar CTH.
- **Envío de los formularios en la fase 1: pendiente** (Jenny, 19 nov). Se define al migrar, junto con esa evaluación. No se reabre el resto de la decisión: por correo, sin guardar el lead en ninguna base y sin datos clínicos.
- **Fuente de lo del grupo (Jenny, 19 nov):** el plan común está desactualizado desde el 11 nov. Mientras se actualiza en una sesión aparte, `CLAUDE.md` apunta a `cumbre-web/docs/DECISIONES-VIGENTES.md` (solo lectura). El «Registro de cambios» del plan común se sigue usando.
- **Encabezado y pie del grupo visibles en la propuesta (Jenny, 19 nov, más tarde):** para que el equipo los vea mientras se termina la página. Se aplican en las nueve páginas (desde el 19 nov, doce: también `cita.html`, `productos.html` y `producto.html`) con `assets/grupo.js` y `assets/grupo.css`, siguiendo la regla del 19 nov, con la estructura y las medidas de la Cumbre y los colores de CTH (azul marino, verde y verde claro para «Estás aquí»). Reemplaza, solo para estas dos piezas, «en CTH se aplica al migrar».
  - La **sección «Un solo ecosistema», los puentes y el bloque del grupo en Corporativo siguen reservados** e invisibles hasta la migración (los puentes, además, esperan la validación de la Dra. Milagros Jaimes).
  - Enlaces: Medical Shields a medicalshields.com y la Cumbre a cumbrechp.org, en otra pestaña; Cuidamos tu Herida lleva al inicio y dice «Estás aquí»; ~~Ethical Shields AI va sin enlace, como en la Cumbre~~ (con enlace desde el 1 ene 2027).
  - El pie del grupo no repite la política de privacidad: CTH ya la tiene en su propio pie.
  - En estas piezas del grupo la Cumbre aparece con su logo actual (II Cumbre… Heridas, Piel y Longevidad), igual que en la web de la Cumbre. El resto de la web de CTH mantiene el nombre y el logo anteriores, como decidió Jenny el 11 nov (pendiente de confirmar).

## Formularios, WhatsApp y productos (19 nov 2026, Jenny)

- **Criterio de diseño:** pantallas simples, ordenadas y con una acción clara; sin desplazamiento interminable en el teléfono. El inicio ya separa pacientes e instituciones, así que cada formulario sirve a un solo público y no lleva avisos para el otro.
- **Un solo WhatsApp para todo** (+58 416-618-1760). El texto del mensaje dice qué necesita la persona y el código dice de qué página viene:
  - «Solicitar una cita» y «Agenda una valoración preventiva»: «Hola, quiero agendar una cita (WEB-…)».
  - «Agenda con nosotros una evaluación de tu herida»: «Hola, quisiera el enlace para IRIS (WEB-…)». El equipo responde con el enlace de IRIS. Reemplaza el enlace directo al formulario de IRIS.
  - «Escríbenos por WhatsApp» y el botón flotante siguen con «Hola, quiero información (WEB-…)».
  - Códigos nuevos: `WEB-CITA` (formulario de pacientes) y `WEB-PRODUCTOS` (catálogo y fichas).
- **Formulario de pacientes «Solicita tu cita»** (`cita.html`): «Pacientes y familiares · CTH»; nombre y apellido (con la ayuda para quien pide por un familiar); ¿cómo prefieres que te contactemos?: WhatsApp (por defecto) o correo electrónico, y el campo de correo aparece solo si elige correo; ¿dónde prefieres recibir atención? (opcional): Necesito orientación, En la Unidad, Por telemedicina, A domicilio; aviso de no describir la herida ni enviar fotos.
  - Con WhatsApp no se pide el número: se abre WhatsApp con «Hola, soy <nombre>. Quiero agendar una cita. <preferencia> (WEB-CITA)».
  - Con correo se abre el programa de correo de la persona, dirigido a info@cuidamostuherida.com, con el mismo mensaje y su correo. La web no guarda ni envía datos.
  - «Prefiero que me contacten» lleva a esta página en todas las páginas de pacientes (en Corporativo, al formulario de organizaciones).
- **Formulario de Corporativo** (solo empresas y organizaciones): título «Hablemos de una colaboración»; texto «Cuéntanos qué necesita tu organización. Nuestro equipo comercial te contactará para conocer el alcance y el siguiente paso.»; campos, en este orden: tipo de organización, nombre de la organización, nombre y apellido de la persona de contacto, teléfono y correo; casilla obligatoria «Autorizo a CTH a contactarme para atender esta solicitud»; línea «No incluyas datos de salud de ninguna persona.»; botón «Enviar solicitud». Salen sector, número de trabajadores, cargo e interés. ~~El envío sigue pendiente hasta la migración.~~ (1 ene 2027: abre WhatsApp o el correo; ver «Corporativo, formulario».)
  - «Hospital, clínica o consultorio» se queda: en Venezuela un consultorio, aunque lleve el nombre del médico, es una empresa.
- **Productos:** CTH prefiere no darle tanta publicidad a la venta; le interesan más los servicios.
  - En el inicio queda un bloque corto, «Productos que usamos en tu tratamiento», después de Historias reales, con las marcas y el botón «Ver productos». Sin tarjetas ni formulario. Reemplaza la sección grande y el formulario del 11 nov.
  - Catálogo en `productos.html` y una ficha por producto en `producto.html?p=<id>`, según el modelo de Jenny: ruta, foto oficial, marca, nombre, tipo, descripción, «Presentación de interés» (arranca en «Necesito orientación»), «Consulta con un especialista» y «Consultar disponibilidad» por WhatsApp (el mensaje nombra el producto y la presentación elegida), y «Qué aporta esta tecnología» en tres puntos. Datos en `assets/productos.js`.
  - El menú «Productos» lleva al catálogo en las doce páginas.
- **Textos de productos:** las funciones e indicaciones declaradas por el fabricante se publican tal cual, sin validación de la Dra. Milagros. Ella valida solo los textos clínicos propios de CTH (servicios, beneficios, prevención y casos).

## Cierre de los ajustes del grupo (20 nov 2026, Jenny)

Decisiones cerradas. No se vuelven a preguntar.

- **Encabezado y pie del grupo: visibles siempre**, en la propuesta y en el sitio final, en las doce páginas. Reemplaza toda indicación anterior de dejarlos reservados hasta la migración. La sección del ecosistema, los puentes y el bloque del grupo en Corporativo siguen reservados hasta la migración (sin cambios).
- **Nombres de las cuatro empresas:** Medical Shields, Cuidamos tu Herida (CTH), **Cumbre CHP** y **Ethical Shields AI**. En los documentos no se escribe «Ethical Shields» solo, para no confundir a Ethical Shields AI con Ethical Shields Group.
- **Logo del grupo:** el comité eligió «Evolución de origen» el 16 nov y Jenny aprobó la versión B el 18 nov. **Completado.**
- **Pie del grupo igual que el de la Cumbre** (logo completo del grupo): 80 px de alto en computadora y tablet; en teléfono, 70 px con 16 px de margen a cada lado, y 58 px desde 340 px. Reemplaza los 62 px (desde 380 px) y 54 px (desde 340 px) del 19 nov. Medido el 20 nov contra cumbrechp.pages.dev: mismas medidas en todos los anchos, sin desborde en las doce páginas de 1440 a 340 px. **Completado.**

## Shopify (24 nov 2026, Jenny)

- **Se conserva la cuenta y la tienda de Shopify de CTH** (no se migra a otra tienda ni a otra cuenta), por el historial, los pagos y el SEO. El detalle de seguridad de la cuenta no va en este repositorio (es público).
- **Al publicar la web nueva, CTH deja de vender en línea por Shopify.** Todas las compras se atienden por WhatsApp, como ya prevé la web (desde el 4 dic, con precio y pedido por WhatsApp; la web no cobra). Respuesta del equipo de CTH a la pregunta de Jenny. Las direcciones de productos y colecciones se tratan según `docs/MIGRACION-CTH.md`.
- **No se usa WordPress** (se reconfirma la decisión del 30 oct ante la consulta del equipo).

## Carrito con precios y pedido por WhatsApp (4 dic 2026, Jenny)

Reemplaza, solo para los productos, «la web no vende ni muestra precios» (11 nov). Los servicios siguen sin precios. D2 (24 nov) sigue vigente: al publicar la web nueva se deja de vender por Shopify y las compras van por WhatsApp.

- **La web muestra los productos con su precio y arma un pedido** que se envía por WhatsApp. La web no cobra ni guarda pedidos: CTH confirma por WhatsApp la disponibilidad, el pago y la entrega.
- **Fuente:** las listas de precios que envía CTH (4 dic: Covalon y Platsul). Al llegar una lista nueva se actualiza `assets/productos.js`.
- **Precio:** precio público final por unidad, en USD, redondeado a dos decimales. Las dos listas son precio público final (confirmado por Jenny).
- **Venta por unidad,** no por caja.
- **Sin precio en la lista:** la presentación se muestra con «Consultar precio» y se puede agregar al pedido; CTH da el precio por WhatsApp.
- ~~**Existencia:** se muestra. Agotado no se puede pedir.~~ Reemplazado el mismo día: la existencia no se muestra (ver «Catálogo por niveles»).
- **Catálogo:** los productos de Covalon y Platsul de las listas. Los de minoristas siguen retirados (30 oct).
- ~~**Agrupación (Jenny, 4 dic):** por marca y línea, un tipo por grupo de la lista, cada uno con su ficha.~~ Reemplazada el mismo día: ver «Catálogo por niveles».
- **Mensaje de WhatsApp:** productos con su presentación y código, cantidades, precio y total, con el código `WEB-PEDIDO`. Sin nombre ni dirección: llegan con el WhatsApp de la persona. Sin datos clínicos.
- **El pedido vive solo en el navegador** de la persona, mientras arma el pedido. Se puede vaciar.
- **Más adelante:** la venta y el cobro pasan a la tienda de GESPRO, según la propuesta del 4 dic (Doc de Claude «CTH — Migración a Cloudflare, salida de Shopify y tienda con GESPRO»: https://claude.ai/artifact/BhobdsFuzR5TcGrocyKc1u).

## Catálogo por niveles (4 dic 2026, Jenny, más tarde)

- **Cuatro niveles, una pantalla por nivel, sin desplazamiento interminable:** Marca (Covalon, Platsul) › Familia (CovaWound™, ColActive® PLUS, IV Clear™, SurgiClear™; Platsul-A crema, Platsul-A aerosol, Platsul-Ag hilos de plata) › Subfamilia (los títulos de la lista, por ejemplo «Hydrocolloid con borde») › productos. Si una familia tiene una sola subfamilia, pasa directo a sus productos. Todo en `productos.html` con `?m=&f=&s=`.
- **Están los 74 productos de las dos listas** (69 de Covalon en 16 títulos y 5 de Platsul). Las listas reenviadas el 4 dic son idénticas a las primeras.
- **Tarjeta de cada producto:** el nombre y «Ver y pedir». Al tocarla se abre con la descripción corta, la presentación, el precio por unidad y el código.
- **Descripción corta:** espacio pendiente entre corchetes hasta tener el texto del fabricante (hoy solo ColActive® PLUS con plata).
- **No se muestra la existencia.** Todos los productos se ven y se pueden pedir, también los que la lista marca agotados: CTH confirma la disponibilidad por WhatsApp. La existencia se guarda en los datos, sin mostrarse.
- **Botones del producto:** «Agregar al pedido», «Consultar disponibilidad» y «Consulta con un especialista».
- **Fotos:** las de las listas de CTH, una por subfamilia, y el logo de Covalon en la tarjeta de la marca.
- `producto.html` (ficha del 19 nov) ya no se usa: lleva al catálogo. Se retira al migrar.

## Fotos de producto con IA (7 dic 2026, Jenny)

- **Dónde:** carpeta `trabajo/` de este repositorio (perfil de marca, foto real, prompts y resultados). No es parte de la web.
- **Proveedor:** Magnific, con la foto real del producto siempre como referencia. Antes de cada generación se le dice a Jenny el costo y ella aprueba.
- **Estilo para Covalon:** ambiente hospitalario amable y luminoso (mesa médica de acero, muebles médicos desenfocados, luz de día cálida), con manos con guantes de examen mostrando el producto y sin caras. La caja y el apósito son lo principal. Reemplaza el bodegón de piedra y lino del mismo día, que parecía un producto de baño.
- **Se evita:** heridas, sangre, piel lastimada, pacientes, caras, jeringas o bisturís en foco, quirófano oscuro, fondo blanco plano y ambientes de baño o spa.
- **La etiqueta se revisa letra por letra** contra la foto real antes de usar una imagen.
- **8 dic (Jenny):** la v2 de ColActive® PLUS con plata reemplaza en el catálogo la foto de la lista (subfamilia y familia). Las fotos del catálogo llevan las esquinas redondeadas (12 px). Las fotos de ambiente (producto en escena) se nombran «…-ambiente.jpg» y llenan todo el recuadro, para que se vean la caja y el apósito.

## Descripciones de productos y «Ver más» (7 dic 2026, Jenny)

- **Cada subfamilia lleva la descripción del fabricante:** qué es, qué hace y para qué heridas está indicado, tal como lo declara Covalon o Platsul, traducido sin agregar nada. No se publican cifras de laboratorio (por ejemplo «elimina el 99,99 %»).
- **Reglas de lenguaje del sitio también en estas descripciones:** «úlceras vasculares» (también donde el fabricante dice «venosas» o «varicosas») y «úlceras por presión» (en lugar de «escaras»).
- **Platsul se publica con precio y pedido:** tiene permiso sanitario en Venezuela y se puede comercializar (Jenny). Sus descripciones terminan con «Medicamento: úsalo según la indicación de tu médico» (por confirmar, ver `PENDIENTES.md`).
- **ColActive® PLUS con plata (8 dic, Jenny):** lleva el texto que dio Jenny, en párrafos: qué es, «Usos.», «Beneficios.» y «Fácil de usar.» (los rótulos en negrita), con las reglas de lenguaje del sitio («úlceras vasculares», «úlceras por presión»). Una descripción con saltos de línea se muestra así, por párrafos; el primero se ve y los demás se abren con «Ver más».
- **Nombre de ColActive® PLUS con plata (8 dic, Jenny):** como en Shopify: «ColActive® PLUS Ag» y, debajo en letra más pequeña, «5 en 1: apósito de matriz de colágeno, alginato y plata» (campos `titulo` y `subtitulo` de la subfamilia). Se usa en la página del producto y en el pedido. La tarjeta de la familia y la ruta siguen diciendo «Con plata».
- **ColActive® PLUS sin plata (8 dic, Jenny):** «ColActive® PLUS» con «Apósito de colágeno sin plata» debajo. Foto principal: el apósito solo de su ficha de Shopify; miniaturas: la de ambiente hecha con IA (misma receta de la Ag, con el apósito blanco de la foto real) y el sobre. Texto de Jenny por secciones (qué es, Beneficios en lista, Indicaciones y Aplicación), con las reglas de lenguaje; se conserva siempre visible la contraindicación del fabricante (quemaduras de tercer grado y alergia al colágeno de pescado). Formato de las descripciones por líneas: «# » subtítulo, «* » punto de lista, «! » aviso siempre visible.
- **CovaWound™ Alginate Ag (8 dic, Jenny):** «CovaWound™ Alginate Ag» con «Apósito de alginato de calcio con plata» debajo, y el texto de Jenny por secciones. Foto principal: una hecha con IA del producto en uso (vista desde arriba, manos con guantes colocándolo sobre la pierna, caja y sobre en la mesa), **sin mostrar la herida**: el apósito ya la cubre. Miniaturas de su ficha de Shopify: caja de 10 × 10, apósito solo y cuerda. Desde esta foto se permite mostrar la pierna del paciente (sin cara y sin herida a la vista); siguen prohibidas las heridas, la sangre y las caras.
- **CovaWound™ Alginate sin plata (8 dic, Jenny):** «CovaWound™ Alginate» con «Apósito de alginato de calcio sin plata» debajo; texto de Jenny por secciones (Beneficios, Usos y la diferencia con la versión Ag), con las reglas de lenguaje. Fotos: 1.ª fija, la misma escena de la pierna de la versión Ag, editada con IA para este producto (apósito blanco y el sobre sin plata; la letra pequeña inventada del sobre, difuminada); 2.ª, la lámina o la cuerda según el producto abierto (Shopify no tiene una foto por medida); 3.ª, el sobre con el apósito (Shopify).
- **Foto según la presentación (8 dic, Jenny):** en la galería, la 1.ª foto queda fija (la de ambiente); la 2.ª es la de la presentación: al abrir un producto que tiene foto propia, cambia a la de su tamaño y se muestra. Antes de abrir ninguno se ve la de `fotoPresentacion`. Aplicado en CovaWound™ Alginate Ag (cuerda 2 × 30, 5 × 5, 10 × 10 y 10 × 20, fotos de Shopify); la 3.ª es el apósito solo.
- **Más de una foto por subfamilia (8 dic, Jenny):** campo `fotos`; se ven como miniaturas debajo de la principal y la cambian al tocarlas. ColActive® PLUS Ag lleva la foto de ambiente y dos de la ficha de Shopify de CTH: el apósito solo y el apósito con «Absorbente, acelera la cicatrización, reduce el dolor».
- **«Ver más»:** al abrir un producto se ve la primera oración de la descripción; el resto se abre con «Ver más». Las contraindicaciones y avisos («No se usa…», «Medicamento:…») se ven siempre. Así el precio queda en la primera pantalla del teléfono.

## Fotos y horarios de los especialistas (8 dic 2026, Jenny)

- **Fotos:** el retrato de cada especialista sale de la pieza que hizo CTH (recorte vertical 3:4, sin los textos), en `assets/equipo/`. En la tarjeta va en un recuadro vertical; en el teléfono, arriba del texto.
- **Horario sin sede:** se publican el día y la hora de consulta de cada especialista; la sede no, porque se acuerda cuando la persona agenda.

## Shorts de YouTube en «Aprende» (8 dic 2026, Jenny)

- **Los videos de «Aprende» son los Shorts del canal de YouTube de CTH** (@Cuidamostuherida). Reemplaza la idea del 19 nov de usar videos de Instagram. Social Media sube a YouTube los Shorts que publica en Instagram.
- **Se actualiza solo, sin trabajo manual:** al publicar un Short, aparece en la web. En la propuesta lo hace una tarea programada de GitHub cada hora (única excepción a «Jenny decide los commits», solo para `assets/shorts.js`); en el sitio final, una función de Cloudflare Pages que lee la misma lista. YouTube publica la lista sin clave: no hay nada que renovar.
- **Solo los Shorts de la lista de reproducción «Web» del canal,** que arma Social Media; así deciden qué va a la web sin tocar el código. Mientras esa lista no exista, se muestran todos los Shorts del canal menos los que tengan imágenes sensibles en la portada (hoy, uno: una úlcera avanzada).
- **Cómo se ven:** «Videos cortos» arriba de los artículos, tarjetas verticales con la portada y el título de YouTube, en una fila que se desliza; seis a la vista en computadora. Cada tarjeta abre el Short en YouTube en otra pestaña: la página no carga el reproductor (mismo criterio de la Cumbre). Los artículos se mantienen debajo.

## Video, SEO y Search Console (7 dic 2026, tarde, Jenny)

- **Video del inicio en pausa:** no se reproduce solo; arranca cuando la persona toca «Ver el video» y no se descarga antes. Sigue arrancando sin sonido, con «Activar sonido» (30 oct). Cuando llegue el video nuevo (dos sedes y unidad móvil), aplica igual.
- **Caso de la portada:** el de una paciente del terremoto de La Guaira, con el texto que edita la Dra. Milagros Jaimes.
- **«Abierto ahora»:** aprobado como personalización ligera (estado de cada sede según el horario).
- **SEO, datos para Google y preguntas frecuentes se preparan ya**, antes de la migración, con los datos de Search Console, como en la Cumbre. No tocan el sitio actual de Shopify.
- **Search Console de CTH en la cuenta de Jenny** (la de la Cumbre y Ethical Shields AI), para no manejar tantas cuentas. Al verificar, la cuenta de CTH se agrega como usuario con permiso «Completo», de respaldo.
- **Acceso al DNS de cuidamostuherida.com:** Jenny tiene acceso delegado «Domains Only» a la cuenta de GoDaddy de Greg, donde está el dominio (7 dic). Sin acceso a compras.

## Casos clínicos, preguntas frecuentes y lista «Web» (9 dic 2026, Jenny)

- **Casos clínicos (D6), cambiado el 1 ene 2027 (Jenny):** en la web nueva van solo los casos de Historias reales (hoy cinco) y los nuevos que envíe la Dra. Milagros Jaimes. Las 11 páginas de casos del sitio actual no se pasan: 27 visitas de Google en 16 meses. Reemplaza la decisión del 9 dic de conservarlas.
- **Preguntas frecuentes, repartidas en tres:** servicios, en la página de preguntas frecuentes; productos, en la descripción de cada subfamilia del catálogo; cuidados, en los artículos que se conservan, con validación de la Dra. Milagros.
- **Lista «Web» de YouTube:** existe desde el 9 dic (`PLaPXRoqKKLoQ`). Desde ahora solo salen en «Aprende» los Shorts que Social Media agregue a esa lista.
- **Artículos repetidos (D4):** los dos de colágeno se unen en `colageno-acelera-cicatrizacion`. «¿Qué es un apósito?» (`diferencias-aposito-gasa`) se conserva como artículo propio y recibe el de «¿Qué compone a un apósito?» (`cual-es-la-diferencia-entre-una-gasa-y-un-aposito`). `diferencia-entre-aposito-y-gasa` se conserva. Redirecciones 301, al migrar.
- **Preguntas frecuentes: 12 (Jenny, revisadas con Codex).** Reemplazan las 34 anteriores, que repetían información. Una sola lista, sin temas. Se dice «tratamiento de heridas a domicilio». Empresas, fisiatría y jornadas de ecografía tienen su información en sus páginas; salen vacantes y capacitaciones.
- **Primera consulta:** incluye la valoración del médico, la curación y un apósito; el precio cambia con un procedimiento avanzado o más de un apósito; se puede pedir solo la valoración. Fuente: el tabulador vigente de la Dra. Milagros (en Drive; los montos no se publican ni van en este repositorio).
- **Especialistas publicados (pedido de CTH a Jenny):** por ahora solo los cuatro que tienen ficha: Dra. Milagros Jaimes, Dr. Pedro Hinojosa, Dra. Risnel Cedeño y Lic. Zerimar Fernández. Con los demás todavía no hay acuerdo: no salen sus nombres ni las especialidades que dependían solo de ellos (cirugía plástica, medicina interna e infectología, traumatología y ortopedia). Reemplaza, por ahora, los nueve del 11 nov. La línea de credenciales no sale hasta que CTH las envíe.
- **Minoristas:** CTH ya no ofrece los 16 productos (Walgreens, NeilMed, New Skin, Band-Aid, Feel Good). Al migrar, sus direcciones dan 410.
- **Teléfono en la web nueva:** solo el de CTH, +58 416-618-1760. No va el de Medical Shields (+58 414-9172701), tampoco en los artículos del blog que se pasen desde Shopify.
- **Atención domiciliaria (texto de Jenny):** presentación, «¿Por qué elegir la atención a domicilio?» en tres tarjetas y cierre con su texto. Sale «Para quién es», que repetía lo mismo, y «Qué hacemos en tu casa» dice Evaluamos, Curamos y Damos seguimiento.
- **Carrusel de fotos en Atención domiciliaria (Jenny):** dos fotos hechas con IA y, cuando llegue, una real de la unidad móvil. Con flechas, puntos y deslizando en el teléfono; no se mueve solo. Las fotos con IA llevan siempre «Imagen ilustrativa»; las reales, no.
- **Fotos con IA de pacientes en su casa:** realistas, no perfectas, en cuartos sencillos y limpios, sin herida a la vista. Desde esta fecha pueden verse caras, de personas inventadas que no miran a la cámara. El logo de la bata se coloca con el archivo real. Reemplaza «sin caras» del 7 y 8 dic solo para estas fotos. Costo: 405 créditos (tres generaciones).

## Telemedicina, catálogo y validaciones (10 dic 2026, Jenny)

- **Telemedicina:** el especialista **orienta** sobre los cuidados y el seguimiento a distancia; la web no dice que indica el tratamiento. Beneficios en tres tarjetas: Consulta sin traslados, Orientación para tu caso y Seguimiento de tu tratamiento. Sale «Cuándo te sirve», que repetía lo mismo.
- **Fotos de pacientes con IA:** el paciente aparece acompañado por un familiar, como suele llegar (por ejemplo, una señora con su hijo adulto). Personas inventadas, también el especialista de la pantalla. Al nombrar Venezuela en el prompt, agregar «no flags».
- **Preguntas frecuentes:** las 12 quedan validadas por la Dra. Milagros, con sus cambios. Se dice «el especialista» (genérico), no «la especialista».
- **Dolor (Dra. Milagros):** los apósitos CovaWound y ColActive ayudan a aliviar el dolor o la incomodidad, porque protegen la herida y evitan molestias al retirarlos; no son analgésicos. Texto en el catálogo: «Ayuda a aliviar el dolor. Protege la herida y evita molestias al retirar el apósito. No es un analgésico.»
- **Fotos por presentación:** cada medida muestra solo las fotos de su apósito (campo `fotos` del producto), dentro de su tarjeta al abrirla. Una foto de otra medida no se usa (por ejemplo, la caja de 10 × 10 cm en un producto que no la tiene). Fuentes: las fichas de Shopify de CTH y de medicalshields.com (empresa del grupo). No se usan fotos con heridas a la vista; las fechas de vencimiento visibles se borran.
- **Usos por presentación:** el formato para el sacro se usa solo en esa zona, sobre todo en úlceras por presión; el de talón, en heridas del talón (campo `usos` del producto). Imagen con IA del sacro: solo la zona, sin el cuerpo entero, con «Imagen ilustrativa».
- **Fotos con IA en el catálogo:** su archivo lleva «-ilustrativa-» en el nombre y la página les pone el rótulo «Imagen ilustrativa».
- **Cuando las fuentes no coinciden en el nivel de exudado, va el de Covalon** (por ejemplo, Foam con borde: leve a moderado).
- **IV Clear® y SurgiClear®** llevan siempre visible: «No se usa si hay alergia o sensibilidad a la clorhexidina o a la plata»; IV Clear®, además, «Lo coloca el personal de salud». Se confirma con las instrucciones de uso del fabricante.
- **Precios:** se mantienen los de la lista de CTH (precio al cliente final, según entiende Jenny) mientras CTH responde por la diferencia de 30 % con Shopify.

## Títulos sin punto final (14 dic 2026, Jenny)

- **Los títulos y subtítulos no llevan punto final** cuando van solos en su línea (norma de la RAE). Si tienen dos oraciones en la misma línea, se conserva el punto del medio; si cada oración va en su propia línea, no llevan ninguno. Aplicado en los dos títulos del inicio que lo tenían: la portada («Prevenimos y tratamos tus heridas / Cuidamos tu piel») y el cierre («Una herida que no sana afecta tu calidad de vida. No esperes más»).

## Unidad: beneficios y videos «Cómo llegar» (14 dic 2026, Jenny)

- **«¿Por qué elegir la Unidad?»** con tres tarjetas, armadas con textos ya validados (sin afirmaciones clínicas nuevas): Diagnóstico y tratamiento en un solo lugar, Un equipo para tu caso y Dos sedes en Caracas. La primera dice que el láser y la ecografía están en San Bernardino.
- **Videos «Cómo llegar» en el encabezado de Unidad,** uno por sede, en lugar de las dos fotos verticales. Son los reels de CTH (recorrido real hasta el edificio y la puerta del consultorio), con el archivo original. Quedan en pausa y no se descargan hasta que la persona toca reproducir. No se hacen con IA.
- **«Ver cómo llegar ↑» en «Nuestras sedes»,** en lugar de «Ver en el mapa»: sube al video de esa sede y lo reproduce. **No se enlaza a Google Maps ni a Waze**, porque en Venezuela no están bien actualizados (Jenny).
- **El equipo láser y el ecógrafo (ecografía y Doppler) están en la sede de San Bernardino** (Jenny). Se dice en las secciones del láser y de la ecografía de Unidad, en «Dónde te atendemos» de Fisiatría y en la primera tarjeta de «¿Por qué elegir la Unidad?».
- **El láser todavía no se usa (Jenny, 14 dic): todas sus funciones van como «Próximamente».** En Unidad, la sección conserva su título y su formato del 11 nov (texto a la izquierda, fichas a la derecha) con «Próximamente» arriba y fichas blancas con letras verde oscuro: Heridas que tratamos, ¿Cómo actúa?, ¿Para qué sirve? (cicatrización de heridas, fisiatría y dolor, tratamiento de várices y cuidado de la piel, con enlaces a Fisiatría y Cuidamos tu piel; sin arañitas ni hongos) y Ventajas. Funciones según el fabricante (Triangel, láser de diodo 980 + 1470 nm). Sin botón para agendar. Faltan por ajustar Fisiatría, el inicio, Prevención y la pregunta frecuente del láser.
- **Unidad, orden y textos de arriba (Jenny, 14 dic):** encabezado «Equipo multidisciplinario y personal dedicado a darte la mejor atención. Equipos de última generación.»; «Nuestras sedes» con dirección y «Ver cómo llegar ↑» en cada sede (sin «¿Cómo llegar? Ver preguntas frecuentes»); «Tratamos heridas…» con «Un médico evalúa tu caso, diseña tu plan de curación con apósitos de tecnología avanzada y te acompaña en cada control.».
- **Ecografía y Doppler antes del láser en Unidad (Jenny, 14 dic):** la ecografía ya se hace y el láser es próximamente. Fondo blanco con tarjetas con borde. Su subtítulo dice que está en la sede de San Bernardino.
- **El servicio se llama «Ecografía Doppler»** (Jenny, 14 dic), no «Ecografía General y Doppler» ni «Ecografía y Doppler». Sale de los botones de «Una unidad multidisciplinaria», porque ya tiene su sección propia en Unidad. La pregunta frecuente también dice «ecografía Doppler» (corregido el 14 dic). El inicio, Prevención y la pregunta frecuente siguen presentando el láser como activo, como Fisiatría, hasta que el equipo funcione.
- **OH Laboratorio (Jenny, 14 dic):** CTH tiene una alianza con OH Laboratorio, en la sede de Altamira, para procesar los exámenes (los de la Unidad y las muestras que CTH toma fuera de ella; esto último no se publica). En «Una unidad multidisciplinaria» el botón se llama «OH Laboratorio» y el panel dice: «Tenemos una alianza con OH Laboratorio, en nuestra sede de Altamira, para procesar tus exámenes.» Se escribe «OH Laboratorio».
- **«Dónde te atendemos» de Unidad sin las direcciones (Jenny, 14 dic):** la tarjeta de las sedes dice «San Bernardino y Altamira, de lunes a viernes, de 8:00 a. m. a 5:00 p. m.» y «Ver las sedes ↑»; las direcciones quedan en «Nuestras sedes» y en el pie. «Cómo te atendemos» queda como está.
- **Unidad sin «¿Por qué elegir la Unidad?» (Jenny, 14 dic):** la sección de beneficios sale de la página (sus tres tarjetas del mismo día quedan superadas). «¿Tienes dudas?» lleva un solo botón, «Ver preguntas frecuentes», a la página de preguntas.
- **Unidad sin «Dónde te atendemos» (Jenny, 14 dic):** sale por redundante. Reemplaza, solo para Unidad, la regla del 9 nov de poner esa sección después de «Cómo te atendemos» (en Prevención de complicaciones sigue). En el paso 2 de «Cómo te atendemos», el botón pasa a «Ver las sedes ↑».
- **Fisiatría no se toca por ahora (Jenny, 14 dic, consultado con CTH):** el equipo láser ya está en la sede de San Bernardino y solo falta armarlo. Se mantienen el nombre «Fisiatría avanzada y terapia láser» y los textos de la página. Cuando el láser empiece a funcionar, la sección del láser de Unidad deja de decir «Próximamente».

## Prevención, terapia láser, fisiatría y videos (15 dic 2026, Jenny)

- **«Quiero que me contacten»** en todos los botones del sitio (14 botones en 9 páginas). Reemplaza «Prefiero que me contacten» (30 oct).
- **Prevención de complicaciones, encabezado (texto de Jenny):** etiqueta «Prevención y cuidado de heridas»; «¿Tienes una herida reciente o una cirugía programada?»; botones «Agenda tu valoración» (WhatsApp, `WEB-PREVENCION`) y «Quiero que me contacten». La página es para quien tiene una herida que empieza y para quien se va a operar o ya se operó.
- **Prevención, sección nueva «Te acompañamos en cada etapa de tu cicatrización»** (texto de Jenny), con tres etapas: herida reciente, cirugía programada y después de operarse; cierre «Habla con nuestro equipo» (WhatsApp, «quiero información»).
- **«Cuándo prevenir» se queda con sus tres tarjetas** (Jenny prefiere las tres, aunque la de cirugía repita en parte las etapas).
- **Prevención: la ecografía Doppler va antes del láser**, con el texto de Jenny; el láser lleva «Próximamente», el texto de Jenny y enlace a `laser.html`.
- **Terapia láser con página propia, `laser.html`** (no se transforma `fisiatria.html`): encabezado «Láser terapéutico para el dolor, la rehabilitación y el cuidado de heridas» (las tres en azul), «¿Cómo puede ayudarte la terapia láser?» (tres tarjetas), «Un equipo, muchos usos» (fisioterapia, tratamiento de várices y estética corporal, todas «Próximamente», con los usos que declara el fabricante, y «Y más usos que iremos sumando»; sin arañitas ni hongos, 14 dic) y cierre en ficha verde claro «¿La terapia láser es adecuada para ti?». Foto pendiente del equipo en la sede; el video del fabricante no se usa. Código `WEB-LASER`.
- **Tarjeta del inicio «Terapia láser y fisiatría»** con el diseño de las demás tarjetas; en su panel, «Conoce la terapia láser» (lleva a `laser.html`) y «Consulta de fisiatría» (lleva a `fisiatria.html`).
- **`fisiatria.html` es la página de la consulta de fisiatría:** encabezado «Recupera tu movilidad con la consulta de fisiatría»; «En la consulta de fisiatría» (evaluación, terapias no quirúrgicas y manejo del dolor); la terapia láser en fisiatría como «Próximamente» con enlace a `laser.html`; sale «Quién te atiende»; la consulta se da en las dos sedes y el láser está en San Bernardino. Reemplaza «Fisiatría no se toca por ahora» (14 dic).
- **Hoy, fisiatría ofrece terapias no quirúrgicas y manejo del dolor;** el láser se sumará cuando funcione.
- **La ecografía Doppler también se hace a domicilio** (Jenny): dicho en Unidad y en Atención domiciliaria. Reemplaza «solo en San Bernardino» (14 dic) para la ecografía; el láser sigue solo en San Bernardino.
- **Ficha «Heridas que tratamos» del láser:** queda como la escribió la Dra. Milagros; ni el catálogo ni el protocolo del fabricante nombran otras heridas.
- **Material ya publicado:** lo que CTH ya publicó (sitio actual, Instagram) y lo de las marcas se usa sin pedir permiso ni aclararlo. Instrucciones y fotos de productos se toman de la página de CTH o del fabricante.
- **Precios:** los de la lista que envió Ros; los productos que no están en esa lista no se usan (por ejemplo, CovaGuard™ y CovaView™ IV). Reemplaza la consulta del 10 dic sobre la diferencia con Shopify.
- **Pedidos `WEB-PEDIDO`:** los atiende personal de CTH; a nosotras solo nos toca el WhatsApp.
- **Formulario de Corporativo:** va a info@cuidamostuherida.com y lo atiende CTH.
- **Telemedicina:** se pueden usar «orienta» e «indica»; la página no cambia y el video de la Dra. Milagros va tal cual.
- **Credenciales de los especialistas:** no se piden ni se publican (universidad y número de colegiado; en Venezuela es delicado).
- **Videos de Instagram en la web:** como Shorts de YouTube en la lista «Web», con título y sin nombres de especialistas. Selección (por confirmar con el comité): Unidad, «Cerrar una herida no depende de una pomada» (29 oct); Atención domiciliaria, visita a domicilio con ecografía Doppler (9 ago); Telemedicina (5 oct); Prevención, «¿Qué es normal después de una cirugía?» (25 sep) en las etapas; Prevención, pie diabético (23 ago) en «Personas con diabetes» y úlceras por presión (9 jul) en «Pacientes en cama», como enlace «Ver video» dentro de la tarjeta; catálogo, «¿Alginato con plata o sin plata?» (7 sep) en los dos CovaWound™ Alginate. No se usan: la otra visita a domicilio (26 jul, repetida), la de las válvulas de las venas, artrosis y dolor de rodilla (traumatología) y la de fisiatría del 10 jun (no la presenta la Dra. Milagros). En espera: escleroterapia, cicatrices y el caso de éxito del 14 oct.

## Historias reales, Prevención y catálogo (16 dic 2026, Jenny)

- **Historias reales con tres casos de éxito,** en este orden: úlcera de pie diabético con exposición de tendón, úlcera venosa de gran extensión y heridas traumáticas en ambas piernas (doble sismo, atención a domicilio). Tarjetas iguales en el inicio y una ficha por caso en `caso.html?c=<id>`. Sale la tarjeta del testimonio entre corchetes.
- **Textos de los casos:** los de Jenny, resumidos por nosotras para que los entienda un médico y un paciente. **Van en el lenguaje de la Dra. Milagros** («lesión», «úlcera venosa»): excepción, solo en los casos, a las reglas de lenguaje del sitio. Se nombran infectología y traumatología (excepción a la decisión del 9 dic, solo en los casos). Llevan la edad y la causa; nunca el nombre ni otro dato que identifique al paciente. Con consentimiento de los pacientes.
- **Fotos de los casos:** las originales del documento, sin metadatos, con nombres neutros, sin recortes ni cambios de color. En la galería, las de heridas abiertas se ven difuminadas hasta que la persona toca «Ver fotografías». La foto clínica de la tarjeta del pie diabético también va difuminada («Imagen clínica · toca para ver»). El caso del sismo va solo con antes y después, como lo envió la Dra. Milagros.
- **Cierre de cada ficha:** «Cada herida tiene su historia. Permítenos ayudarte con la tuya.», botón «Solicitar una valoración por WhatsApp» (`WEB-CASOS`) y el aviso de que los resultados pueden variar.
- **Hidrocoloides en pie diabético (Dra. Milagros, 10 dic):** solo con indicación de un especialista. Aviso siempre visible en los tres Hydrocolloid.
- **Prevención:** «¿Por qué prevenir?» (texto de Jenny) va después de «Cómo funciona». «Dónde te atendemos» y el cierre quedan como estaban. La tarjeta «Cuidamos tu piel» no cambia hasta que responda el comité.
- **Pregunta frecuente del láser:** «Hacemos ecografía Doppler. La terapia láser para heridas y fisiatría estará disponible próximamente.» **Pie de las 15 páginas:** «Terapia láser y fisiatría», como la tarjeta del inicio.
- ~~**Cuidamos tu piel y Corporativo:** no se tocan hasta tener la información del comité.~~ Superado el 1 ene 2027: ver las entradas de Corporativo y de Cuidamos tu piel de ese día.
- **Formato de las fichas del catálogo:** las mismas secciones, Beneficios y Usos (y Aplicación si el texto la trae). ColActive® PLUS Ag: texto de Jenny con el folleto de Covalon y su contraindicación. Platsul: nombre y subtítulo de Shopify; Platsul® Ag no lleva «Medicamento». Se dice «úlceras vasculares» y «úlceras por presión»; los avisos de dolor siguen la forma validada por la Dra. Milagros («se retira sin molestias… No es un analgésico»).
- **Fotos del catálogo:** se usan las de la tienda Shopify de CTH y de medicalshields.com. La de uso de SurgiClear® (incisión cerrada con puntos) se usa. **La foto de uso va primero**, en la ficha y en la tarjeta del catálogo, también en las familias de Covalon. Platsul® Ag no lleva foto con IA.
- **Fotos con IA de productos:** primera con herida a la vista, a pedido de Jenny: Hydrocolloid sin borde colocándose sobre una quemadura leve. Va como cualquier miniatura, sin difuminar. Las escenas muestran el miembro completo y en postura natural (el codo aislado pareció una amputación; una rodilla salió torcida).

## Respuestas de la Dra. Milagros (17 dic 2026)

- **Ecografía Doppler en Prevención:** se presenta como herramienta de detección: «permite identificar riesgos o alteraciones en la circulación de la sangre por las arterias y las venas». Las várices siguen como motivo para hacer el estudio.
- **El láser no se presenta para el tratamiento de várices:** ese servicio se ofrecerá a mediano o largo plazo, cuando CTH tenga quirófano. Sale de `laser.html` («Un equipo, muchos usos» queda con Fisioterapia y Estética corporal), de «¿Para qué sirve?» en Unidad y de la tarjeta del inicio. Reemplaza, para las várices, lo del 14 y el 15 dic.
- **Cantidad de líquido: la del fabricante,** en el catálogo y en el artículo «¿Qué es un apósito?», para que digan lo mismo (espuma, leve a abundante según el modelo; hidrocoloide, leve a moderado).
- **Hydrocolloid (los tres):** nombre como en Shopify («CovaWound™ Hydrocolloid sin borde / con borde», «Apósito hidrocoloide para heridas»; el delgado, «CovaWound™ Hydrocolloid delgado», «Apósito hidrocoloide delgado y transparente»), Beneficios y Usos del fabricante y el aviso del pie diabético.
- **Imagen del sacro:** confirmada.
- **Fisiatría y las etapas de Prevención:** sin observaciones; quedan como están.
- **Videos de Instagram:** el comité respondió «sí» a la selección del 15 dic.

## Respuestas del comité y de la Dra. Milagros (20 y 21 dic 2026)

- **Direcciones de las sedes (comité):** San Bernardino: «Centro Clínico Profesional Caracas (anexo de Clínicas Caracas), piso 13, consultorio 1308». Altamira: «Av. Francisco de Miranda, Edificio Banco del Orinoco, local 1, dentro de OH Laboratorio, diagonal al Centro Plaza, Urb. La Floresta». Iguales en todas las páginas.
- **Especialidades por modalidad (comité):** en la Unidad y a domicilio, todas las especialidades, incluida fisiatría; por telemedicina, solo cuidado de heridas.
- **Telemedicina:** por videollamada de WhatsApp; el paciente solo necesita un teléfono con WhatsApp.
- **Teléfono:** el de llamadas es el mismo del WhatsApp; se mantiene un solo número.
- **Seguros:** se mantiene «no tenemos convenios directos con aseguradoras».
- **Servicios que se publican (comité):** estética facial y equipo de luminiscencia; no la dermatóloga ni la próxima jornada de ecografía. Escleroterapia y tratamiento de cicatrices se hacen hoy en la Unidad.
- **Preguntas frecuentes (Dra. Milagros, 20 dic):** tipos de heridas empieza por las heridas posoperatorias; telemedicina: «El especialista revisa tu caso a distancia y te orienta en el cuidado y el seguimiento de tu herida. Si ya tienes quien te haga las curaciones, podemos coordinar las indicaciones con ese profesional»; primera consulta: «Incluye la valoración del médico, el diagnóstico y el plan de tratamiento. El precio cambia si necesitas una curación, un procedimiento avanzado o más de un apósito». Se mantiene «el especialista» (genérico, decisión del 10 dic) aunque su texto dice «la especialista», y «posoperatorias», como en el resto del sitio.
- **YouTube (17 dic):** Jenny sube y programa los videos en el canal de CTH (antes, Social Media), con su propia cuenta invitada como Editor (limitado), no con la cuenta de CTH. En «Aprende» manda la fecha de publicación (el más nuevo primero, hasta 12); solo entran los videos públicos de la lista «Web».
- **Panel de Cuidamos tu herida en el inicio (21 dic, Jenny):** sin la opción de fisiatría; quedan Unidad, Atención domiciliaria y Telemedicina. La fisiatría está en su propia tarjeta, «Terapia láser y fisiatría». Reemplaza lo de «además se incluye en Cuidamos tu herida».
- **Menú (21 dic, Jenny):** sin «Fisiatría»; queda Corporativo · Cuidamos tu herida · Prevención · Productos · Aprende · Nosotros · Preguntas frecuentes. Reemplaza la regla anterior del menú con «Fisiatría».
- **Carrito en el encabezado (21 dic, Jenny):** para que se sepa que se puede comprar en línea. Por ahora lleva a `pedido.html`, que envía el pedido por WhatsApp (la web no cobra). Muestra cuántos productos hay en el pedido.
- **Casos de éxito de otros centros (21 dic):** cuando parte del tratamiento la hizo otro servicio (como la cirugía plástica en el caso de biopolímeros), el texto lo dice; no se presenta el resultado como solo de CTH. **«Historias reales» en una fila con flechas (Jenny, 21 dic; reemplaza la rejilla):** como los videos, los casos se pasan con flechas o con el dedo y no se apilan en el teléfono. Tres a la vista en computadora, dos en tableta y uno en teléfono (se asoma el borde del siguiente). Las flechas se ocultan si todos caben.
- **Cabecera fija (21 dic, Jenny):** la cabecera de CTH (logo, menú y carrito) queda siempre visible al desplazarse, sobre todo por el teléfono; tocar el logo lleva al inicio. La barra del grupo no queda fija.

## Artículos de «Aprende» y casos (23 y 29 dic 2026, Jenny)

- **Aprobaciones:** los casos y todos los artículos, los de la página actual y los de la nueva, están evaluados y aprobados por la Dra. Milagros. No se le vuelven a enviar. Los textos nuevos de Fisiatría (21 dic) también están validados (Jenny, 1 ene 2027).
- **Permiso de los pacientes:** se usan sus casos sin exponer sus nombres.
- **«¿Qué es un apósito?» queda como artículo propio** (se reconfirma lo del 9 dic).
- **«Aprende» en el inicio:** tres artículos en carrusel, en este orden: quemaduras por fuegos artificiales, qué apósito usar y diferencia entre gasa y apósito. Reemplazan las tres tarjetas anteriores.
- **Los artículos viven en `aprende/<slug>/`,** con el slug del blog actual, para que la ruta se conserve al migrar.
- **Datos personales en el sitio actual:** si aparece el nombre o la cédula de un paciente en Shopify, se corrige de inmediato, con aprobación de Jenny, sin esperar a la migración; y se pide a Google que borre el fragmento y vuelva a leer la página.

## Equipo de la Unidad (1 ene 2027, Jenny)

- **Se publican también** la Dra. Marianela Rojas, el Dr. Jesús Lozada y Carmen Ayala (enfermera), con los datos de sus piezas. Reemplaza «solo los cuatro» del 9 dic. El equipo de la web queda con siete personas (respuesta de la Dra. Milagros, 1 ene): Dra. Milagros Jaimes, Dr. Pedro Hinojosa, Dra. Risnel Cedeño, Dr. Jesús Lozada, Dra. Marianela Rojas, Lic. Zerimar Fernández y Carmen Ayala. Los demás médicos no se publican todavía y no se vuelve a preguntar por ellos; si Jenny lo indica, se agregan con su ficha.
- **Carmen Ayala** va en «Cuidado de heridas», como Enfermería, sin especialidad médica.

## «Aprende», «Abierto ahora» e imágenes (1 ene 2027, Jenny)

- **Los artículos llevan la cabecera y el pie del sitio,** como las demás páginas.
- **«¿Qué es un apósito?»** va como artículo normal, no en carrusel: responde la pregunta en la primera frase, que es lo que Google muestra.
- **Una página por producto (Jenny, 1 ene):** 19, en `products/<ruta>.html`, con la dirección que Google ya conoce. La web nueva no usa Shopify: solo se conserva el texto de la dirección. La descripción va arriba, una sola vez, con «Ver más», y debajo «Desde USD …» y las presentaciones; antes se repetía en cada presentación. Los enlaces viejos del catálogo (`?m=&f=&s=`) llevan a estas páginas.
- **Corporativo, «Lo que gana la organización» (Jenny, 1 ene):** en lugar de tres beneficios, las preguntas que se hace un gerente y una aseguradora, cada una con el problema y cómo ayuda CTH. Levanta, para esta sección, lo de «no se toca hasta tener la información del comité» (16 dic). Sale de la propuesta corporativa del 9 nov; sin cifras, sin promesas clínicas y sin presentar el convenio como un seguro. **Va de primera, después del encabezado.** Las empresas e instituciones reciben solo un reporte de uso; las aseguradoras, reportes de evolución con la autorización del asegurado.
- **Corporativo, formulario (Jenny, 1 ene):** abre WhatsApp con los datos ya escritos (`WEB-CORPORATIVO`) o, con «Prefiero enviarla por correo», el correo de la persona dirigido a info@cuidamostuherida.com. La web no guarda nada (`assets/corporativo.js`). Botón «Continuar en WhatsApp» en lugar de «Enviar solicitud».
- **Corporativo, sin corchetes (Jenny, 1 ene):** «Convenio con tarifa por caso.»; «Capacitación para el equipo de salud.»; en Instituciones sale la línea de otras modalidades.
- **Cuidamos tu piel (Jenny, 1 ene):** salen Péptidos (también del inicio y de Prevención), la línea de otros servicios y la sección de beneficios. Quedan tres áreas: láser, dermatología y cosmetología, sin corchetes, con «Próximamente». El láser dice «el mismo equipo de la terapia láser», porque todavía no se usa. Foto del encabezado: una paciente en la Unidad con un médico que le aplica el láser en la cara, hecha con IA. Reemplaza, para esta página, el «no se toca» del 16 dic.
- **Espacios vacíos (Jenny, 1 ene):** Prevención, sin la línea de otros casos ni el espacio de foto del encabezado; Atención domiciliaria, «Escríbenos y te confirmamos si llegamos a tu zona» en lugar de la lista de zonas; `laser.html`, foto hecha con IA (láser en el hombro); inicio, la Cumbre del 12 al 14 de mayo de 2027 en el C.C. Líder, en Caracas (de la web de la Cumbre). El botón «Conocer la Cumbre» abre cumbrechp.org en otra pestaña.
- **Logo de Ethical Shields Group (Jenny, 1 ene):** abre ethicalshieldsgroup.com en otra pestaña, en el encabezado, en la lista «Conoce el grupo» y en el pie (`assets/grupo.js`). **Ethical Shields AI** también lleva enlace, a ethicalshields.ai.
- **El menú del encabezado va directo a la página (Jenny, 1 ene),** no a la sección del inicio: Corporativo, `corporativo.html`; Cuidamos tu herida, `unidad.html`; Prevención, `prevencion-de-complicaciones.html`; Productos, `productos.html`; Aprende, `aprende/`. «Nosotros» sigue en la sección de la Cumbre del inicio, porque no tiene página propia. En `unidad.html`, debajo del encabezado, una franja lleva a Atención domiciliaria y Telemedicina («¿No puedes venir a la Unidad?»).
- **Tarjetas de heridas del inicio (1 ene):** pie diabético, úlceras por presión y úlceras vasculares llevan a su caso de Historias reales («Ver un caso real →»); quemaduras, al artículo («Ver consejos →»). Los corchetes que quedan son solo los de la política y los términos.
- **«Aprende» queda con cuatro artículos:** quemaduras por fuegos artificiales, qué es un apósito, qué apósito usar y diferencia entre gasa y apósito. **Los otros 26 del blog no se pasan a la web nueva** (Jenny, 1 ene, con los datos de Search Console): sumaron 64 visitas de Google en 16 meses y llenan la página sin ser útiles. Siguen en la web actual hasta publicar; al migrar, cada dirección va con 301 a su equivalente o con 410 si no lo tiene. Reemplaza la lista por temas del mismo día y, para esos 26, la regla de conservar las rutas del blog (30 oct).
- **«Abierto ahora»** en las sedes y en el pie, con la hora de Caracas. CTH no atiende el 1 de enero, el 1 de mayo, el 24 de junio, el 5 de julio, el 12 de octubre ni el 25 de diciembre; los demás feriados, atiende normal. **La web no dice «cerrado»** ni por feriado ni por horario, porque CTH responde por WhatsApp: cuando las sedes no atienden, el aviso no sale.
