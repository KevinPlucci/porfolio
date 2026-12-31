import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ARCHIVO, Categoria } from '../datos/archivo';

/** Compara sin tildes ni mayúsculas. */
export const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

@Component({
  selector: 'app-archivo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './archivo.html',
  styleUrl: './archivo.scss',
})
export class Archivo {
  protected readonly categorias: (Categoria | 'Todos')[] = [
    'Todos',
    'Web',
    'Backend',
    'Escritorio y scripts',
    'Datos',
  ];
  protected readonly categoria = signal<Categoria | 'Todos'>('Todos');
  protected readonly busqueda = signal('');

  protected readonly visibles = computed(() => {
    const categoria = this.categoria();
    const texto = normalizar(this.busqueda().trim());
    return ARCHIVO.filter(
      (t) =>
        (categoria === 'Todos' || t.categoria === categoria) &&
        normalizar([t.nombre, t.detalle, t.anio, ...t.stack].join(' ')).includes(texto),
    );
  });

  protected limpiar(): void {
    this.categoria.set('Todos');
    this.busqueda.set('');
  }
}
