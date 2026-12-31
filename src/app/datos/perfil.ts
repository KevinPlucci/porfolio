/** Datos personales. El detalle completo está en el PDF; acá va solo lo que muestra la página. */
export const PERFIL = {
  nombre: 'Kevin Plucci',
  rol: 'Desarrollador Full Stack | TypeScript, Angular, NestJS, PostgreSQL',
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

/**
 * Atributos del botón de descarga. Dentro de un marco ajeno (la vista previa de Claude) el navegador
 * bloquea `download`: ahí se usa la copia de GitHub, que llega como descarga y no abre el repo.
 */
export const DESCARGA_CV =
  window.self === window.top
    ? { href: PERFIL.cvPdf, download: PERFIL.cvPdf, target: null }
    : {
        href: `https://raw.githubusercontent.com/KevinPlucci/porfolio/master/public/${PERFIL.cvPdf}`,
        download: null,
        target: '_blank',
      };
