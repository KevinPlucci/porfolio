import { PROYECTOS, TECNOLOGIAS } from '../datos/proyectos';
import { rutear } from './ruteo';

describe('rutear', () => {
  const alto = 480;

  for (const ancho of [90, 160, 420]) {
    describe(`con un canal de ${ancho}px`, () => {
      const pistas = rutear(TECNOLOGIAS, PROYECTOS, { ancho, alto });

      it('hace una pista por cada tecnología de cada proyecto', () => {
        expect(pistas.length).toBe(PROYECTOS.reduce((n, p) => n + p.tecnologias.length, 0));
      });

      it('no junta dos patas a la misma altura', () => {
        const alturas = pistas.map((p) => p.pata).sort((a, b) => a - b);
        alturas.slice(1).forEach((y, i) => expect(y - alturas[i]).toBeGreaterThanOrEqual(8));
      });

      it('deja todo dentro de la placa', () => {
        for (const p of pistas) {
          expect(p.pata).toBeGreaterThan(0);
          expect(p.pata).toBeLessThan(alto);
          expect(p.via.x).toBeGreaterThan(0);
          expect(p.via.x).toBeLessThan(ancho);
          expect(p.trazo).not.toContain('NaN');
        }
      });
    });
  }

  it('no dibuja nada hasta conocer el ancho', () => {
    expect(rutear(TECNOLOGIAS, PROYECTOS, { ancho: 0, alto })).toEqual([]);
  });
});
