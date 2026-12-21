/* Casos de éxito de «Historias reales» (16 dic 2026). Contenido, no código.
   Lo arma assets/casos-pagina.js: las tarjetas en index.html (<div data-casos>) y la ficha en caso.html?c=<id>.

   Para agregar un caso, se copia un bloque y se cambian sus datos:
   - id: palabra corta sin acentos ni espacios; es la dirección de la ficha (caso.html?c=<id>). Nunca el nombre del paciente.
   - tarjeta: foto (versión pequeña, sin datos del paciente), fotoSensible (true si muestra la herida abierta: se ve difuminada),
     categoria, titulo, descripcion, resultado (el resultado destacado).
   - ficha: titulo, bajada, datos (filas de «Información clínica»: [rótulo, texto]), desafio (párrafos), abordaje (introducción y
     lista), resultado (párrafos) y destacado.
   - fotos: en orden cronológico; etapa 'antes', 'durante' o 'resultado'; archivo en assets/casos/ con el nombre <id>-NN.jpg
     (sin metadatos); alt anónimo; texto opcional (solo lo que dice el documento del caso); sensible: true si muestra la herida abierta.

   Privacidad: sin nombres, documentos de identidad, fechas de nacimiento ni datos que identifiquen al paciente; fotos con
   consentimiento para publicar. Los textos los aprueba Jenny: no se cambian sin consultarle. */
window.CTH_CASOS = [
  {
    id: 'pie-diabetico',
    tarjeta: {
      foto: 'assets/casos/pie-diabetico-tarjeta.jpg',
      fotoSensible: true,
      alt: 'Pie con una úlcera en el seguimiento del tratamiento',
      categoria: 'Pie diabético',
      titulo: 'Úlcera de pie diabético con exposición de tendón',
      descripcion: 'Tratamiento avanzado de una úlcera complicada por infección, exposición de tendón y problemas circulatorios.',
      resultado: 'Cicatrización completa.'
    },
    ficha: {
      titulo: 'Úlcera de pie diabético con exposición de tendón',
      bajada: 'De una herida complicada por infección y exposición de tendón a la cicatrización completa.',
      datos: [
        ['Paciente', 'Femenina, 59 años'],
        ['Diagnóstico', 'Úlcera de pie diabético, grado II de Wagner'],
        ['Localización', 'Pie derecho'],
        ['Tamaño inicial', '2 × 2 cm'],
        ['Antecedentes', 'Diabetes tipo 2, hipertensión arterial e insuficiencia vascular periférica']
      ],
      desafio: [
        'Después de sufrir un traumatismo en el pie derecho, la paciente desarrolló una pequeña lesión que progresó hasta convertirse en una úlcera. A pesar de realizar curas diarias en casa, la herida no mostraba mejoría.',
        'Durante la evaluación inicial identificamos tejido necrótico (tejido muerto), secreción con mal olor, deterioro de la piel alrededor de la herida y exposición del tendón extensor del quinto dedo.'
      ],
      abordaje: {
        intro: 'En Cuidamos Tu Herida implementamos un tratamiento adaptado a cada etapa de la cicatrización.',
        lista: [
          'Limpieza especializada y desbridamiento para retirar el tejido muerto.',
          'Aplicación de apósitos avanzados de alginato con y sin plata, colágeno y espuma.',
          'Evaluación especializada por traumatología debido a la exposición del tendón.',
          'Drenaje de la secreción purulenta y toma de muestra para cultivo.',
          'Tratamiento antibiótico ajustado según los resultados microbiológicos.',
          'Curas semanales y seguimiento de la evolución de la herida.'
        ]
      },
      resultado: [
        'A las 72 horas de iniciar el tratamiento antibiótico, la paciente presentó una mejoría de los síntomas de infección.',
        'Gracias al tratamiento especializado, al uso de apósitos avanzados y al seguimiento continuo, se logró eliminar el tejido muerto, controlar la infección y favorecer la regeneración progresiva de los tejidos hasta alcanzar el cierre completo de la úlcera.',
        'Todo ello a pesar de las condiciones clínicas que dificultaban su cicatrización, como la diabetes y la insuficiencia vascular periférica.'
      ],
      destacado: 'Cicatrización completa de una úlcera de pie diabético con exposición de tendón.'
    },
    fotos: [
      { archivo: 'assets/casos/pie-diabetico-01.jpg', etapa: 'antes', texto: 'Primera cura', alt: 'Úlcera en el pie con tejido muerto, en la primera cura', sensible: true },
      { archivo: 'assets/casos/pie-diabetico-02.jpg', etapa: 'antes', texto: 'Primera cura', alt: 'Úlcera en el pie, en la primera cura', sensible: true },
      { archivo: 'assets/casos/pie-diabetico-03.jpg', etapa: 'durante', texto: 'Después del desbridamiento, con el tendón expuesto', alt: 'Úlcera en el pie después de retirar el tejido muerto, con el tendón a la vista', sensible: true },
      { archivo: 'assets/casos/pie-diabetico-04.jpg', etapa: 'durante', texto: 'Séptima cura', alt: 'Úlcera en el pie en la séptima cura', sensible: true },
      { archivo: 'assets/casos/pie-diabetico-05.jpg', etapa: 'durante', texto: 'Séptima cura', alt: 'Úlcera en el pie en la séptima cura, vista lateral', sensible: true },
      { archivo: 'assets/casos/pie-diabetico-06.jpg', etapa: 'durante', texto: 'Octava cura', alt: 'Úlcera en el pie en la octava cura', sensible: true },
      { archivo: 'assets/casos/pie-diabetico-07.jpg', etapa: 'durante', texto: 'Curas semanales', alt: 'Úlcera en el pie durante las curas semanales', sensible: true },
      { archivo: 'assets/casos/pie-diabetico-08.jpg', etapa: 'durante', texto: 'Curas semanales', alt: 'Úlcera en el pie, más pequeña, durante las curas semanales', sensible: true },
      { archivo: 'assets/casos/pie-diabetico-09.jpg', etapa: 'resultado', texto: 'Última foto del seguimiento', alt: 'Pie en la última foto del seguimiento', sensible: true }
    ]
  },
  {
    id: 'ulcera-tobillo',
    tarjeta: {
      foto: 'assets/casos/ulcera-tobillo-tarjeta.jpg',
      fotoSensible: false,
      alt: 'Tobillo con la piel cicatrizada después del tratamiento',
      categoria: 'Úlcera venosa',
      titulo: 'Úlcera venosa de gran extensión',
      descripcion: 'Una lesión de 9,5 cm que aumentaba progresivamente de tamaño logró cerrar con tratamiento especializado.',
      resultado: 'Cicatrización completa en 10 días y 3 curas.'
    },
    ficha: {
      titulo: 'Úlcera venosa de gran extensión',
      bajada: 'Una herida de 9,5 cm que logró cicatrizar en 10 días de tratamiento especializado.',
      datos: [
        ['Paciente', 'Masculino, 62 años'],
        ['Diagnóstico', 'Úlcera venosa recurrente, CEAP C6r'],
        ['Localización', 'Cara interna del tobillo derecho'],
        ['Tamaño inicial', '9,5 × 6,5 cm'],
        ['Antecedentes', 'Hipertensión arterial e insuficiencia venosa crónica']
      ],
      desafio: [
        'Después de recibir un golpe en la pierna derecha, el paciente desarrolló una pequeña herida que aumentó progresivamente de tamaño, a pesar de las curas realizadas en casa con gasas y solución fisiológica.',
        'Al momento de acudir a Cuidamos Tu Herida, la lesión había alcanzado los 9,5 cm de largo y 6,5 cm de ancho, en el contexto de una insuficiencia venosa crónica.'
      ],
      abordaje: {
        intro: 'Implementamos un tratamiento con apósitos avanzados y seguimiento periódico de la lesión.',
        lista: [
          'Limpieza y evaluación especializada de la herida.',
          'Aplicación de apósitos con hilos de plata (Platsul Ag).',
          'Uso de apósitos de espuma para el manejo de las secreciones y la protección de la lesión.',
          'Seguimiento de la cicatrización durante cada cura.',
          'Aplicación de un apósito de silicona durante la fase de maduración de la cicatriz.'
        ]
      },
      resultado: [
        'En la tercera cura, apenas 10 días después de iniciar el tratamiento especializado, se evidenció el cierre completo de la herida.',
        'El paciente continuó bajo seguimiento durante la fase de remodelación de la cicatriz y recibió el alta médica a los 15 días de su primera consulta.'
      ],
      destacado: 'Cicatrización completa en 10 días y solo 3 curas.'
    },
    fotos: [
      { archivo: 'assets/casos/ulcera-tobillo-01.jpg', etapa: 'antes', texto: 'Antes de la primera cura', alt: 'Úlcera grande en la cara interna del tobillo antes de la primera cura', sensible: true },
      { archivo: 'assets/casos/ulcera-tobillo-02.jpg', etapa: 'durante', texto: 'Después de la primera cura', alt: 'Úlcera en el tobillo después de la primera cura', sensible: true },
      { archivo: 'assets/casos/ulcera-tobillo-03.jpg', etapa: 'durante', texto: 'Después de la segunda cura', alt: 'Úlcera en el tobillo después de la segunda cura', sensible: true },
      { archivo: 'assets/casos/ulcera-tobillo-04.jpg', etapa: 'durante', texto: 'Con el apósito de hilos de plata (Platsul Ag)', alt: 'Tobillo con el apósito de hilos de plata colocado', sensible: false },
      { archivo: 'assets/casos/ulcera-tobillo-05.jpg', etapa: 'resultado', texto: 'Después de la tercera cura: herida cerrada', alt: 'Tobillo con la herida cerrada después de la tercera cura', sensible: false },
      { archivo: 'assets/casos/ulcera-tobillo-06.jpg', etapa: 'resultado', texto: 'Fase de remodelación, con apósito de silicona', alt: 'Tobillo con un apósito de silicona en la fase de remodelación', sensible: false },
      { archivo: 'assets/casos/ulcera-tobillo-07.jpg', etapa: 'resultado', texto: 'Alta médica', alt: 'Tobillo con la piel cicatrizada el día del alta médica', sensible: false },
      { archivo: 'assets/casos/ulcera-tobillo-08.jpg', etapa: 'resultado', texto: 'Hoy', alt: 'Pie y tobillo con la piel sana, hoy', sensible: false },
      { archivo: 'assets/casos/ulcera-tobillo-09.jpg', etapa: 'resultado', texto: 'Hoy', alt: 'Pierna y pie con la piel sana, hoy', sensible: false }
    ]
  },
  {
    id: 'heridas-sismo',
    tarjeta: {
      foto: 'assets/casos/heridas-sismo-tarjeta.jpg',
      fotoSensible: false,
      alt: 'Pierna con la piel cicatrizada después del tratamiento',
      categoria: 'Heridas traumáticas',
      titulo: 'Heridas complejas en ambas piernas',
      descripcion: 'Atención multidisciplinaria a domicilio para una paciente que sufrió múltiples heridas durante el doble sismo ocurrido en Venezuela.',
      resultado: 'Cicatrización completa y recuperación de la movilidad en 6 semanas.'
    },
    ficha: {
      titulo: 'Heridas traumáticas complejas en ambas piernas',
      bajada: 'Recuperación de la piel y la movilidad mediante atención multidisciplinaria a domicilio.',
      datos: [
        ['Paciente', 'Femenina, 51 años'],
        ['Diagnóstico', 'Heridas traumáticas múltiples con dehiscencia de suturas'],
        ['Localización', 'Ambas piernas'],
        ['Causa', 'Traumatismo por caída de escombros durante el doble sismo ocurrido en Venezuela'],
        ['Modalidad', 'Atención integral a domicilio']
      ],
      desafio: [
        'Durante el doble sismo ocurrido en Venezuela, la paciente sufrió múltiples heridas en ambas piernas como consecuencia de la caída de escombros.',
        'Aunque recibió atención médica inicial y suturas, las heridas volvieron a abrirse, una complicación conocida como dehiscencia. Además, presentaba inflamación, frialdad en ambas piernas y dificultad para caminar.',
        'Ante esta situación, acudió a Cuidamos Tu Herida, donde activamos nuestro protocolo de atención integral a domicilio para tratar sus lesiones y ayudarla a recuperar su movilidad.'
      ],
      abordaje: {
        intro: 'Coordinamos la participación de cuatro especialidades médicas para brindar una atención integral y personalizada desde la comodidad de su hogar.',
        lista: [
          'Cirugía general. Realizó la limpieza quirúrgica y el desbridamiento para retirar el tejido dañado y obtener una muestra para cultivo.',
          'Cirugía cardiovascular. Evaluó la circulación sanguínea de ambas piernas mediante ecografía Doppler.',
          'Infectología. Indicó un tratamiento antibiótico específico según los resultados del cultivo.',
          'Fisiatría y rehabilitación. Evaluó las dificultades para caminar e indicó el uso de férulas y un programa personalizado de fisioterapia.'
        ]
      },
      resultado: [
        'En seis semanas, las heridas de ambas piernas cicatrizaron por completo y la paciente recuperó su movilidad.',
        'La coordinación entre las diferentes especialidades permitió atender tanto las heridas como las dificultades para caminar, desde la comodidad de su hogar.'
      ],
      destacado: 'Cicatrización completa y recuperación de la movilidad en 6 semanas.'
    },
    fotos: [
      { archivo: 'assets/casos/heridas-sismo-01.jpg', etapa: 'antes', alt: 'Herida suturada y abierta en la pierna, antes del tratamiento', sensible: true },
      { archivo: 'assets/casos/heridas-sismo-02.jpg', etapa: 'antes', alt: 'Herida con puntos de sutura en la pierna, antes del tratamiento', sensible: true },
      { archivo: 'assets/casos/heridas-sismo-03.jpg', etapa: 'antes', alt: 'Herida abierta en la pierna, antes del tratamiento', sensible: true },
      { archivo: 'assets/casos/heridas-sismo-04.jpg', etapa: 'antes', alt: 'Varias heridas en la pierna y el tobillo, antes del tratamiento', sensible: true },
      { archivo: 'assets/casos/heridas-sismo-05.jpg', etapa: 'antes', alt: 'Heridas en el tobillo, antes del tratamiento', sensible: true },
      { archivo: 'assets/casos/heridas-sismo-06.jpg', etapa: 'antes', alt: 'Herida abierta en la pierna, antes del tratamiento', sensible: true },
      { archivo: 'assets/casos/heridas-sismo-07.jpg', etapa: 'resultado', alt: 'Piel cicatrizada en la pierna después del tratamiento', sensible: false },
      { archivo: 'assets/casos/heridas-sismo-08.jpg', etapa: 'resultado', alt: 'Talón con la piel cicatrizada después del tratamiento', sensible: false },
      { archivo: 'assets/casos/heridas-sismo-09.jpg', etapa: 'resultado', alt: 'Pierna con la cicatriz cerrada después del tratamiento', sensible: false }
    ]
  },
  {
    // 21 dic 2026: caso de la web actual (cuidamostuherida.com/pages/heridas-gluteas-bilateral-abiertas-dehiscente), pedido de la
    // Dra. Milagros. Sin nombre ni documento del paciente. Fotos de esa página (500 × 307 px, sin metadatos). La cicatrización final
    // se logró con cirugía plástica en otro centro: el texto lo dice así. Textos aprobados por Jenny (21 dic).
    id: 'gluteas-biopolimeros',
    tarjeta: {
      foto: 'assets/casos/gluteas-biopolimeros-tarjeta.jpg',
      fotoSensible: true, // 21 dic (Jenny): con «Imagen clínica · toca para ver»
      alt: 'Glúteos cubiertos con dos apósitos de silicona durante el tratamiento',
      categoria: 'Heridas posoperatorias',
      titulo: 'Heridas de glúteos abiertas después de extracción de polímeros', // Título de Jenny (21 dic)
      descripcion: 'Curas especializadas y coordinación con cirugía plástica para heridas extensas que se abrieron después de una cirugía.',
      resultado: 'Cicatrización completa en cinco meses.'
    },
    ficha: {
      titulo: 'Heridas de glúteos abiertas después de extracción de polímeros', // Título de Jenny (21 dic)
      bajada: 'De heridas extensas e infectadas en ambos glúteos a la cicatrización completa, con curas especializadas y cirugía plástica.',
      datos: [
        ['Paciente', 'Femenina, 43 años'],
        ['Diagnóstico', 'Gran defecto de piel y partes blandas: heridas glúteas bilaterales abiertas y dehiscentes'],
        ['Localización', 'Ambos glúteos'],
        ['Causa', 'Complicación de una cirugía para extraer biopolímeros'],
        ['Tamaño inicial', 'Cavidades de unos 16 cm a la izquierda, 10 cm a la derecha y 6 cm hacia arriba, comunicadas entre sí']
      ],
      desafio: [
        'Pocos días después de una cirugía para extraer biopolímeros de la región glútea, la paciente presentó hematomas, inflamación alrededor de la cicatriz y fiebre. A pesar del tratamiento con antibióticos y de dos limpiezas quirúrgicas, las heridas volvieron a abrirse, una complicación conocida como dehiscencia, y en los cultivos se identificaron varias bacterias.',
        'Al llegar a Cuidamos Tu Herida presentaba heridas abiertas extensas en ambos glúteos, con abundante secreción purulenta, restos de sutura en los bordes y grandes cavidades comunicadas entre sí.'
      ],
      abordaje: {
        intro: 'Atendimos las heridas con curas especializadas y coordinamos su tratamiento con cirugía plástica.',
        lista: [
          'Curas interdiarias, con limpieza de la herida y retiro del material de sutura.',
          'Toma de muestra para cultivo de secreciones.',
          'Apósitos avanzados: matriz de colágeno con plata (ColActive® PLUS Ag) y alginato con plata (CovaWound™ Alginate Ag), cubiertos con apósitos de silicona en formato sacro y oval.',
          'Referencia al servicio de cirugía plástica del Hospital José María Vargas, en Caracas.'
        ]
      },
      resultado: [
        'En el servicio de cirugía plástica continuaron las curas hasta que la herida formó tejido de granulación, con bordes más definidos. En agosto de 2024 la paciente fue operada y después se le colocó un sistema de terapia de presión negativa (VAC).',
        'En noviembre de 2024, unos cinco meses después de su primera consulta en Cuidamos Tu Herida, las heridas habían cicatrizado por completo.'
      ],
      destacado: 'Cicatrización completa de heridas glúteas extensas, con curas especializadas y cirugía plástica.'
    },
    fotos: [
      { archivo: 'assets/casos/gluteas-biopolimeros-01.jpg', etapa: 'antes', texto: 'Evaluación inicial', alt: 'Heridas abiertas en ambos glúteos, en la evaluación inicial', sensible: true },
      { archivo: 'assets/casos/gluteas-biopolimeros-02.jpg', etapa: 'antes', texto: 'Antes de la cura', alt: 'Heridas glúteas con secreción y restos de sutura, antes de la cura', sensible: true },
      { archivo: 'assets/casos/gluteas-biopolimeros-03.jpg', etapa: 'durante', texto: 'Después de la cura', alt: 'Heridas glúteas limpias después de la cura', sensible: true },
      { archivo: 'assets/casos/gluteas-biopolimeros-04.jpg', etapa: 'durante', texto: 'Con los apósitos avanzados', alt: 'Glúteos cubiertos con dos apósitos de silicona', sensible: true },
      { archivo: 'assets/casos/gluteas-biopolimeros-05.jpg', etapa: 'durante', texto: 'Tejido de granulación, en el servicio de cirugía plástica', alt: 'Heridas glúteas con tejido de granulación y bordes más definidos', sensible: true },
      { archivo: 'assets/casos/gluteas-biopolimeros-06.jpg', etapa: 'durante', texto: 'Después de la cirugía, con terapia de presión negativa (VAC)', alt: 'Glúteos con el sistema de terapia de presión negativa colocado después de la cirugía', sensible: true },
      { archivo: 'assets/casos/gluteas-biopolimeros-07.jpg', etapa: 'resultado', texto: 'Cicatrización completa', alt: 'Glúteos con la cicatriz cerrada, al final del tratamiento', sensible: true }
    ]
  },
  {
    // 21 dic 2026: caso de la web actual (cuidamostuherida.com/pages/ulcera-por-presion-sacra-y-testicular), pedido de Jenny.
    // Sin datos personales. Fotos de esa página (240 px de ancho, sin metadatos). El documento solo sigue la úlcera sacra:
    // la testicular aparece en el diagnóstico, sin evolución ni fotos.
    id: 'upp-sacra',
    tarjeta: {
      foto: 'assets/casos/upp-sacra-tarjeta.jpg',
      fotoSensible: true,
      alt: 'Piel de la región sacra con la úlcera cicatrizada',
      categoria: 'Úlcera por presión',
      titulo: 'Úlcera por presión sacra en un paciente con lesión medular',
      descripcion: 'Atención a domicilio, con curas semanales y apósitos avanzados, para una úlcera que llevaba ocho meses creciendo.',
      resultado: 'Cicatrización completa en tres semanas.'
    },
    ficha: {
      titulo: 'Úlcera por presión sacra en un paciente con lesión medular',
      bajada: 'Una úlcera de ocho meses que cicatrizó en tres semanas de atención a domicilio.',
      datos: [
        ['Paciente', 'Masculino, 59 años'],
        ['Diagnóstico', 'Úlcera por presión sacra grado II y úlcera por presión testicular grado II'],
        ['Localización', 'Región sacra, entre los glúteos'],
        ['Tamaño inicial', '2,5 × 2 cm'],
        ['Antecedentes', 'Paraplejía por lesión medular, secuela de una malformación arteriovenosa, con vejiga e intestino neurogénicos'],
        ['Modalidad', 'Atención a domicilio']
      ],
      desafio: [
        'Ocho meses antes de la consulta, el paciente presentó una escoriación en la región sacra y en la zona testicular que fue aumentando de tamaño poco a poco. Por eso se comunicó con Cuidamos Tu Herida para recibir atención a domicilio.',
        'En la primera evaluación encontramos una úlcera por presión grado II entre los glúteos, de 2,5 × 2 cm, con bordes definidos y una leve maceración, sin secreción ni signos de inflamación. Por su lesión medular, el paciente no sentía dolor en la zona.'
      ],
      abordaje: {
        intro: 'Lo atendimos en su casa con curas semanales y apósitos avanzados.',
        lista: [
          'Limpieza de la herida con solución fisiológica y solución antiséptica, y secado cuidadoso.',
          'Protección de la úlcera con un apósito de espuma de silicona (CovaWound™ Silicone, 5 × 5 cm).',
          'Evaluación semanal de la evolución: medidas, bordes y tejido de la herida.'
        ]
      },
      resultado: [
        'Una semana después, la úlcera había disminuido a 1,8 × 1,5 cm, con bordes regulares y tejido de granulación. A las dos semanas medía 1 × 0,5 cm.',
        'A las tres semanas de la primera evaluación, la úlcera estaba completamente cicatrizada y el paciente recibió el alta con una evolución satisfactoria.'
      ],
      destacado: 'Cicatrización completa en tres semanas, con atención a domicilio.'
    },
    fotos: [
      { archivo: 'assets/casos/upp-sacra-01.jpg', etapa: 'antes', texto: 'Primera evaluación', alt: 'Úlcera por presión en la región sacra, en la primera evaluación', sensible: true },
      { archivo: 'assets/casos/upp-sacra-02.jpg', etapa: 'durante', texto: 'Una semana después', alt: 'Úlcera en la región sacra, más pequeña, una semana después', sensible: true },
      { archivo: 'assets/casos/upp-sacra-03.jpg', etapa: 'durante', texto: 'Dos semanas después', alt: 'Úlcera en la región sacra casi cerrada, dos semanas después', sensible: true },
      { archivo: 'assets/casos/upp-sacra-04.jpg', etapa: 'resultado', texto: 'A las tres semanas: úlcera cicatrizada', alt: 'Región sacra con la úlcera cicatrizada a las tres semanas', sensible: true }
    ]
  }
];

window.CTH_CASOS_COMUN = {
  cta: {
    titulo: 'Cada herida tiene su historia. Permítenos ayudarte con la tuya.',
    texto: 'En Cuidamos Tu Herida evaluamos cada caso de manera individual para ofrecerte el tratamiento que mejor se adapte a tus necesidades.',
    boton: 'Solicitar una valoración por WhatsApp',
    whatsapp: 'https://wa.me/584166181760?text=Hola%2C%20quiero%20agendar%20una%20cita%20(WEB-CASOS)'
  },
  aviso: 'Los resultados corresponden a casos clínicos reales atendidos por Cuidamos Tu Herida. El tiempo de cicatrización y los resultados pueden variar según las características de la lesión y las condiciones de salud de cada paciente.'
};
