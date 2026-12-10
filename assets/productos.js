/* CATÁLOGO DE PRODUCTOS DE CTH · contenido, no código (19 nov 2026; precios desde el 4 dic 2026)
   Arma productos.html por niveles: Marca › Familia › Subfamilia › productos. Lo usa también el pedido (pedido.html).

   Fuente: las listas de CTH del 4 dic 2026 («PRECIOS_PLATSUL_CTH» y «PRECIOS_VENTAS_CTH»): 74 productos.
   7 dic 2026: lista de Covalon con los 22 precios que faltaban; el resto, sin cambios. Ya no queda ningún «Consultar precio».
   Cada subfamilia es un título de la lista (por ejemplo «CovaWound Hydrocolloid Con borde»), y su foto es la de la lista.
   Una foto de ambiente (producto en escena, no recortado) se nombra «…-ambiente.jpg»: llena todo el recuadro
   en lugar de verse pequeña al centro (8 dic).
   Opcionales en la subfamilia (8 dic): titulo y subtitulo (reemplazan «Familia Subfamilia» en la página del
   producto y en el pedido), fotos (fotos adicionales, se ven como miniaturas debajo de la principal) y
   fotoTarjeta (otra foto para la tarjeta de la subfamilia en la página de la familia).
   Un producto puede llevar su foto (foto, la de su presentación): va 2.ª en la galería y cambia al abrirlo;
   fotoPresentacion (código) dice cuál se ve antes de abrir ninguno (8 dic).
   Si lleva varias (fotos), se ven solo esas dentro de su tarjeta al abrirlo (10 dic).
   Una foto «…-ilustrativa-…» lleva el rótulo «Imagen ilustrativa» (hecha con IA, 10 dic).
   También puede llevar sus usos (usos): reemplazan, solo en ese producto, el texto de la sección «# Usos» (10 dic).
   Precio público final por unidad, en USD, redondeado a dos decimales. Venta por unidad, no por caja.
   La existencia se guarda pero NO se muestra (Jenny, 4 dic): todos los productos se pueden pedir y CTH confirma la
   disponibilidad por WhatsApp. Al llegar una lista nueva, se actualizan aquí el precio y la existencia por código.

   Regla (Jenny, 19 nov 2026): la descripción se publica tal como la declara el fabricante, sin reformularla.
   Mientras no llegue, queda en null y la página muestra el espacio pendiente entre corchetes.

   Estructura:
   marcas: [{ id, nombre, foto, familias: [{ id, nombre, foto, subfamilias: [{ id, nombre, foto, descripcion,
     productos: [{ codigo, nombre (presentación: medida y nota de la lista), precio (o null: «Consultar precio»),
     existencia ('disponible' | 'baja' | 'pedido' | 'agotado'; no se muestra) }] }] }] }]
   Si una familia tiene una sola subfamilia, la página pasa directo a sus productos. */
window.CTH_CATALOGO = {
  marcas: [
    {
    id: 'covalon',
    nombre: 'Covalon',
    foto: 'assets/productos/covalon.png',
    familias: [
      {
        id: 'covawound',
        nombre: 'CovaWound™',
        foto: 'assets/productos/covawound-silicone-sin-borde.png',
        subfamilias: [
          {
            id: 'silicone-sin-borde',
            nombre: 'Silicone sin borde',
            foto: 'assets/productos/covawound-silicone-sin-borde.png',
            descripcion: 'Apósito de espuma de silicona suave, absorbente y autoadherente: el adhesivo de silicona no se pega al lecho de la herida. Para heridas con exudado moderado a abundante, como úlceras por presión, de pierna y de pie, quemaduras superficiales y de espesor parcial, y heridas traumáticas y quirúrgicas.',
            productos: [
              { codigo: '1000505', nombre: '5 cm × 5 cm', precio: 6.05, existencia: 'disponible' },
              { codigo: '1000507', nombre: '5 cm × 7 cm', precio: 7.26, existencia: 'disponible' },
              { codigo: '1001010', nombre: '10 cm × 10 cm', precio: 9.68, existencia: 'disponible' },
              { codigo: '1001212', nombre: '12,5 cm × 12,5 cm', precio: 14.53, existencia: 'baja' },
              { codigo: '1001520', nombre: '15 cm × 20 cm', precio: 20.58, existencia: 'disponible' }
            ]
          },
          {
            id: 'silicone-con-borde',
            nombre: 'Silicone con borde',
            // Nombre como en Shopify; texto preparado con la descripción del fabricante y la ficha de Shopify, aprobado por
            // Jenny (10 dic). «Ayuda a aliviar el dolor»: confirmado por la Dra. Milagros para CovaWound (10 dic).
            titulo: 'CovaWound™ Silicone con borde',
            subtitulo: 'Apósito autoadhesivo de suave espuma de silicona',
            // Fotos (Jenny, 10 dic): al entrar, una de cada formato; al abrir una presentación, solo las suyas (campo fotos del
            // producto). Son de la ficha de Shopify, salvo la del sacro en uso, hecha con IA
            // (trabajo/2026-12-10-producto-covawound-silicone-sacro/). No va la de la caja: es la de 10 × 10 cm, que no está en la lista.
            foto: 'assets/productos/covawound-silicone-con-borde-ambiente.jpg',
            fotos: ['assets/productos/covawound-silicone-con-borde-aposito.jpg', 'assets/productos/covawound-silicone-con-borde-sacro.jpg'],
            descripcion: 'Apósito de espuma con borde adhesivo de silicona para heridas con exudado moderado a abundante.\n' +
              '# Beneficios\n' +
              '* Absorbe el exudado. La espuma retiene el líquido de la herida y ayuda a evitar que la piel de alrededor se macere.\n' +
              '* Retiro suave. El adhesivo de silicona no se pega al lecho de la herida y se retira sin dañar el tejido nuevo.\n' +
              '* Ayuda a aliviar el dolor. Protege la herida y evita molestias al retirar el apósito. No es un analgésico.\n' +
              '* Protege la herida. La capa exterior es una barrera contra los líquidos y la contaminación externa.\n' +
              '* Se fija solo. El borde adhesivo facilita la colocación.\n' +
              '* Formatos para talón y sacro. Se adaptan a dos zonas donde son frecuentes las úlceras por presión.\n' +
              '# Usos\n' +
              'Úlceras por presión, de pierna y de pie, zonas donantes de piel, quemaduras superficiales y de espesor parcial, y heridas traumáticas y quirúrgicas.',
            productos: [
              { codigo: '1012026', fotos: ['assets/productos/covawound-silicone-con-borde-ambiente.jpg', 'assets/productos/covawound-silicone-con-borde-talon.jpg'], nombre: 'Talón · 20 cm × 26,5 cm', precio: 31.47, existencia: 'disponible',
                usos: 'Diseñado para heridas en el talón con exudado moderado a abundante, como las úlceras por presión.' },
              { codigo: '1012530', fotos: ['assets/productos/covawound-silicone-con-borde-aposito.jpg'], nombre: '25 cm × 30 cm', precio: 72.63, existencia: 'disponible' },
              { codigo: '1051517', fotos: ['assets/productos/covawound-silicone-con-borde-sacro-ilustrativa-ambiente.jpg', 'assets/productos/covawound-silicone-con-borde-sacro.jpg'], nombre: 'Sacro · 15 cm × 17 cm', precio: 33.89, existencia: 'disponible',
                usos: 'Diseñado para la zona del sacro, en la parte baja de la espalda. Se usa sobre todo en úlceras por presión con exudado moderado a abundante.' }
            ]
          },
          {
            id: 'silicone-con-borde-lite',
            nombre: 'Silicone con borde Lite',
            foto: 'assets/productos/covawound-silicone-con-borde-lite.png',
            descripcion: 'Versión Lite del apósito de espuma de silicona suave con borde, absorbente y autoadherente: el adhesivo de silicona no se pega al lecho de la herida. Para heridas con exudado leve a moderado, como úlceras por presión, de pierna y de pie, quemaduras superficiales y de espesor parcial, y heridas traumáticas y quirúrgicas.',
            productos: [
              { codigo: '1030505', nombre: '5 cm × 5 cm', precio: 8.23, existencia: 'agotado' },
              { codigo: '1031020', nombre: '10 cm × 20 cm', precio: 17.43, existencia: 'agotado' },
              { codigo: '1031212', nombre: '12,5 cm × 12,5 cm', precio: 14.72, existencia: 'disponible' },
              { codigo: '1031513', nombre: 'Oval · 15 cm × 13 cm', precio: 19.85, existencia: 'disponible' },
              { codigo: '1031515', nombre: '15 cm × 15 cm', precio: 18.88, existencia: 'agotado' }
            ]
          },
          {
            id: 'silicone-sin-borde-lite',
            nombre: 'Silicone sin borde Lite',
            foto: 'assets/productos/covawound-silicone-sin-borde-lite.png',
            descripcion: 'Versión Lite del apósito de espuma de silicona suave, absorbente y autoadherente: el adhesivo de silicona no se pega al lecho de la herida. Para heridas con exudado leve a moderado, como úlceras por presión, de pierna y de pie, quemaduras superficiales y de espesor parcial, y heridas traumáticas y quirúrgicas.',
            productos: [
              { codigo: '1041020', nombre: '10 cm × 20 cm', precio: 15.01, existencia: 'disponible' },
              { codigo: '1047575', nombre: '7,5 cm × 7,5 cm', precio: 7.99, existencia: 'disponible' }
            ]
          },
          {
            id: 'foam-sin-borde',
            nombre: 'Foam sin borde',
            foto: 'assets/productos/covawound-foam-sin-borde.png',
            descripcion: 'Apósito de espuma no adherente, suave y adaptable, con una película exterior de poliuretano transpirable e impermeable. Absorbe y retiene el exudado y mantiene un ambiente húmedo en la herida. Para heridas con exudado moderado a abundante, también las rodeadas de piel sensible, como úlceras vasculares, por presión, de pierna, diabéticas y de pie, quemaduras superficiales y de espesor parcial, zonas donantes, heridas traumáticas y heridas quirúrgicas.',
            productos: [
              { codigo: '2000505', nombre: '5 cm × 5 cm', precio: 7.26, existencia: 'agotado' },
              { codigo: '2001010', nombre: '10 cm × 10 cm', precio: 8.47, existencia: 'disponible' },
              { codigo: '2001013', nombre: 'Talón · 10 cm × 13 cm', precio: 19.8, existencia: 'agotado' },
              { codigo: '2001020', nombre: '10 cm × 20 cm', precio: 15.83, existencia: 'disponible' }
            ]
          },
          {
            id: 'foam-con-borde',
            nombre: 'Foam con borde',
            foto: 'assets/productos/covawound-foam-con-borde.png',
            descripcion: 'Apósito de espuma no adherente con borde adhesivo y una película exterior de poliuretano transpirable e impermeable. Absorbe y retiene el exudado y mantiene un ambiente húmedo en la herida. Para heridas con exudado leve a moderado, como úlceras por presión, de pierna, diabéticas y de pie, quemaduras superficiales y de espesor parcial, zonas donantes, heridas traumáticas y heridas quirúrgicas.',
            productos: [
              { codigo: '2010505', nombre: '5 cm × 5 cm (medida de la almohadilla)', precio: 8.47, existencia: 'baja' },
              { codigo: '2010520', nombre: '5 cm × 20 cm (medida de la almohadilla)', precio: 18.16, existencia: 'agotado' },
              { codigo: '2011010', nombre: '10 cm × 10 cm (medida de la almohadilla)', precio: 18.16, existencia: 'baja' },
              { codigo: '2011110', nombre: 'Oval · 14 cm × 15 cm', precio: 19.37, existencia: 'disponible' }
            ]
          },
          {
            id: 'alginate-sin-plata',
            nombre: 'Alginate sin plata',
            // Nombre como en Shopify y texto de Jenny (8 dic), con las reglas de lenguaje del sitio.
            titulo: 'CovaWound™ Alginate',
            subtitulo: 'Apósito de alginato de calcio sin plata',
            // Fotos (8 dic): 1.ª fija, la de ambiente hecha con IA (misma escena que la versión Ag, con el apósito
            // blanco y el sobre sin plata; trabajo/2026-12-08-producto-covawound-alginate-ag/); 2.ª, la de la
            // presentación (lámina o cuerda, de Shopify); 3.ª, el sobre con el apósito (Shopify).
            foto: 'assets/productos/covawound-alginate-sin-plata-ambiente.jpg',
            fotoPresentacion: '3001010',
            fotos: ['assets/productos/covawound-alginate-sin-plata-sobre.jpg'],
            descripcion: 'Apósito de alginato de calcio sin plata para heridas con exudado moderado a abundante.\n' +
              'CovaWound™ Alginate absorbe el líquido que libera la herida. Al entrar en contacto con ese líquido, las fibras de alginato de calcio forman un gel suave que cubre y protege el lecho de la herida. Así, el apósito ayuda a manejar el exceso de líquido y a conservar la humedad que favorece la cicatrización.\n' +
              '# Beneficios\n' +
              '* Absorbe el exceso de exudado. Está diseñado para heridas superficiales o profundas que liberan cantidades moderadas o abundantes de líquido.\n' +
              '* Forma un gel protector. Las fibras secas se transforman en un gel suave al absorber el exudado y crean una cubierta sobre la herida.\n' +
              '* Mantiene un ambiente húmedo. La formación del gel ayuda a conservar la humedad en el lecho de la herida mientras el apósito absorbe el exceso de líquido.\n' +
              '* Facilita el cambio de apósito. El gel ayuda a limitar la adherencia al lecho de la herida y puede reducir la incomodidad durante la retirada.\n' +
              '* Se adapta al tamaño de la herida. El material es suave y se puede recortar para ajustarlo a la forma y las dimensiones de la herida.\n' +
              '# Usos\n' +
              'Se utiliza en úlceras por presión, úlceras vasculares y del pie diabético, así como en heridas postoperatorias o traumáticas, zonas donantes de piel y determinadas quemaduras, cuando presentan exudado moderado a abundante.\n' +
              'Diferencia con CovaWound™ Alginate Ag. CovaWound™ Alginate es la versión sin plata, enfocada en la absorción del exudado y la formación de un gel protector. La versión Alginate Ag incorpora plata para aportar acción antimicrobiana.',
            productos: [
              { codigo: '3000230', foto: 'assets/productos/covawound-alginate-sin-plata-cuerda.jpg', nombre: 'Cuerda · 2 cm × 30 cm', precio: 5.57, existencia: 'agotado' },
              { codigo: '3000505', foto: 'assets/productos/covawound-alginate-sin-plata-lamina.jpg', nombre: '5 cm × 5 cm', precio: 3.63, existencia: 'disponible' },
              { codigo: '3001010', foto: 'assets/productos/covawound-alginate-sin-plata-lamina.jpg', nombre: '10 cm × 10 cm', precio: 4.12, existencia: 'disponible' },
              { codigo: '3001020', foto: 'assets/productos/covawound-alginate-sin-plata-lamina.jpg', nombre: '10 cm × 20 cm', precio: 7.94, existencia: 'disponible' },
              { codigo: '3001520', foto: 'assets/productos/covawound-alginate-sin-plata-lamina.jpg', nombre: '15 cm × 20 cm', precio: 13.31, existencia: 'disponible' }
            ]
          },
          {
            id: 'alginate-con-plata',
            nombre: 'Alginate con plata',
            // Nombre como en Shopify y texto de Jenny (8 dic), con las reglas de lenguaje del sitio.
            titulo: 'CovaWound™ Alginate Ag',
            subtitulo: 'Apósito de alginato de calcio con plata',
            // Fotos (8 dic): 1.ª fija, la de ambiente hecha con IA (trabajo/2026-12-08-producto-covawound-alginate-ag/);
            // 2.ª, la de la presentación (cada producto tiene su foto de Shopify; al abrir uno, cambia);
            // 3.ª, el apósito solo. Antes de abrir un producto, la 2.ª es la de fotoPresentacion.
            foto: 'assets/productos/covawound-alginate-con-plata-ambiente.jpg',
            fotoPresentacion: '3101010',
            fotos: ['assets/productos/covawound-alginate-con-plata-aposito.jpg'],
            descripcion: 'Apósito de alginato de calcio con plata para heridas con exudado moderado a abundante.\n' +
              'Su característica principal es que las fibras de alginato de calcio absorben el líquido de la herida y se convierten en un gel suave. Este gel protege el lecho de la herida y ayuda a mantener un ambiente húmedo favorable para la cicatrización.\n' +
              '# Características y beneficios\n' +
              '* Absorción de exudado. Diseñado para heridas que liberan cantidades moderadas o abundantes de líquido.\n' +
              '* Acción antimicrobiana. Los iones de plata incorporados en las fibras ayudan a inhibir el crecimiento de microorganismos.\n' +
              '* Fácil de adaptar. El apósito es suave y se puede recortar al tamaño y la forma de la herida.\n' +
              '* Retiro suave. El gel facilita la retirada del apósito y ayuda a reducir la incomodidad durante el cambio.\n' +
              '# Usos\n' +
              'Se utiliza en heridas superficiales o profundas con exudado moderado a abundante, como úlceras por presión, úlceras vasculares o del pie diabético, además de heridas quirúrgicas o traumáticas, sitios donantes de injertos de piel y determinadas quemaduras.',
            productos: [
              { codigo: '3100230', foto: 'assets/productos/covawound-alginate-con-plata-cuerda.jpg', nombre: 'Cuerda · 2 cm × 30 cm', precio: 18.40, existencia: 'disponible' },
              { codigo: '3100505', foto: 'assets/productos/covawound-alginate-con-plata-5x5.jpg', nombre: '5 cm × 5 cm', precio: 10.65, existencia: 'baja' },
              { codigo: '3101010', foto: 'assets/productos/covawound-alginate-con-plata-10x10.jpg', nombre: '10 cm × 10 cm', precio: 14.01, existencia: 'disponible' },
              { codigo: '3101020', foto: 'assets/productos/covawound-alginate-con-plata-10x20.jpg', nombre: '10 cm × 20 cm', precio: 36.31, existencia: 'disponible' }
            ]
          },
          {
            id: 'super-absorbent',
            nombre: 'Super Absorbent',
            foto: 'assets/productos/covawound-super-absorbent.png',
            descripcion: 'Apósito superabsorbente: absorbe y retiene el líquido incluso bajo presión, lo que disminuye el riesgo de maceración de la herida y de la piel que la rodea. Su capa exterior repele los líquidos y evita que el exudado traspase. Para heridas con exudado moderado a abundante, como úlceras vasculares de pierna, úlceras de pie y por presión, heridas traumáticas y quirúrgicas, y quemaduras de primer y segundo grado. Puede usarse con terapia de compresión.',
            productos: [
              { codigo: '4000575', nombre: '5 cm × 7,5 cm', precio: 8.23, existencia: 'agotado' },
              { codigo: '4001010', nombre: '10 cm × 10 cm', precio: 12.00, existencia: 'disponible' },
              { codigo: '4002020', nombre: '20 cm × 20 cm', precio: 29.05, existencia: 'disponible' }
            ]
          },
          {
            id: 'hydrocolloid-sin-borde',
            nombre: 'Hydrocolloid sin borde',
            foto: 'assets/productos/covawound-hydrocolloid-sin-borde.png',
            descripcion: 'Apósito de hidrocoloide con una película de poliuretano transpirable. Absorbe el exudado y forma un gel cohesivo que mantiene un ambiente húmedo en la herida; se retira en una sola pieza. Para heridas con exudado leve a moderado, como úlceras por presión, de pierna, de pie y diabéticas, quemaduras superficiales de espesor parcial, zonas donantes, heridas posoperatorias y abrasiones de la piel. También para heridas pequeñas al final de la cicatrización.',
            productos: [
              { codigo: '5000505', nombre: '5 cm × 5 cm', precio: 3.24, existencia: 'agotado' },
              { codigo: '5000510', nombre: '5 cm × 10 cm', precio: 4.89, existencia: 'agotado' },
              { codigo: '5000520', nombre: '5 cm × 20 cm', precio: 7.94, existencia: 'disponible' },
              { codigo: '5001010', nombre: '10 cm × 10 cm', precio: 4.84, existencia: 'agotado' },
              { codigo: '5001515', nombre: '15 cm × 15 cm', precio: 13.56, existencia: 'disponible' },
              { codigo: '5002020', nombre: '20 cm × 20 cm', precio: 21.79, existencia: 'agotado' }
            ]
          },
          {
            id: 'hydrocolloid-con-borde',
            nombre: 'Hydrocolloid con borde',
            foto: 'assets/productos/covawound-hydrocolloid-con-borde.png',
            descripcion: 'Apósito de hidrocoloide con una película de poliuretano transpirable. Absorbe el exudado y forma un gel cohesivo que mantiene un ambiente húmedo en la herida; se retira en una sola pieza. Para heridas con exudado leve a moderado, como úlceras por presión, de pierna, de pie y diabéticas, quemaduras superficiales de espesor parcial, zonas donantes, heridas posoperatorias y abrasiones de la piel. También para heridas pequeñas al final de la cicatrización.',
            productos: [
              { codigo: '5010505', nombre: '5 cm × 5 cm', precio: 6.05, existencia: 'disponible' },
              { codigo: '5011010', nombre: '10 cm × 10 cm', precio: 12.10, existencia: 'disponible' },
              { codigo: '5011012', nombre: '10 cm × 12 cm', precio: 19.37, existencia: 'baja' },
              { codigo: '5011515', nombre: '15 cm × 15 cm', precio: 19.37, existencia: 'agotado' }
            ]
          },
          {
            id: 'hydrocolloid-delgado',
            nombre: 'Hydrocolloid delgado / transparente',
            foto: 'assets/productos/covawound-hydrocolloid-delgado.png',
            descripcion: 'Versión delgada del apósito de hidrocoloide, con una película de poliuretano transpirable. Absorbe el exudado y forma un gel cohesivo que mantiene un ambiente húmedo en la herida; se retira en una sola pieza. Para heridas con exudado leve a moderado, como úlceras por presión, de pierna, de pie y diabéticas, quemaduras superficiales de espesor parcial, zonas donantes, heridas posoperatorias y abrasiones de la piel. También para heridas pequeñas al final de la cicatrización.',
            productos: [
              { codigo: '5200505', nombre: '5 cm × 5 cm', precio: 4.84, existencia: 'disponible' },
              { codigo: '5200507', nombre: '5 cm × 7 cm', precio: 3.15, existencia: 'disponible' },
              { codigo: '5200510', nombre: '5 cm × 10 cm', precio: 7.26, existencia: 'disponible' },
              { codigo: '5200520', nombre: '5 cm × 20 cm', precio: 6.05, existencia: 'agotado' },
              { codigo: '5201010', nombre: '10 cm × 10 cm', precio: 4.84, existencia: 'disponible' },
              { codigo: '5201015', nombre: '10 cm × 15 cm', precio: 7.41, existencia: 'agotado' },
              { codigo: '5201025', nombre: '10 cm × 25 cm', precio: 15.83, existencia: 'disponible' },
              { codigo: '5201515', nombre: '15 cm × 15 cm', precio: 18.16, existencia: 'disponible' },
              { codigo: '5201520', nombre: '15 cm × 20 cm', precio: 16.95, existencia: 'agotado' },
              { codigo: '5202020', nombre: '20 cm × 20 cm', precio: 19.37, existencia: 'disponible' }
            ]
          }
        ]
      },
      {
        id: 'colactive-plus',
        nombre: 'ColActive® PLUS',
        foto: 'assets/productos/colactive-plus-con-plata-ambiente.jpg',
        subfamilias: [
          {
            id: 'sin-plata',
            nombre: 'Sin plata',
            // Nombre como en Shopify (Jenny, 8 dic).
            titulo: 'ColActive® PLUS',
            subtitulo: 'Apósito de colágeno sin plata',
            // Fotos (8 dic): principal, el apósito solo de la ficha de Shopify de CTH (pedido de Jenny);
            // miniaturas, la de ambiente hecha con IA (trabajo/2026-12-08-producto-colactive-plus/) y el sobre.
            foto: 'assets/productos/colactive-plus-sin-plata-aposito.jpg',
            // En la tarjeta de la familia (ColActive® PLUS) va la foto de ambiente, como la de plata (Jenny, 8 dic).
            fotoTarjeta: 'assets/productos/colactive-plus-sin-plata-ambiente.jpg',
            fotos: ['assets/productos/colactive-plus-sin-plata-ambiente.jpg', 'assets/productos/colactive-plus-sin-plata-sobre.jpg'],
            // Texto de Jenny (8 dic), con las reglas de lenguaje del sitio. Formato por líneas: ver productos-pagina.js.
            // El aviso «!» es la contraindicación del fabricante, que se conserva y se ve siempre.
            descripcion: 'ColActive® PLUS es un apósito de colágeno de fácil aplicación que protege la herida y favorece la cicatrización de heridas crónicas o de difícil evolución. Su fórmula es sin plata. La versión ColActive® PLUS Ag incorpora cloruro de plata para aportar acción antimicrobiana.\n' +
              '# Beneficios\n' +
              '* Colágeno. Ayuda a crear condiciones favorables para la reparación del tejido.\n' +
              '* EDTA. Ayuda a controlar la actividad de ciertas enzimas que pueden interferir con la cicatrización.\n' +
              '* Alginato de sodio. Absorbe el líquido de la herida y forma un gel protector.\n' +
              '* Carboximetilcelulosa (CMC). Ayuda a mantener la humedad adecuada en el lecho de la herida.\n' +
              '# Indicaciones\n' +
              'Se utiliza en heridas de espesor parcial o total, como úlceras por presión, úlceras vasculares y úlceras del pie diabético. También se emplea en zonas donantes e injertos de piel, abrasiones, heridas traumáticas que cicatrizan abiertas, heridas quirúrgicas que se han abierto y quemaduras de primer y segundo grado.\n' +
              '# Aplicación\n' +
              'El apósito puede recortarse al tamaño de la herida y colocarse sobre el lecho previamente limpio. Se retira con facilidad, sin adherirse a la herida.\n' +
              '! No se usa en quemaduras de tercer grado ni en personas con alergia al colágeno de pescado.',
            productos: [
              { codigo: '5550220', nombre: '5 cm × 5 cm', precio: 14.89, existencia: 'disponible' },
              { codigo: '5550440', nombre: '10 cm × 10 cm', precio: 30.00, existencia: 'disponible' }
            ]
          },
          {
            id: 'con-plata',
            nombre: 'Con plata',
            // Nombre como en Shopify (Jenny, 8 dic): título y, debajo, en letra más pequeña, el subtítulo.
            titulo: 'ColActive® PLUS Ag',
            subtitulo: '5 en 1: apósito de matriz de colágeno, alginato y plata',
            foto: 'assets/productos/colactive-plus-con-plata-ambiente.jpg',
            // Fotos adicionales (8 dic): las de la ficha de Shopify de CTH. Se ven como miniaturas.
            fotos: ['assets/productos/colactive-plus-con-plata-aposito.jpg', 'assets/productos/colactive-plus-con-plata-beneficios.jpg'],
            // Texto de Jenny (8 dic), con las reglas de lenguaje del sitio. Cada línea (\n) es un párrafo;
            // «Usos.», «Beneficios.» y «Fácil de usar.» se ven en negrita.
            descripcion: 'ColActive® PLUS Ag es un apósito de colágeno con plata que ayuda a la cicatrización de heridas complejas o de difícil evolución.\n' +
              'Usos. Úlceras vasculares, úlceras por presión, úlceras del pie diabético y heridas quirúrgicas o traumáticas.\n' +
              'Beneficios. Absorbe el exceso de líquido, mantiene un ambiente húmedo favorable para la cicatrización y aporta acción antimicrobiana.\n' +
              'Fácil de usar. Se puede recortar al tamaño de la herida y se retira con facilidad.',
            productos: [
              { codigo: '5551220', nombre: '5 cm × 5 cm', precio: 16.52, existencia: 'disponible' },
              { codigo: '5551440', nombre: '10 cm × 10 cm', precio: 33.05, existencia: 'disponible' }
            ]
          }
        ]
      },
      {
        id: 'iv-clear',
        nombre: 'IV Clear™',
        foto: 'assets/productos/iv-clear.png',
        subfamilias: [
          {
            id: 'iv-clear',
            nombre: 'IV Clear™',
            foto: 'assets/productos/iv-clear.png',
            descripcion: 'Apósito transparente de silicona suave para fijar catéteres, con doble antimicrobiano (clorhexidina y plata) en toda su superficie. Sirve de barrera frente a la contaminación externa y permite ver el sitio de inserción. Para catéteres intravenosos, vías venosas centrales, PICC, catéteres epidurales y de hemodiálisis, clavos ortopédicos y otros dispositivos percutáneos.',
            productos: [
              { codigo: 'TWBD1012', nombre: 'Sin muesca · 10 cm × 12 cm', precio: 19.97, existencia: 'pedido' },
              { codigo: 'TWBD1014', nombre: 'Con muesca · 10 cm × 12 cm', precio: 23.60, existencia: 'disponible' },
              { codigo: 'TWBD1016', nombre: 'Sin muesca · 6 cm × 7 cm', precio: 12.71, existencia: 'pedido' },
              { codigo: 'TWBD1020', nombre: 'Con muesca · 6 cm × 7 cm', precio: 18.16, existencia: 'disponible' }
            ]
          }
        ]
      },
      {
        id: 'surgiclear',
        nombre: 'SurgiClear™',
        foto: 'assets/productos/surgiclear.png',
        subfamilias: [
          {
            id: 'surgiclear',
            nombre: 'SurgiClear™',
            foto: 'assets/productos/surgiclear.png',
            descripcion: 'Apósito posoperatorio transparente y transpirable de silicona, con doble antimicrobiano (clorhexidina y plata) en toda su superficie. Cubre y protege la herida que dejan dispositivos percutáneos como drenajes, tubos de tórax, clavos, fijadores y alambres ortopédicos; también sirve para cubrir y fijar apósitos primarios. Por ser transparente, permite revisar el sitio sin retirarlo.',
            productos: [
              { codigo: 'TWBD1017', nombre: '4 cm × 7 cm', precio: 14.16, existencia: 'pedido' },
              { codigo: 'TWBD1018', nombre: '4 cm × 13 cm', precio: 18.88, existencia: 'disponible' },
              { codigo: 'TWBD1019', nombre: '10 cm × 12 cm', precio: 23.60, existencia: 'disponible' },
              { codigo: 'TWBD1022', nombre: '4 cm × 4 cm', precio: 9.44, existencia: 'pedido' },
              { codigo: 'TWBD1023', nombre: '6 cm × 20 cm', precio: 42.49, existencia: 'disponible' },
              { codigo: 'TWBD1024', nombre: '6 cm × 25 cm', precio: 47.21, existencia: 'pedido' }
            ]
          }
        ]
      }
    ]
  },
    {
    id: 'platsul',
    nombre: 'Platsul',
    foto: 'assets/productos/platsul-a-crema.png',
    familias: [
      {
        id: 'platsul-a-crema',
        nombre: 'Platsul-A crema',
        foto: 'assets/productos/platsul-a-crema.png',
        subfamilias: [
          {
            id: 'platsul-a-crema',
            nombre: 'Platsul-A crema',
            foto: 'assets/productos/platsul-a-crema.png',
            descripcion: 'Crema con sulfadiazina de plata, vitamina A y lidocaína. Antiséptico y cicatrizante, indicado especialmente en afecciones de la piel infectadas o con riesgo de infectarse: quemaduras pequeñas y grandes, úlceras vasculares, úlceras por presión y tratamiento local del herpes zóster. Medicamento: úsalo según la indicación de tu médico.',
            productos: [
              { codigo: 'PLATSUL30', nombre: '30 g', precio: 13.68, existencia: 'disponible' },
              { codigo: 'PLATSUL100', nombre: '100 g', precio: 26.70, existencia: 'disponible' },
              { codigo: 'PLATSUL400', nombre: '400 g', precio: 56.39, existencia: 'agotado' }
            ]
          }
        ]
      },
      {
        id: 'platsul-a-aerosol',
        nombre: 'Platsul-A aerosol',
        foto: 'assets/productos/platsul-a-aerosol.png',
        subfamilias: [
          {
            id: 'platsul-a-aerosol',
            nombre: 'Platsul-A aerosol',
            foto: 'assets/productos/platsul-a-aerosol.png',
            descripcion: 'Aerosol con sulfadiazina de plata y otros componentes asociados. Antibacteriano y cicatrizante, de uso externo. Medicamento: úsalo según la indicación de tu médico.',
            productos: [
              { codigo: 'PLATAER', nombre: '50 ml', precio: 48.82, existencia: 'disponible' }
            ]
          }
        ]
      },
      {
        id: 'platsul-ag-hilos-de-plata',
        nombre: 'Platsul-Ag hilos de plata',
        foto: 'assets/productos/platsul-ag-hilos-de-plata.png',
        subfamilias: [
          {
            id: 'platsul-ag-hilos-de-plata',
            nombre: 'Platsul-Ag hilos de plata',
            foto: 'assets/productos/platsul-ag-hilos-de-plata.png',
            descripcion: 'Apósito de tela de hilo de plata para el tratamiento local de heridas en la piel: da protección mecánica y, con los iones de plata, previene la colonización microbiana, mientras mantiene un ambiente húmedo alrededor de la herida. Indicado en quemaduras, zonas donantes, úlceras por presión, heridas con riesgo de infectarse y cicatrices quirúrgicas. Medicamento: úsalo según la indicación de tu médico.',
            productos: [
              { codigo: 'PLATSULH', nombre: '10 cm × 10 cm', precio: 43.02, existencia: 'disponible' }
            ]
          }
        ]
      }
    ]
  }
  ]
};
