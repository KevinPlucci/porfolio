export type Categoria = 'Web' | 'Backend' | 'Escritorio y scripts' | 'Datos';

export interface Trabajo {
  nombre: string;
  anio: number;
  categoria: Categoria;
  detalle: string;
  stack: string[];
  repo?: string;
  demo?: string;
}

const gh = (ruta: string) => `https://github.com/${ruta}`;

export const ARCHIVO: Trabajo[] = [
  {
    nombre: 'Predicción de bajas de clientes',
    anio: 2026,
    categoria: 'Datos',
    detalle:
      'Análisis de 7.043 clientes de una empresa de telecomunicaciones. En equipo de tres; me ocupé del preprocesamiento, la regresión y la reproducibilidad.',
    stack: ['Python', 'Pandas', 'Scikit-learn'],
    repo: gh('LauritoFarias/tpi-analisis-de-datos'),
  },
  {
    nombre: 'Limpiador de mensajes de Instagram',
    anio: 2026,
    categoria: 'Escritorio y scripts',
    detalle: 'Automatiza el navegador para borrar chats propios. Repositorio privado.',
    stack: ['Python', 'Selenium'],
  },
  {
    nombre: 'Tienda con panel de administración',
    anio: 2025,
    categoria: 'Backend',
    detalle:
      'API, panel y carrito de una tienda de cartas Pokémon, de a dos. Incluye exportación de ventas a Excel.',
    stack: ['Express', 'Sequelize', 'MySQL', 'EJS'],
    repo: gh('joamessina/TPIntegrados.Progra3'),
  },
  {
    nombre: 'Tienda de frutas',
    anio: 2025,
    categoria: 'Web',
    detalle: 'Catálogo y carrito sin frameworks.',
    stack: ['JavaScript', 'CSS'],
    repo: gh('KevinPlucci/kevinPlucci-parcial1-progra32025'),
  },
  {
    nombre: 'Comparador de Excel',
    anio: 2024,
    categoria: 'Escritorio y scripts',
    detalle: 'Cruza dos planillas por la columna que elijas y lista las diferencias.',
    stack: ['Python', 'openpyxl'],
    repo: gh('KevinPlucci/Comparador-de-excel'),
  },
  {
    nombre: 'Gestor de recursos académicos',
    anio: 2024,
    categoria: 'Escritorio y scripts',
    detalle: 'Libros, artículos y trabajos de investigación, con filtros y evaluación. Orientado a objetos.',
    stack: ['Java'],
    repo: gh('KevinPlucci/ParcialLab2'),
  },
  {
    nombre: 'Turnos para taller mecánico',
    anio: 2024,
    categoria: 'Web',
    detalle: 'Pedido de turnos con pago por Mercado Pago y panel de administración. Repositorio privado.',
    stack: ['PHP', 'MySQL', 'Mercado Pago'],
  },
  {
    nombre: 'Tateti',
    anio: 2023,
    categoria: 'Web',
    detalle: 'Para dos jugadores, con marcador.',
    stack: ['JavaScript'],
    repo: gh('KevinPlucci/tateti.github.io'),
    demo: 'https://kevinplucci.github.io/tateti.github.io/',
  },
  {
    nombre: 'Landing page',
    anio: 2023,
    categoria: 'Web',
    detalle: 'Página con formulario de contacto adaptable.',
    stack: ['HTML', 'CSS'],
    repo: gh('KevinPlucci/landingpage.github.io'),
    demo: 'https://kevinplucci.github.io/landingpage.github.io/',
  },
  {
    nombre: 'ABM en PHP con MVC',
    anio: 2023,
    categoria: 'Backend',
    detalle: 'Alta, baja y modificación con el patrón MVC armado a mano.',
    stack: ['PHP', 'MySQL'],
    repo: gh('KevinPlucci/mvc'),
  },
  {
    nombre: 'Notas',
    anio: 2023,
    categoria: 'Backend',
    detalle: 'Crear, ver y editar notas. Repositorio privado.',
    stack: ['PHP', 'MySQL'],
  },
  {
    nombre: 'E-commerce de Coderhouse',
    anio: 2023,
    categoria: 'Backend',
    detalle: 'Productos y carritos con persistencia intercambiable: archivos, SQLite, MongoDB o Firebase.',
    stack: ['Express', 'MongoDB', 'Firebase', 'SQLite'],
    repo: gh('KevinPlucci/Proyecto-final-Backend-Coderhouse'),
  },
  {
    nombre: 'Máscara para tarjeta de crédito',
    anio: 2023,
    categoria: 'Web',
    detalle: 'Formatea el número mientras se escribe.',
    stack: ['JavaScript'],
    repo: gh('KevinPlucci/Mascara-para-Tarjeta-de-credito'),
  },
  {
    nombre: 'Pomodoro',
    anio: 2023,
    categoria: 'Web',
    detalle: 'Temporizador de estudio.',
    stack: ['JavaScript'],
    repo: gh('KevinPlucci/Pomodoro'),
  },
  {
    nombre: 'Login en React',
    anio: 2023,
    categoria: 'Web',
    detalle: 'Desafío de Alkemy. Repositorio privado.',
    stack: ['React'],
  },
  {
    nombre: 'Blog en React',
    anio: 2022,
    categoria: 'Web',
    detalle: 'Artículos con comentarios. Repositorio privado.',
    stack: ['React'],
  },
  {
    nombre: 'Lista de tareas',
    anio: 2022,
    categoria: 'Web',
    detalle: 'Tareas con fecha, armadas con módulos de JavaScript.',
    stack: ['JavaScript'],
    repo: gh('KevinPlucci/To-do-List'),
  },
  {
    nombre: 'Tecno 2022',
    anio: 2022,
    categoria: 'Web',
    detalle: 'Sitio de aplicaciones y juegos en varias páginas.',
    stack: ['HTML', 'CSS', 'Bootstrap'],
    repo: gh('KevinPlucci/Tecno-2022'),
    demo: 'https://tecnonews2022.web.app',
  },
  {
    nombre: 'Barbería Alura',
    anio: 2022,
    categoria: 'Web',
    detalle: 'Sitio del curso de HTML y CSS de Alura.',
    stack: ['HTML', 'CSS'],
    repo: gh('KevinPlucci/barberia-web'),
    demo: 'https://kevinplucci.github.io/barberia-web/',
  },
  {
    nombre: 'Encriptador de texto',
    anio: 2022,
    categoria: 'Web',
    detalle: 'Desafío de Oracle Next Education: encripta, desencripta y copia.',
    stack: ['JavaScript'],
    repo: gh('KevinPlucci/Challange-Oracle-One'),
  },
  {
    nombre: 'Tareas con API en PHP',
    anio: 2021,
    categoria: 'Backend',
    detalle: 'Frontend en Bootstrap que consume una API propia.',
    stack: ['PHP', 'MySQL', 'Bootstrap'],
    repo: gh('KevinPlucci/Ensolvers'),
  },
];
