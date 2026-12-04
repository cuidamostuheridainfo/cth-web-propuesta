/* PRODUCTOS DE CTH · contenido, no código (19 nov 2026; precios y existencia desde el 4 dic 2026)
   Arma el catálogo (productos.html), la ficha de cada producto (producto.html?p=<id>) y el pedido (pedido.html).

   Precios y existencia: de las listas de CTH del 4 dic 2026 («PRECIOS_PLATSUL_CTH» y «PRECIOS_VENTAS_CTH»).
   Precio público final por unidad, en USD, redondeado a dos decimales. Venta por unidad, no por caja.
   Cuando CTH envíe una lista nueva, se actualizan aquí el precio y la existencia de cada presentación (por su código).

   Para agregar un producto: copia un bloque { ... } completo, cambia el id (en minúsculas, sin espacios ni acentos)
   y llena sus datos. Lo que falte se deja en null o [] y la página muestra el espacio pendiente entre corchetes.

   Regla (Jenny, 19 nov 2026): la descripción y «Qué aporta esta tecnología» se publican tal como los declara
   el fabricante en su ficha técnica o en sus instrucciones de uso, sin reformularlos para que digan más.
   No llevan validación de la Dra. Milagros Jaimes.

   Campos:
   - id: lo que va en la dirección de la ficha (producto.html?p=id).
   - marca y linea: el catálogo agrupa por marca y, dentro de ella, por línea (por ejemplo Covalon › CovaWound™).
   - nombre, tipo (por ejemplo «Apósito de colágeno con plata»; null si falta).
     Cada producto es un grupo de la lista de CTH (por ejemplo «CovaWound Hydrocolloid Con borde»), con su propia ficha.
   - descripcion: una o dos frases del fabricante.
   - presentaciones: una por línea de la lista de CTH:
       codigo: el código de la lista (va en el mensaje de WhatsApp para que CTH identifique el producto);
       nombre: tipo y medida, como se muestra al cliente;
       precio: precio por unidad en USD con dos decimales, o null si la lista no lo trae (la web dice «Consultar precio»);
       existencia: 'disponible', 'baja' (se muestra «Pocas unidades»), 'pedido' (Contrapedido: «Bajo pedido»)
                   o 'agotado' (no se puede pedir).
   - aporta: hasta tres puntos { t: título, d: texto }.
   - foto: ruta de la fotografía oficial (null mientras no llegue).
   - ficha: enlace a la ficha técnica del fabricante (null mientras no llegue). */
window.CTH_PRODUCTOS = [
  {
    id: 'covawound-silicone-sin-borde',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Silicone sin borde',
    tipo: 'Apósito de silicona sin borde',
    descripcion: null,
    presentaciones: [
      { codigo: '1000505', nombre: '5 cm × 5 cm', precio: 6.05, existencia: 'disponible' },
      { codigo: '1000507', nombre: '5 cm × 7 cm', precio: 7.26, existencia: 'disponible' },
      { codigo: '1001010', nombre: '10 cm × 10 cm', precio: 9.68, existencia: 'disponible' },
      { codigo: '1001212', nombre: '12,5 cm × 12,5 cm', precio: 14.53, existencia: 'baja' },
      { codigo: '1001520', nombre: '15 cm × 20 cm', precio: null, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-silicone-con-borde',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Silicone con borde',
    tipo: 'Apósito de silicona con borde',
    descripcion: null,
    presentaciones: [
      { codigo: '1012026', nombre: 'Talón · 20 cm × 26,5 cm', precio: 31.47, existencia: 'disponible' },
      { codigo: '1012530', nombre: '25 cm × 30 cm', precio: 72.63, existencia: 'disponible' },
      { codigo: '1051517', nombre: 'Sacro · 15 cm × 17 cm', precio: 33.89, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-silicone-con-borde-lite',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Silicone con borde Lite',
    tipo: 'Apósito de silicona con borde, versión Lite',
    descripcion: null,
    presentaciones: [
      { codigo: '1030505', nombre: '5 cm × 5 cm', precio: null, existencia: 'agotado' },
      { codigo: '1031020', nombre: '10 cm × 20 cm', precio: null, existencia: 'agotado' },
      { codigo: '1031212', nombre: '12,5 cm × 12,5 cm', precio: null, existencia: 'disponible' },
      { codigo: '1031513', nombre: 'Oval · 15 cm × 13 cm', precio: null, existencia: 'disponible' },
      { codigo: '1031515', nombre: '15 cm × 15 cm', precio: null, existencia: 'agotado' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-silicone-sin-borde-lite',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Silicone sin borde Lite',
    tipo: 'Apósito de silicona sin borde, versión Lite',
    descripcion: null,
    presentaciones: [
      { codigo: '1041020', nombre: '10 cm × 20 cm', precio: 15.01, existencia: 'disponible' },
      { codigo: '1047575', nombre: '7,5 cm × 7,5 cm', precio: null, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-foam-sin-borde',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Foam sin borde',
    tipo: 'Apósito de espuma sin borde',
    descripcion: null,
    presentaciones: [
      { codigo: '2000505', nombre: '5 cm × 5 cm', precio: null, existencia: 'agotado' },
      { codigo: '2001010', nombre: '10 cm × 10 cm', precio: 8.47, existencia: 'disponible' },
      { codigo: '2001013', nombre: 'Talón · 10 cm × 13 cm', precio: null, existencia: 'agotado' },
      { codigo: '2001020', nombre: '10 cm × 20 cm', precio: 15.83, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-foam-con-borde',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Foam con borde',
    tipo: 'Apósito de espuma con borde',
    descripcion: null,
    presentaciones: [
      { codigo: '2010505', nombre: '5 cm × 5 cm (medida de la almohadilla)', precio: 8.47, existencia: 'baja' },
      { codigo: '2010520', nombre: '5 cm × 20 cm (medida de la almohadilla)', precio: 18.16, existencia: 'agotado' },
      { codigo: '2011010', nombre: '10 cm × 10 cm (medida de la almohadilla)', precio: 18.16, existencia: 'baja' },
      { codigo: '2011110', nombre: 'Oval · 14 cm × 15 cm', precio: null, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-alginate',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Alginate sin plata',
    tipo: 'Alginato sin plata',
    descripcion: null,
    presentaciones: [
      { codigo: '3000230', nombre: 'Cuerda · 2 cm × 30 cm', precio: 5.57, existencia: 'agotado' },
      { codigo: '3000505', nombre: '5 cm × 5 cm', precio: 3.63, existencia: 'disponible' },
      { codigo: '3001010', nombre: '10 cm × 10 cm', precio: 4.12, existencia: 'disponible' },
      { codigo: '3001020', nombre: '10 cm × 20 cm', precio: 7.94, existencia: 'disponible' },
      { codigo: '3001520', nombre: '15 cm × 20 cm', precio: 13.31, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-alginate-ag',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Alginate con plata',
    tipo: 'Alginato con plata',
    descripcion: null,
    presentaciones: [
      { codigo: '3100230', nombre: 'Cuerda · 2 cm × 30 cm', precio: 18.40, existencia: 'disponible' },
      { codigo: '3100505', nombre: '5 cm × 5 cm', precio: 10.65, existencia: 'baja' },
      { codigo: '3101010', nombre: '10 cm × 10 cm', precio: 14.01, existencia: 'disponible' },
      { codigo: '3101020', nombre: '10 cm × 20 cm', precio: 36.31, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-super-absorbent',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Super Absorbent',
    tipo: 'Apósito superabsorbente sin borde',
    descripcion: null,
    presentaciones: [
      { codigo: '4000575', nombre: '5 cm × 7,5 cm', precio: null, existencia: 'agotado' },
      { codigo: '4001010', nombre: '10 cm × 10 cm', precio: 12.00, existencia: 'disponible' },
      { codigo: '4002020', nombre: '20 cm × 20 cm', precio: 29.05, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-hydrocolloid-sin-borde',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Hydrocolloid sin borde',
    tipo: 'Apósito hidrocoloide sin borde (estándar)',
    descripcion: null,
    presentaciones: [
      { codigo: '5000505', nombre: '5 cm × 5 cm', precio: null, existencia: 'agotado' },
      { codigo: '5000510', nombre: '5 cm × 10 cm', precio: null, existencia: 'agotado' },
      { codigo: '5000520', nombre: '5 cm × 20 cm', precio: 7.94, existencia: 'disponible' },
      { codigo: '5001010', nombre: '10 cm × 10 cm', precio: 4.84, existencia: 'agotado' },
      { codigo: '5001515', nombre: '15 cm × 15 cm', precio: 13.56, existencia: 'disponible' },
      { codigo: '5002020', nombre: '20 cm × 20 cm', precio: null, existencia: 'agotado' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-hydrocolloid-con-borde',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Hydrocolloid con borde',
    tipo: 'Apósito hidrocoloide con borde',
    descripcion: null,
    presentaciones: [
      { codigo: '5010505', nombre: '5 cm × 5 cm', precio: 6.05, existencia: 'disponible' },
      { codigo: '5011010', nombre: '10 cm × 10 cm', precio: 12.10, existencia: 'disponible' },
      { codigo: '5011012', nombre: '10 cm × 12 cm', precio: null, existencia: 'baja' },
      { codigo: '5011515', nombre: '15 cm × 15 cm', precio: null, existencia: 'agotado' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'covawound-hydrocolloid-delgado',
    marca: 'Covalon',
    linea: 'CovaWound™',
    nombre: 'CovaWound™ Hydrocolloid delgado',
    tipo: 'Apósito hidrocoloide delgado / transparente',
    descripcion: null,
    presentaciones: [
      { codigo: '5200505', nombre: '5 cm × 5 cm', precio: 4.84, existencia: 'disponible' },
      { codigo: '5200507', nombre: '5 cm × 7 cm', precio: 3.15, existencia: 'disponible' },
      { codigo: '5200510', nombre: '5 cm × 10 cm', precio: 7.26, existencia: 'disponible' },
      { codigo: '5200520', nombre: '5 cm × 20 cm', precio: null, existencia: 'agotado' },
      { codigo: '5201010', nombre: '10 cm × 10 cm', precio: 4.84, existencia: 'disponible' },
      { codigo: '5201015', nombre: '10 cm × 15 cm', precio: null, existencia: 'agotado' },
      { codigo: '5201025', nombre: '10 cm × 25 cm', precio: 15.83, existencia: 'disponible' },
      { codigo: '5201515', nombre: '15 cm × 15 cm', precio: 18.16, existencia: 'disponible' },
      { codigo: '5201520', nombre: '15 cm × 20 cm', precio: null, existencia: 'agotado' },
      { codigo: '5202020', nombre: '20 cm × 20 cm', precio: 19.37, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'colactive-plus',
    marca: 'Covalon',
    linea: 'ColActive® PLUS',
    nombre: 'ColActive® PLUS sin plata',
    tipo: 'Apósito de colágeno sin plata',
    descripcion: null,
    presentaciones: [
      { codigo: '5550220', nombre: '5 cm × 5 cm', precio: 14.89, existencia: 'disponible' },
      { codigo: '5550440', nombre: '10 cm × 10 cm', precio: 30.00, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'colactive-plus-ag',
    marca: 'Covalon',
    linea: 'ColActive® PLUS',
    nombre: 'ColActive® PLUS con plata',
    tipo: 'Apósito de colágeno con plata',
    descripcion: 'Apósito antimicrobiano diseñado para ayudar a mantener un ambiente húmedo en la superficie de la herida y apoyar el proceso de cicatrización.',
    presentaciones: [
      { codigo: '5551220', nombre: '5 cm × 5 cm', precio: 16.52, existencia: 'disponible' },
      { codigo: '5551440', nombre: '10 cm × 10 cm', precio: 33.05, existencia: 'disponible' }
    ],
    aporta: [
      { t: 'Ambiente húmedo', d: 'Ayuda a mantener condiciones de humedad en la superficie de la herida.' },
      { t: 'Componente antimicrobiano', d: 'La plata está destinada a prevenir la colonización bacteriana del apósito.' },
      { t: 'Absorción', d: 'Su composición permite absorber líquido de la herida.' }
    ],
    foto: null,
    ficha: null
  },
  {
    id: 'iv-clear',
    marca: 'Covalon',
    linea: 'IV Clear™',
    nombre: 'IV Clear™',
    tipo: null,
    descripcion: null,
    presentaciones: [
      { codigo: 'TWBD1012', nombre: 'Sin muesca · 10 cm × 12 cm', precio: null, existencia: 'pedido' },
      { codigo: 'TWBD1014', nombre: 'Con muesca · 10 cm × 12 cm', precio: 23.60, existencia: 'disponible' },
      { codigo: 'TWBD1016', nombre: 'Sin muesca · 6 cm × 7 cm', precio: 12.71, existencia: 'pedido' },
      { codigo: 'TWBD1020', nombre: 'Con muesca · 6 cm × 7 cm', precio: 18.16, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'surgiclear',
    marca: 'Covalon',
    linea: 'SurgiClear™',
    nombre: 'SurgiClear™',
    tipo: null,
    descripcion: null,
    presentaciones: [
      { codigo: 'TWBD1017', nombre: '4 cm × 7 cm', precio: null, existencia: 'pedido' },
      { codigo: 'TWBD1018', nombre: '4 cm × 13 cm', precio: 18.88, existencia: 'disponible' },
      { codigo: 'TWBD1019', nombre: '10 cm × 12 cm', precio: 23.60, existencia: 'disponible' },
      { codigo: 'TWBD1022', nombre: '4 cm × 4 cm', precio: null, existencia: 'pedido' },
      { codigo: 'TWBD1023', nombre: '6 cm × 20 cm', precio: 42.49, existencia: 'disponible' },
      { codigo: 'TWBD1024', nombre: '6 cm × 25 cm', precio: 47.21, existencia: 'pedido' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'platsul-a-crema',
    marca: 'Platsul',
    linea: 'Platsul',
    nombre: 'Platsul-A crema',
    tipo: 'Crema',
    descripcion: null,
    presentaciones: [
      { codigo: 'PLATSUL30', nombre: '30 g', precio: 13.68, existencia: 'disponible' },
      { codigo: 'PLATSUL100', nombre: '100 g', precio: 26.70, existencia: 'disponible' },
      { codigo: 'PLATSUL400', nombre: '400 g', precio: 56.39, existencia: 'agotado' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'platsul-a-aerosol',
    marca: 'Platsul',
    linea: 'Platsul',
    nombre: 'Platsul-A aerosol',
    tipo: 'Aerosol',
    descripcion: null,
    presentaciones: [
      { codigo: 'PLATAER', nombre: '50 ml', precio: 48.82, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  },
  {
    id: 'platsul-ag-hilos-de-plata',
    marca: 'Platsul',
    linea: 'Platsul',
    nombre: 'Platsul-Ag hilos de plata',
    tipo: 'Apósito con hilos de plata',
    descripcion: null,
    presentaciones: [
      { codigo: 'PLATSULH', nombre: '10 cm × 10 cm', precio: 43.02, existencia: 'disponible' }
    ],
    aporta: [],
    foto: null,
    ficha: null
  }
];
