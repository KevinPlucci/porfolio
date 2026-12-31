import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROYECTOS, Proyecto, TECNOLOGIAS, TecnologiaId } from '../datos/proyectos';
import { Senal } from '../nucleo/senal';
import { Capturas } from './capturas';

const NOMBRES = new Map<TecnologiaId, string>(TECNOLOGIAS.map((t) => [t.id, t.nombre]));

@Component({
  selector: 'app-proyectos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Capturas],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.scss',
})
export class Proyectos {
  protected readonly senal = inject(Senal);
  protected readonly proyectos = PROYECTOS;

  protected nombre(id: TecnologiaId): string {
    return NOMBRES.get(id) ?? id;
  }

  protected tieneEnlaces(p: Proyecto): boolean {
    return !!(p.demo || p.apk || p.repo);
  }
}
