/** Datos personales. El detalle completo está en el PDF; acá va solo lo que muestra la página. */
export const PERFIL = {
  nombre: 'Kevin Plucci',
  rol: 'Analista Programador, QA Calidad y Desarrollador Full Stack',
  ubicacion: 'Lanús, Buenos Aires',
  email: 'pluccikevin7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kevinplucci/',
  github: 'https://github.com/KevinPlucci',
  /** Rutas dentro de `public/`. */
  foto: 'img/kevin-plucci.webp',
  cvPdf: 'kevin-plucci-cv.pdf',
  experiencia: [
    {
      titulo: 'Analista Programador y QA Calidad',
      lugar: 'Correo Argentino',
      periodo: '2025 a la actualidad',
    },
    { titulo: 'Desarrollador Full Stack', lugar: 'Fidelitas', periodo: '3 meses' },
    {
      titulo: 'Implementador TI',
      lugar: 'Banco de la Nación Argentina, pasantía UTN',
      periodo: '2024 a 2025',
    },
  ],
} as const;

/** Dentro de un marco ajeno (una vista previa) no se puede descargar: ahí se abre el PDF en GitHub. */
export const ENLACE_CV =
  window.self === window.top
    ? PERFIL.cvPdf
    : `${PERFIL.github}/porfolio/blob/master/public/${PERFIL.cvPdf}`;
