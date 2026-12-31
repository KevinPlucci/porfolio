import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Captura } from '../datos/proyectos';

/** Milisegundos sin eventos de scroll para dar la tira por quieta. */
const ESPERA_SCROLL = 120;

/** Carrusel nativo (scroll con snap) y visor a pantalla completa con <dialog>. */
@Component({
  selector: 'app-capturas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './capturas.html',
  styleUrl: './capturas.scss',
  host: { '[class.movil]': 'movil()' },
})
export class Capturas {
  readonly capturas = input.required<Captura[]>();
  readonly nombre = input.required<string>();
  readonly movil = input(false);

  protected readonly actual = signal(0);
  protected readonly ampliada = computed(() => this.capturas()[this.actual()]);

  private readonly tira = viewChild.required<ElementRef<HTMLElement>>('tira');
  private readonly visor = viewChild.required<ElementRef<HTMLDialogElement>>('visor');

  private quieto?: ReturnType<typeof setTimeout>;

  protected mover(paso: number): void {
    const total = this.capturas().length;
    const destino = (this.actual() + paso + total) % total;
    clearTimeout(this.quieto);
    this.actual.set(destino);
    const tira = this.tira().nativeElement;
    const cuadro = tira.children[destino] as HTMLElement;
    tira.scrollTo({ left: cuadro.offsetLeft - tira.offsetLeft });
  }

  protected alDesplazar(): void {
    // Con las de teléfono entran varias a la vez: ahí «la actual» la decide quien toca.
    if (this.movil()) return;
    // Se espera a que la tira frene: a mitad de la animación la posición todavía no es la elegida.
    clearTimeout(this.quieto);
    this.quieto = setTimeout(() => {
      const tira = this.tira().nativeElement;
      this.actual.set(Math.round(tira.scrollLeft / tira.clientWidth));
    }, ESPERA_SCROLL);
  }

  protected ampliar(indice: number): void {
    this.actual.set(indice);
    this.visor().nativeElement.showModal();
  }

  protected cerrar(): void {
    this.visor().nativeElement.close();
  }

  /** Cierra al tocar afuera de la imagen. */
  protected tocarVisor(evento: MouseEvent): void {
    if (evento.target === this.visor().nativeElement) this.cerrar();
  }
}
