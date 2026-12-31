/** Tecnologías que tienen contacto propio en la placa, en el orden en que se dibujan. */
export const TECNOLOGIAS = [
  { id: 'angular', nombre: 'Angular' },
  { id: 'nestjs', nombre: 'NestJS' },
  { id: 'ionic', nombre: 'Ionic' },
  { id: 'capacitor', nombre: 'Capacitor' },
  { id: 'postgresql', nombre: 'PostgreSQL' },
  { id: 'supabase', nombre: 'Supabase' },
  { id: 'mongodb', nombre: 'MongoDB' },
  { id: 'sqlserver', nombre: 'SQL Server' },
  { id: 'firebase', nombre: 'Firebase' },
  { id: 'docker', nombre: 'Docker' },
] as const;

export type TecnologiaId = (typeof TECNOLOGIAS)[number]['id'];

/** El procesador de la placa: el título alimenta los proyectos hechos durante la carrera. */
export const TITULO = {
  id: 'utn',
  nombre: 'Técnico Universitario en Programación',
  institucion: 'UTN Avellaneda',
  anio: 2026,
} as const;

export interface Captura {
  archivo: string;
  pie: string;
}

export interface Proyecto {
  id: string;
  nombre: string;
  /** Una línea para el chip de la placa. */
  tipo: string;
  anio: number;
  bajada: string;
  puntos: string[];
  /** Tecnologías con pista en la placa. */
  tecnologias: TecnologiaId[];
  /** El resto del stack, solo como texto. */
  ademas: string[];
  /** Color de fondo de las capturas: el propio de cada app. */
  fondo: string;
  capturas: Captura[];
  /** Qué responde la app: ocupa el lugar de las capturas cuando no hay. */
  preguntas?: { titulo: string; lista: string[] };
  /** Capturas de teléfono: se muestran varias juntas. */
  movil?: boolean;
  demo?: string;
  repo?: string;
  apk?: string;
  /** Hecho durante la tecnicatura: recibe el riel del procesador. */
  utn?: boolean;
  nota?: string;
}

export const PROYECTOS: Proyecto[] = [
  {
    id: 'coleccion-ps3',
    nombre: 'Mi Colección PS3',
    tipo: 'Web y Android',
    anio: 2026,
    bajada:
      'Para coleccionistas de juegos físicos: un catálogo mundial con 2.142 juegos y 5.632 ediciones, y tu colección siempre a mano.',
    puntos: [
      'Escanea el código de barras de la caja y suma el juego con su edición y región.',
      'Funciona sin conexión y se sincroniza entre dispositivos.',
      'API propia con JWT, renovación de sesión rotativa e ingreso con Google.',
      'Más de 290 pruebas automatizadas: unitarias, de integración y de punta a punta.',
      'Despliegue automático, respaldo nocturno cifrado y monitoreo de errores.',
    ],
    tecnologias: ['angular', 'nestjs', 'ionic', 'capacitor', 'postgresql', 'docker'],
    ademas: ['Drizzle ORM', 'GitHub Actions', 'Playwright', 'Sentry'],
    fondo: '#5c0f12',
    capturas: [
      { archivo: 'ps3-1', pie: 'La colección, con carátulas y regiones' },
      { archivo: 'ps3-2', pie: 'Tablero con el progreso por región y año' },
      { archivo: 'ps3-3', pie: 'Catálogo mundial con búsqueda y filtros' },
      { archivo: 'ps3-4', pie: 'Escáner de códigos de barras' },
    ],
    demo: 'https://ps3-collection.pages.dev',
    repo: 'https://github.com/KevinPlucci/ps3-collection',
  },
  {
    id: 'latas-cs2',
    nombre: 'Latas de CS2',
    tipo: 'Análisis de partidas',
    anio: 2026,
    bajada:
      'Muestra qué granadas conviene tirar en cada mapa de Counter-Strike 2, a partir de 1.334 partidas profesionales.',
    puntos: [
      'Un programa en Python lee las partidas, detecta las granadas que se repiten y corta el clip de cada una.',
      'El radar interactivo marca dónde cae cada granada y desde dónde se tira.',
      'Estadísticas por equipo y jugador, y repetición de cada ronda sobre el mapa.',
      'Lista de práctica con el comando para pararse en el lugar exacto.',
    ],
    tecnologias: ['angular', 'nestjs', 'ionic', 'postgresql', 'docker'],
    ademas: ['Python', 'FFmpeg', 'Vitest'],
    fondo: '#2a3130',
    capturas: [
      { archivo: 'latas-1', pie: 'Radar de Mirage con las granadas disponibles' },
      { archivo: 'latas-2', pie: 'Granadas por partida de cada equipo' },
      { archivo: 'latas-3', pie: 'Historial de partidas' },
      { archivo: 'latas-4', pie: 'Elección del mapa' },
    ],
    nota: 'Repositorio privado',
  },
  {
    id: 'cine-avenida',
    nombre: 'Cine Avenida',
    tipo: 'Venta de entradas',
    anio: 2026,
    bajada:
      'Un cine completo: cartelera, compra con mapa de butacas en tiempo real, entradas con QR y panel de administración.',
    puntos: [
      'Las butacas ocupadas se actualizan al instante si otra persona compra mientras elegís.',
      'La entrada sale en PDF con un QR que el personal valida en la puerta. El pago es simulado.',
      'Puntos, cupones, combos y preventa de estrenos.',
      'La compra se resuelve en funciones SQL transaccionales, con precios calculados en la base y permisos por fila.',
    ],
    tecnologias: ['angular', 'postgresql', 'supabase'],
    ademas: ['PWA', 'Vercel'],
    fondo: '#a51c24',
    capturas: [
      { archivo: 'cine-1', pie: 'Compra con mapa de butacas' },
      { archivo: 'cine-2', pie: 'Cartelera con buscador y géneros' },
      { archivo: 'cine-3', pie: 'Detalle de una película y sus funciones' },
    ],
    // La demo (https://avenida-cine.vercel.app) no se enlaza mientras la base de Supabase esté pausada.
    repo: 'https://github.com/KevinPlucci/avenida-Cine',
    utn: true,
    nota: 'Trabajo de Programación IV, UTN',
  },
  {
    id: 'vestuario',
    nombre: 'Vestuario',
    tipo: 'Red social',
    anio: 2026,
    bajada:
      'Red social para jugadores de fútbol: cada uno publica sus partidos, comenta y ve de fondo la cancha de su club.',
    puntos: [
      'Sesión con JWT de 15 minutos, con aviso para extenderla antes de que venza.',
      'Publicaciones con imagen, comentarios editables, «Me gusta» y paginado.',
      'Panel de administración con gestión de cuentas y gráficos de estadísticas.',
      'API REST con control por roles y 84 pruebas de punta a punta.',
    ],
    tecnologias: ['angular', 'nestjs', 'mongodb'],
    ademas: ['Mongoose', 'Chart.js', 'PWA', 'Vercel', 'Render'],
    fondo: '#17623a',
    capturas: [
      { archivo: 'vestuario-1', pie: 'Publicaciones de ejemplo, inventadas para la demostración' },
      { archivo: 'vestuario-2', pie: 'Ingreso con correo o nombre de usuario' },
    ],
    demo: 'https://plaza-red-social.vercel.app',
    repo: 'https://github.com/KevinPlucci/Vestuario-Red-Social',
    utn: true,
    nota: 'Trabajo de Programación IV, UTN',
  },
  {
    id: 'cyberia',
    nombre: 'Cyberia Restó',
    tipo: 'App para restaurantes',
    anio: 2026,
    bajada:
      'App móvil para un restaurante entero, desde que el cliente entra y pide mesa hasta que paga y deja propina. Trabajo final, en equipo de cuatro.',
    puntos: [
      'Hice las notificaciones push de todo el circuito: mesa asignada, pedido listo y pago.',
      'Hice la recepción y el cobro de pedidos, y las pantallas del mozo y del maître.',
      'Hice los formularios de alta con validación, pruebas y la guía de aceptación (UAT).',
      'Cada perfil (dueño, maître, mozo, cocina, cliente) tiene su propio inicio.',
    ],
    tecnologias: ['angular', 'ionic', 'capacitor', 'supabase'],
    ademas: ['Firebase Cloud Messaging', 'Lector de QR'],
    fondo: '#d9531e',
    movil: true,
    capturas: [
      { archivo: 'cyberia-1', pie: 'Ingreso con accesos rápidos por perfil' },
      { archivo: 'cyberia-2', pie: 'Inicio del mozo' },
      { archivo: 'cyberia-3', pie: 'Inicio del maître' },
      { archivo: 'cyberia-4', pie: 'Inicio del dueño' },
    ],
    repo: 'https://github.com/nd-jeremias/cyberia-2026',
    apk: 'https://github.com/nd-jeremias/cyberia-2026/releases/download/V1.0.0_ENTREGA_FINAL/app-V1.0.0.apk',
    utn: true,
    nota: 'Trabajo final integrador, UTN',
  },
  {
    id: 'km-masters',
    nombre: 'KM-Masters',
    tipo: 'Gestión interna',
    anio: 2026,
    bajada:
      'Inventario de aplicaciones y servicios de una organización grande, hecho para planificar su migración a contenedores.',
    puntos: [
      'Calcula a quién afecta cada cambio recorriendo las dependencias directas e indirectas.',
      'Muestra el avance de la migración y avisa qué quedó sin responsable o vencido.',
      'Los cambios de los usuarios pasan por aprobación y quedan en un historial que no se borra.',
      'Los permisos se aplican en la API, con pruebas, y no en la interfaz.',
    ],
    tecnologias: ['angular', 'nestjs', 'sqlserver', 'docker'],
    ademas: ['TypeORM', 'Tailwind CSS'],
    fondo: '#1f3a5f',
    capturas: [],
    preguntas: {
      titulo: 'Las cuatro preguntas que responde',
      lista: [
        'Qué falta migrar',
        'En qué orden conviene hacerlo',
        'A quién hay que pedírselo',
        'A quién afecta tocar cada cosa',
      ],
    },
    nota: 'Repositorio privado',
  },
  {
    id: 'clinica-online',
    nombre: 'Clínica Online',
    tipo: 'Turnos médicos',
    anio: 2025,
    bajada:
      'Turnos médicos para pacientes, especialistas y administradores, desde el registro hasta la reseña de la atención.',
    puntos: [
      'El paciente pide turno en tres pasos, según los horarios que cargó cada especialista.',
      'El especialista acepta, rechaza o finaliza turnos y deja su diagnóstico.',
      'El administrador habilita especialistas y gestiona los usuarios.',
    ],
    tecnologias: ['angular', 'firebase'],
    ademas: ['AngularFire', 'reCAPTCHA', 'jsPDF'],
    fondo: '#2b7f8c',
    capturas: [
      { archivo: 'clinica-1', pie: 'Pantalla de bienvenida' },
      { archivo: 'clinica-2', pie: 'Registro de pacientes y especialistas' },
    ],
    demo: 'https://clinica-online-423c1.web.app',
    repo: 'https://github.com/KevinPlucci/clinica-online',
  },
  {
    id: 'sala-de-juegos',
    nombre: 'Sala de juegos',
    tipo: 'Juegos y chat',
    anio: 2025,
    bajada:
      'Cuatro juegos para usuarios registrados, con ranking y chat: ahorcado, mayor o menor, preguntados y uno propio de secuencias.',
    puntos: [
      'Los resultados se guardan y arman el ranking de cada juego.',
      'Rutas protegidas según la sesión y el rol.',
      'Encuesta para usuarios, con las respuestas visibles solo para el administrador.',
    ],
    tecnologias: ['angular', 'firebase'],
    ademas: ['Firestore', 'RxJS'],
    fondo: '#1d5fa8',
    capturas: [{ archivo: 'sala-1', pie: 'Inicio con los accesos a cada juego' }],
    demo: 'https://portfolio-b3557.web.app',
    repo: 'https://github.com/KevinPlucci/mi-portfolio',
  },
];
