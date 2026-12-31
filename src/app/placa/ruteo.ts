import { Proyecto, TecnologiaId } from '../datos/proyectos';

/** Medidas de la placa. Los botones y las pistas usan las mismas, así coinciden siempre. */
export interface Medidas {
  /** Ancho del canal entre los contactos y los chips. */
  ancho: number;
  alto: number;
}

export interface Pista {
  tecnologia: TecnologiaId;
  proyecto: string;
  trazo: string;
  /** Dónde la pista deja su bajada y va hacia el chip. */
  via: { x: number; y: number };
  /** Altura a la que entra en el chip. */
  pata: number;
}

const SEPARACION_PATAS = 8;

/**
 * Rutea la placa como un canal clásico: cada tecnología tiene su bajada vertical propia y desde
 * ahí sale una rama horizontal hasta la pata de cada chip que la usa. Los giros van a 45 grados.
 */
export function rutear(
  tecnologias: readonly { id: TecnologiaId }[],
  proyectos: readonly Pick<Proyecto, 'id' | 'tecnologias'>[],
  { ancho, alto }: Medidas,
): Pista[] {
  if (ancho <= 0) return [];
  const margen = Math.min(18, ancho * 0.12);
  const paso = (ancho - margen * 2) / Math.max(1, tecnologias.length - 1);
  const altoTec = alto / tecnologias.length;
  const altoChip = alto / proyectos.length;

  return proyectos.flatMap((proyecto, fila) => {
    const usadas = tecnologias
      .map((t, i) => ({ id: t.id, i }))
      .filter((t) => proyecto.tecnologias.includes(t.id));
    const centro = altoChip * (fila + 0.5);

    return usadas.map(({ id, i }, n) => {
      const x = margen + paso * i;
      const desde = altoTec * (i + 0.5);
      const hasta = centro + (n - (usadas.length - 1) / 2) * SEPARACION_PATAS;
      return {
        tecnologia: id,
        proyecto: proyecto.id,
        trazo: trazar(x, desde, hasta, ancho, Math.min(8, margen * 0.8)),
        via: { x, y: hasta },
        pata: hasta,
      };
    });
  });
}

/**
 * Riel de alimentación: baja desde el procesador por el costado derecho y entra en los chips de la
 * carrera. `salto` es el espacio entre el procesador y el primer chip.
 */
export function rutearRiel(
  proyectos: readonly Pick<Proyecto, 'id' | 'utn'>[],
  { ancho, alto }: Medidas,
  salto: number,
): { proyecto: string; trazo: string; y: number }[] {
  const x = ancho - 7;
  const chaflan = Math.min(10, x);
  return proyectos.flatMap((p, fila) => {
    if (!p.utn) return [];
    const y = salto + (alto / proyectos.length) * (fila + 0.5);
    return [{ proyecto: p.id, y, trazo: `M${x} 0 V${y - chaflan} L${x - chaflan} ${y} H0` }];
  });
}

function trazar(x: number, desde: number, hasta: number, ancho: number, chaflan: number): string {
  const f = (n: number) => +n.toFixed(1);
  const alto = Math.abs(hasta - desde);
  const c = Math.min(chaflan, alto / 2);
  const s = hasta >= desde ? 1 : -1;
  return [
    `M0 ${f(desde)}`,
    `H${f(x - c)}`,
    `L${f(x)} ${f(desde + s * c)}`,
    `V${f(hasta - s * c)}`,
    `L${f(x + c)} ${f(hasta)}`,
    `H${f(ancho)}`,
  ].join(' ');
}
