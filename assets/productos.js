/* CATÁLOGO DE PRODUCTOS DE CTH · contenido, no código (19 nov 2026; precios desde el 4 dic 2026)
   Arma productos.html por niveles: Marca › Familia › Subfamilia › productos. Lo usa también el pedido (pedido.html).

   Fuente: las listas de CTH del 4 dic 2026 («PRECIOS_PLATSUL_CTH» y «PRECIOS_VENTAS_CTH»): 74 productos.
   Cada subfamilia es un título de la lista (por ejemplo «CovaWound Hydrocolloid Con borde»), y su foto es la de la lista.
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
            descripcion: null,
            productos: [
              { codigo: '1000505', nombre: '5 cm × 5 cm', precio: 6.05, existencia: 'disponible' },
              { codigo: '1000507', nombre: '5 cm × 7 cm', precio: 7.26, existencia: 'disponible' },
              { codigo: '1001010', nombre: '10 cm × 10 cm', precio: 9.68, existencia: 'disponible' },
              { codigo: '1001212', nombre: '12,5 cm × 12,5 cm', precio: 14.53, existencia: 'baja' },
              { codigo: '1001520', nombre: '15 cm × 20 cm', precio: null, existencia: 'disponible' }
            ]
          },
          {
            id: 'silicone-con-borde',
            nombre: 'Silicone con borde',
            foto: 'assets/productos/covawound-silicone-con-borde.png',
            descripcion: null,
            productos: [
              { codigo: '1012026', nombre: 'Talón · 20 cm × 26,5 cm', precio: 31.47, existencia: 'disponible' },
              { codigo: '1012530', nombre: '25 cm × 30 cm', precio: 72.63, existencia: 'disponible' },
              { codigo: '1051517', nombre: 'Sacro · 15 cm × 17 cm', precio: 33.89, existencia: 'disponible' }
            ]
          },
          {
            id: 'silicone-con-borde-lite',
            nombre: 'Silicone con borde Lite',
            foto: 'assets/productos/covawound-silicone-con-borde-lite.png',
            descripcion: null,
            productos: [
              { codigo: '1030505', nombre: '5 cm × 5 cm', precio: null, existencia: 'agotado' },
              { codigo: '1031020', nombre: '10 cm × 20 cm', precio: null, existencia: 'agotado' },
              { codigo: '1031212', nombre: '12,5 cm × 12,5 cm', precio: null, existencia: 'disponible' },
              { codigo: '1031513', nombre: 'Oval · 15 cm × 13 cm', precio: null, existencia: 'disponible' },
              { codigo: '1031515', nombre: '15 cm × 15 cm', precio: null, existencia: 'agotado' }
            ]
          },
          {
            id: 'silicone-sin-borde-lite',
            nombre: 'Silicone sin borde Lite',
            foto: 'assets/productos/covawound-silicone-sin-borde-lite.png',
            descripcion: null,
            productos: [
              { codigo: '1041020', nombre: '10 cm × 20 cm', precio: 15.01, existencia: 'disponible' },
              { codigo: '1047575', nombre: '7,5 cm × 7,5 cm', precio: null, existencia: 'disponible' }
            ]
          },
          {
            id: 'foam-sin-borde',
            nombre: 'Foam sin borde',
            foto: 'assets/productos/covawound-foam-sin-borde.png',
            descripcion: null,
            productos: [
              { codigo: '2000505', nombre: '5 cm × 5 cm', precio: null, existencia: 'agotado' },
              { codigo: '2001010', nombre: '10 cm × 10 cm', precio: 8.47, existencia: 'disponible' },
              { codigo: '2001013', nombre: 'Talón · 10 cm × 13 cm', precio: null, existencia: 'agotado' },
              { codigo: '2001020', nombre: '10 cm × 20 cm', precio: 15.83, existencia: 'disponible' }
            ]
          },
          {
            id: 'foam-con-borde',
            nombre: 'Foam con borde',
            foto: 'assets/productos/covawound-foam-con-borde.png',
            descripcion: null,
            productos: [
              { codigo: '2010505', nombre: '5 cm × 5 cm (medida de la almohadilla)', precio: 8.47, existencia: 'baja' },
              { codigo: '2010520', nombre: '5 cm × 20 cm (medida de la almohadilla)', precio: 18.16, existencia: 'agotado' },
              { codigo: '2011010', nombre: '10 cm × 10 cm (medida de la almohadilla)', precio: 18.16, existencia: 'baja' },
              { codigo: '2011110', nombre: 'Oval · 14 cm × 15 cm', precio: null, existencia: 'disponible' }
            ]
          },
          {
            id: 'alginate-sin-plata',
            nombre: 'Alginate sin plata',
            foto: 'assets/productos/covawound-alginate-sin-plata.png',
            descripcion: null,
            productos: [
              { codigo: '3000230', nombre: 'Cuerda · 2 cm × 30 cm', precio: 5.57, existencia: 'agotado' },
              { codigo: '3000505', nombre: '5 cm × 5 cm', precio: 3.63, existencia: 'disponible' },
              { codigo: '3001010', nombre: '10 cm × 10 cm', precio: 4.12, existencia: 'disponible' },
              { codigo: '3001020', nombre: '10 cm × 20 cm', precio: 7.94, existencia: 'disponible' },
              { codigo: '3001520', nombre: '15 cm × 20 cm', precio: 13.31, existencia: 'disponible' }
            ]
          },
          {
            id: 'alginate-con-plata',
            nombre: 'Alginate con plata',
            foto: 'assets/productos/covawound-alginate-con-plata.png',
            descripcion: null,
            productos: [
              { codigo: '3100230', nombre: 'Cuerda · 2 cm × 30 cm', precio: 18.40, existencia: 'disponible' },
              { codigo: '3100505', nombre: '5 cm × 5 cm', precio: 10.65, existencia: 'baja' },
              { codigo: '3101010', nombre: '10 cm × 10 cm', precio: 14.01, existencia: 'disponible' },
              { codigo: '3101020', nombre: '10 cm × 20 cm', precio: 36.31, existencia: 'disponible' }
            ]
          },
          {
            id: 'super-absorbent',
            nombre: 'Super Absorbent',
            foto: 'assets/productos/covawound-super-absorbent.png',
            descripcion: null,
            productos: [
              { codigo: '4000575', nombre: '5 cm × 7,5 cm', precio: null, existencia: 'agotado' },
              { codigo: '4001010', nombre: '10 cm × 10 cm', precio: 12.00, existencia: 'disponible' },
              { codigo: '4002020', nombre: '20 cm × 20 cm', precio: 29.05, existencia: 'disponible' }
            ]
          },
          {
            id: 'hydrocolloid-sin-borde',
            nombre: 'Hydrocolloid sin borde',
            foto: 'assets/productos/covawound-hydrocolloid-sin-borde.png',
            descripcion: null,
            productos: [
              { codigo: '5000505', nombre: '5 cm × 5 cm', precio: null, existencia: 'agotado' },
              { codigo: '5000510', nombre: '5 cm × 10 cm', precio: null, existencia: 'agotado' },
              { codigo: '5000520', nombre: '5 cm × 20 cm', precio: 7.94, existencia: 'disponible' },
              { codigo: '5001010', nombre: '10 cm × 10 cm', precio: 4.84, existencia: 'agotado' },
              { codigo: '5001515', nombre: '15 cm × 15 cm', precio: 13.56, existencia: 'disponible' },
              { codigo: '5002020', nombre: '20 cm × 20 cm', precio: null, existencia: 'agotado' }
            ]
          },
          {
            id: 'hydrocolloid-con-borde',
            nombre: 'Hydrocolloid con borde',
            foto: 'assets/productos/covawound-hydrocolloid-con-borde.png',
            descripcion: null,
            productos: [
              { codigo: '5010505', nombre: '5 cm × 5 cm', precio: 6.05, existencia: 'disponible' },
              { codigo: '5011010', nombre: '10 cm × 10 cm', precio: 12.10, existencia: 'disponible' },
              { codigo: '5011012', nombre: '10 cm × 12 cm', precio: null, existencia: 'baja' },
              { codigo: '5011515', nombre: '15 cm × 15 cm', precio: null, existencia: 'agotado' }
            ]
          },
          {
            id: 'hydrocolloid-delgado',
            nombre: 'Hydrocolloid delgado / transparente',
            foto: 'assets/productos/covawound-hydrocolloid-delgado.png',
            descripcion: null,
            productos: [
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
            ]
          }
        ]
      },
      {
        id: 'colactive-plus',
        nombre: 'ColActive® PLUS',
        foto: 'assets/productos/colactive-plus-con-plata.png',
        subfamilias: [
          {
            id: 'sin-plata',
            nombre: 'Sin plata',
            foto: 'assets/productos/colactive-plus-sin-plata.png',
            descripcion: null,
            productos: [
              { codigo: '5550220', nombre: '5 cm × 5 cm', precio: 14.89, existencia: 'disponible' },
              { codigo: '5550440', nombre: '10 cm × 10 cm', precio: 30.00, existencia: 'disponible' }
            ]
          },
          {
            id: 'con-plata',
            nombre: 'Con plata',
            foto: 'assets/productos/colactive-plus-con-plata.png',
            descripcion: 'Apósito antimicrobiano diseñado para ayudar a mantener un ambiente húmedo en la superficie de la herida y apoyar el proceso de cicatrización.',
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
            descripcion: null,
            productos: [
              { codigo: 'TWBD1012', nombre: 'Sin muesca · 10 cm × 12 cm', precio: null, existencia: 'pedido' },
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
            descripcion: null,
            productos: [
              { codigo: 'TWBD1017', nombre: '4 cm × 7 cm', precio: null, existencia: 'pedido' },
              { codigo: 'TWBD1018', nombre: '4 cm × 13 cm', precio: 18.88, existencia: 'disponible' },
              { codigo: 'TWBD1019', nombre: '10 cm × 12 cm', precio: 23.60, existencia: 'disponible' },
              { codigo: 'TWBD1022', nombre: '4 cm × 4 cm', precio: null, existencia: 'pedido' },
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
            descripcion: null,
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
            descripcion: null,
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
            descripcion: null,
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
