/*
  EQUIPO DE CTH — especialidades y especialistas de la Unidad (unidad.html)
  ---------------------------------------------------------------------------
  Este archivo es contenido, no código: para agregar una especialidad o un
  especialista basta con agregar un bloque aquí. La página arma sola los
  botones y las tarjetas.

  especialidades: botones del panel «Una unidad multidisciplinaria», en el
    orden en que aparecen. «Cuidado de heridas» y «Cuidados preventivos» son
    las dos tarjetas grandes de arriba y no van en esta lista.
    - id: código corto, sin espacios ni tildes. Es el que se usa en «en».
    - nombre: lo que se ve en el botón.
    - servicio (opcional): para un servicio sin especialista (Laboratorio).
      Lleva texto, boton y enlace.
    - enlace (opcional): un enlace a su landing, debajo de los especialistas.
      Lleva texto y href.

  especialistas: cada persona una sola vez.
    - en: códigos de las especialidades donde aparece. «heridas» es la
      tarjeta «Cuidado de heridas».
    - foto (opcional): retrato vertical 3:4 en assets/equipo/ (360 × 480 px).
      Sin foto se ve el espacio «[Foto]».
    - credenciales (opcional): universidad y número de colegiado. Sin ellas, la línea no sale.
    - horario: día y hora de consulta.
      El horario no lleva sede: la sede se acuerda cuando la persona agenda (8 dic).
    - Lo que se publique aquí lo autoriza CTH. Las afirmaciones clínicas
      las valida la Dra. Milagros Jaimes.

  Fuente: respuesta de CTH del 11 nov 2026 (lista «Servicios»).
  9 dic 2026 (Jenny): solo se publican los especialistas con ficha de CTH. Los demás,
  y las especialidades que dependen de ellos, se agregan cuando CTH lo confirme
  (sus bloques están en el commit 963d1d0).
  1 ene 2027 (Jenny): fichas de la Dra. Marianela Rojas, el Dr. Jesús Lozada y Carmen Ayala (enfermera).
*/
window.CTH_EQUIPO = {
  heridas: {
    nombre: 'Cuidado de heridas',
    texto: 'Incluye enfermería especializada en la sede, a domicilio y por telemedicina, con especialistas que trabajan en equipo en cada caso.'
  },

  especialidades: [
    { id: 'cg', nombre: 'Cirugía general' },
    { id: 'cc', nombre: 'Cirugía cardiovascular' },
    { id: 'cp', nombre: 'Cirugía plástica' },
    { id: 'mg', nombre: 'Medicina general' },
    { id: 'mi', nombre: 'Medicina interna e infectología' },
    { id: 'mf', nombre: 'Medicina física y rehabilitación', enlace: { texto: 'Conoce Fisiatría avanzada y terapia láser →', href: 'fisiatria.html' } },
    { id: 'nc', nombre: 'Nutrición clínica' },
    {
      id: 'lab', nombre: 'OH Laboratorio',
      servicio: {
        texto: 'Tenemos una alianza con OH Laboratorio, en nuestra sede de Altamira, para procesar tus exámenes.',
        boton: 'Solicita más información',
        enlace: '#contacto'
      }
    }
  ],

  especialistas: [
    {
      nombre: 'Dra. Milagros Jaimes',
      foto: 'assets/equipo/jaimes.jpg',
      especialidad: 'Medicina física y rehabilitación (fisiatra) · Manejo avanzado de heridas',
      en: ['heridas', 'mg', 'mf'],
      areas: [
        'Manejo avanzado de heridas crónicas.',
        'Consulta de medicina general.',
        'Tratamiento de patologías osteomioarticulares y neurológicas.'
      ],
      horario: 'Consulta: los lunes, de 8:00 a. m. a 5:00 p. m.'
    },
    {
      nombre: 'Dr. Pedro Hinojosa',
      foto: 'assets/equipo/hinojosa.jpg',
      especialidad: 'Cirugía general',
      en: ['heridas', 'cg'],
      areas: ['Manejo avanzado de heridas crónicas y quirúrgicas.'],
      horario: 'Consulta: los martes, de 8:00 a. m. a 12:00 p. m.'
    },
    {
      nombre: 'Dra. Risnel Cedeño',
      foto: 'assets/equipo/cedeno.jpg',
      especialidad: 'Cirugía cardiovascular',
      en: ['heridas', 'cc'],
      areas: [
        'Manejo de heridas vasculares y pie diabético.',
        'Tratamiento de escleroterapia.'
      ],
      horario: 'Consulta: los miércoles, de 8:00 a. m. a 5:00 p. m.'
    },
    {
      nombre: 'Dr. Jesús Lozada',
      foto: 'assets/equipo/lozada.jpg',
      especialidad: 'Cirugía plástica',
      en: ['heridas', 'cp'],
      areas: [
        'Manejo quirúrgico de quemaduras.',
        'Cobertura cutánea y reconstrucción.',
        'Prevención de secuelas y cicatrices.'
      ],
      horario: 'Consulta: los jueves, de 8:00 a. m. a 12:00 p. m.'
    },
    {
      nombre: 'Dra. Marianela Rojas',
      foto: 'assets/equipo/rojas.jpg',
      especialidad: 'Medicina interna e infectología',
      en: ['heridas', 'mi'],
      areas: [
        'Manejo de infecciones en heridas.',
        'Control de enfermedades de base.',
        'Selección dirigida de antimicrobianos.'
      ],
      horario: 'Consulta: los jueves, de 8:00 a. m. a 12:00 p. m.'
    },
    {
      nombre: 'Carmen Ayala',
      foto: 'assets/equipo/ayala.jpg',
      especialidad: 'Enfermería · Coordinadora de la Unidad de Cuidado Avanzado de Heridas',
      en: ['heridas'],
      areas: ['Especialista en atención de heridas.'],
      horario: 'Atención: de lunes a viernes, de 8:00 a. m. a 5:00 p. m.'
    },
    {
      nombre: 'Lic. Zerimar Fernández',
      foto: 'assets/equipo/fernandez.jpg',
      especialidad: 'Nutrición clínica',
      en: ['nc'],
      areas: ['Consulta nutricional y planes de alimentación especializados.'],
      horario: 'Consulta: los martes, de 1:00 p. m. a 5:00 p. m.'
    }
  ]
};
