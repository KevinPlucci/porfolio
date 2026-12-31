/**
 * Datos personales y del CV. Es el único archivo que hay que tocar para actualizar el CV:
 * las secciones sin elementos (por ejemplo, `experiencia: []`) no se muestran.
 */
export interface Hito {
  titulo: string;
  lugar: string;
  periodo?: string;
  detalle?: string[];
}

export interface Perfil {
  nombre: string;
  rol: string;
  ubicacion: string;
  email: string;
  linkedin: string;
  github: string;
  resumen: string;
  /** Ruta de un PDF dentro de `public/`. Vacío: se ofrece imprimir la página. */
  cvPdf: string;
  /** Ruta de la foto dentro de `public/`. Vacío: no se muestra. */
  foto: string;
  experiencia: Hito[];
  formacion: Hito[];
  cursos: Hito[];
  proyectos: Hito[];
  formaDeTrabajo: { titulo: string; texto: string }[];
  idiomas: { idioma: string; nivel: string }[];
  habilidades: { area: string; items: string[] }[];
}

export const PERFIL: Perfil = {
  nombre: 'Kevin Plucci',
  rol: 'Analista Programador, QA Calidad y Desarrollador Full Stack',
  ubicacion: 'Lanús, Buenos Aires',
  email: 'pluccikevin7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kevinplucci/',
  github: 'https://github.com/KevinPlucci',
  resumen:
    'Técnico Universitario en Programación (UTN). En Correo Argentino trabajo como analista programador y QA Calidad en migraciones, vulnerabilidades y pasajes a producción. También desarrollo aplicaciones web y móviles de punta a punta con Angular, Ionic, NestJS y PostgreSQL, con pruebas automatizadas y despliegue continuo.',
  cvPdf: '',
  foto: 'img/kevin-plucci.webp',
  experiencia: [
    {
      titulo: 'Analista Programador y QA Calidad',
      lugar: 'Correo Argentino, Gestión de la Demanda TI',
      periodo: 'julio de 2025 a la actualidad',
      detalle: [
        'Relevamiento de todas las aplicaciones y servicios de la empresa.',
        'Seguimiento de las migraciones de CVS a GitHub y de pipelines.',
        'Seguimiento de vulnerabilidades y de versiones antiguas.',
        'QA Calidad: verificación de la documentación requerida para cada pasaje a producción e informe semanal.',
        'Trabajo con Adidas, cliente internacional, para los servicios PUDO (puntos de retiro y entrega).',
        'Análisis para los equipos de Middleware, Producción e Infraestructura.',
        'Documentación de arquitectura de sistemas internos y gestión de tareas en Jira.',
      ],
    },
    {
      titulo: 'Desarrollador Full Stack',
      lugar: 'Fidelitas, consultora B2B de datos para riesgo crediticio y operativo',
      periodo: '3 meses',
      detalle: ['Desarrollo web en PHP con Laravel, Blade y Ajax, bajo el patrón MVC.'],
    },
    {
      titulo: 'Implementador TI',
      lugar: 'Banco de la Nación Argentina, pasantía UTN-BNA',
      periodo: '2024 a 2025',
      detalle: [
        'Despliegue de aproximadamente 100 equipos del sistema de turnos.',
        'Altas en fábrica de tablets y MiniPC, seguimiento de logs de masterización, verificación de conectividad y asignación de puertos en switches.',
        'Resolución de incidencias funcionales y técnicas, con tablero de avance y guardias rotativas.',
      ],
    },
  ],
  proyectos: [
    {
      titulo: 'Mi Colección PS3',
      lugar: 'Proyecto personal',
      detalle: [
        'App web y Android con API propia, uso sin conexión, más de 290 pruebas automatizadas y CI/CD.',
      ],
    },
    {
      titulo: 'Cyberia Restó',
      lugar: 'Trabajo final UTN, equipo de 4',
      detalle: [
        'App móvil para un restaurante. A mi cargo: notificaciones push, recepción y cobro de pedidos, formularios de alta, pruebas y guía de aceptación (UAT).',
      ],
    },
    {
      titulo: 'Vestuario',
      lugar: 'Red social, UTN',
      detalle: ['API REST con sesiones JWT, control por roles y 84 pruebas de punta a punta.'],
    },
    {
      titulo: 'Cine Avenida',
      lugar: 'Venta de entradas, UTN',
      detalle: ['Butacas en tiempo real, entradas con QR y compra resuelta en funciones SQL transaccionales.'],
    },
    {
      titulo: 'Predicción de baja de clientes',
      lugar: 'UTN, equipo de 3',
      detalle: [
        'A mi cargo: preprocesamiento sin fuga de información, regresión lineal y reproducibilidad, sobre 7.043 clientes.',
      ],
    },
  ],
  formacion: [
    {
      titulo: 'Técnico Universitario en Programación',
      lugar: 'UTN, Facultad Regional Avellaneda',
      periodo: '2026',
    },
    { titulo: 'Técnico electrónico', lugar: 'E.E.S.T. N.º 9 Prof. Antonio José Rodríguez, secundario' },
  ],
  cursos: [
    {
      titulo: 'Desarrollo Full Stack Jr. (MERN)',
      lugar: 'Coderhouse y Fundación Empujar',
      detalle: ['Desarrollo web, JavaScript, React y backend con Node.js y MongoDB.'],
    },
  ],
  idiomas: [
    { idioma: 'Español', nivel: 'Nativo' },
    { idioma: 'Inglés', nivel: 'Técnico' },
  ],
  formaDeTrabajo: [
    {
      titulo: 'Trabajo en equipo',
      texto: 'Ramas por persona, pull requests y tareas repartidas en proyectos grupales.',
    },
    {
      titulo: 'Comunicación escrita',
      texto: 'Documentación funcional y técnica en mis proyectos y en el trabajo.',
    },
    {
      titulo: 'Organización',
      texto: 'Seguimiento de varios proyectos en paralelo e informe semanal de avance.',
    },
  ],
  habilidades: [
    {
      area: 'Frontend y móvil',
      items: ['Angular', 'RxJS', 'Ionic', 'Capacitor', 'PWA', 'React', 'HTML5', 'CSS3'],
    },
    {
      area: 'Backend',
      items: ['Node.js', 'NestJS', 'Express', 'Java', '.NET', 'PHP', 'Laravel', 'API REST', 'JWT', 'OAuth'],
    },
    {
      area: 'Lenguajes y datos',
      items: ['TypeScript', 'JavaScript', 'SQL', 'Java', 'PHP', 'Python (Pandas, NumPy, Scikit-learn)'],
    },
    {
      area: 'Bases de datos',
      items: ['PostgreSQL', 'SQL Server', 'MongoDB', 'Supabase', 'Firebase', 'Drizzle ORM', 'Mongoose'],
    },
    {
      area: 'QA Calidad y pruebas',
      items: ['Jest', 'Supertest', 'Vitest', 'Playwright', 'Postman', 'casos de aceptación (UAT)'],
    },
    {
      area: 'DevOps',
      items: ['Git', 'GitHub Actions (CI/CD)', 'Docker', 'Sentry', 'Vercel', 'Render', 'Cloudflare Pages'],
    },
    { area: 'Gestión', items: ['Jira', 'documentación funcional y técnica', 'UML'] },
  ],
};
