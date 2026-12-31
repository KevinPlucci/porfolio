import { computed, Injectable, signal } from '@angular/core';
import { PROYECTOS, Proyecto, TECNOLOGIAS, TecnologiaId, TITULO } from '../datos/proyectos';

export type Foco =
  | { clase: 'tecnologia'; id: TecnologiaId }
  | { clase: 'proyecto'; id: string }
  | { clase: 'titulo'; id: typeof TITULO.id };

/** Qué está encendido en la placa. Lo comparten la placa y la lista de proyectos. */
@Injectable({ providedIn: 'root' })
export class Senal {
  private readonly fijo = signal<Foco>({ clase: 'titulo', id: TITULO.id });
  private readonly previo = signal<Foco | null>(null);

  /** Lo que se ve encendido: lo que está bajo el puntero o, si no hay nada, lo elegido. */
  readonly foco = computed(() => this.previo() ?? this.fijo());
  readonly elegido = this.fijo.asReadonly();

  readonly proyecto = computed<Proyecto | null>(() => {
    const foco = this.foco();
    return foco.clase === 'proyecto' ? (PROYECTOS.find((p) => p.id === foco.id) ?? null) : null;
  });

  readonly tecnologia = computed(() => {
    const foco = this.foco();
    return foco.clase === 'tecnologia' ? (TECNOLOGIAS.find((t) => t.id === foco.id) ?? null) : null;
  });

  readonly proyectosEncendidos = computed(() => {
    const foco = this.foco();
    const encendidos = PROYECTOS.filter((p) => {
      if (foco.clase === 'titulo') return p.utn;
      if (foco.clase === 'proyecto') return p.id === foco.id;
      return p.tecnologias.includes(foco.id);
    });
    return new Set(encendidos.map((p) => p.id));
  });

  readonly tecnologiasEncendidas = computed(() => {
    const foco = this.foco();
    if (foco.clase === 'tecnologia') return new Set<TecnologiaId>([foco.id]);
    const encendidos = this.proyectosEncendidos();
    return new Set<TecnologiaId>(
      PROYECTOS.filter((p) => encendidos.has(p.id)).flatMap((p) => p.tecnologias),
    );
  });

  /** El riel del título se enciende con el título o con un proyecto de la carrera. */
  rielEncendido(proyecto: Proyecto): boolean {
    return !!proyecto.utn && this.foco().clase !== 'tecnologia' && this.proyectosEncendidos().has(proyecto.id);
  }

  readonly tituloEncendido = computed(() => PROYECTOS.some((p) => this.rielEncendido(p)));

  elegir(foco: Foco): void {
    this.previo.set(null);
    this.fijo.set(foco);
  }

  previsualizar(foco: Foco | null): void {
    this.previo.set(foco);
  }

  /** Una pista se enciende si une dos puntas encendidas. */
  pistaEncendida(tecnologia: TecnologiaId, proyecto: string): boolean {
    return this.tecnologiasEncendidas().has(tecnologia) && this.proyectosEncendidos().has(proyecto);
  }
}
