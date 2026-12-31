import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { PROYECTOS, TECNOLOGIAS, TITULO } from '../datos/proyectos';
import { Senal } from '../nucleo/senal';
import { rutear, rutearRiel } from './ruteo';

const ALTO = 440;
/** Espacio entre el procesador y los chips. */
const SALTO = 26;
const ANCHO_RIEL = 26;

@Component({
  selector: 'app-placa',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './placa.html',
  styleUrl: './placa.scss',
})
export class Placa {
  protected readonly senal = inject(Senal);
  protected readonly tecnologias = TECNOLOGIAS;
  protected readonly proyectos = PROYECTOS;
  protected readonly titulo = TITULO;
  protected readonly alto = ALTO;
  protected readonly salto = SALTO;
  protected readonly anchoRiel = ANCHO_RIEL;
  /** De abajo hacia arriba: así el tramo encendido más corto no queda tapado. */
  protected readonly riel = rutearRiel(PROYECTOS, { ancho: ANCHO_RIEL, alto: ALTO }, SALTO).map((r) => ({
    ...r,
    de: PROYECTOS.find((p) => p.id === r.proyecto)!,
  }));

  private readonly canal = viewChild.required<ElementRef<HTMLElement>>('canal');
  protected readonly ancho = signal(0);

  protected readonly pistas = computed(() =>
    rutear(TECNOLOGIAS, PROYECTOS, { ancho: this.ancho(), alto: ALTO }),
  );
  /** Las encendidas se dibujan al final para que queden por encima. */
  protected readonly encendidas = computed(() =>
    this.pistas().filter((p) => this.senal.pistaEncendida(p.tecnologia, p.proyecto)),
  );

  protected readonly lectura = computed(() => {
    const tecnologia = this.senal.tecnologia();
    const proyecto = this.senal.proyecto();
    if (proyecto) return { titulo: proyecto.nombre, texto: proyecto.bajada, enlace: proyecto.id };
    if (!tecnologia) {
      const cuantos = PROYECTOS.filter((p) => p.utn).length;
      return {
        titulo: `${TITULO.nombre}, ${TITULO.anio}.`,
        texto: `Me recibí en la UTN, Facultad Regional Avellaneda. Estos ${cuantos} proyectos los hice durante la carrera.`,
        enlace: null,
      };
    }
    const usan = PROYECTOS.filter((p) => p.tecnologias.includes(tecnologia.id));
    const nombres = new Intl.ListFormat('es').format(usan.map((p) => p.nombre));
    return {
      titulo: tecnologia.nombre,
      texto:
        usan.length === PROYECTOS.length
          ? `Está en los ${usan.length} proyectos principales.`
          : `${usan.length === 1 ? 'La usé en' : `La usé en ${usan.length} proyectos:`} ${nombres}.`,
      enlace: null,
    };
  });

  constructor() {
    const destruir = inject(DestroyRef);
    afterNextRender(() => {
      const el = this.canal().nativeElement;
      const medir = new ResizeObserver(() => this.ancho.set(el.clientWidth));
      medir.observe(el);
      destruir.onDestroy(() => medir.disconnect());
    });
  }

  /** Solo con mouse: en pantallas táctiles el «hover» queda pegado. */
  protected apuntar(evento: PointerEvent, foco: Parameters<Senal['elegir']>[0]): void {
    if (evento.pointerType === 'mouse') this.senal.previsualizar(foco);
  }
}
