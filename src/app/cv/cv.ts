import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PERFIL } from '../datos/perfil';

@Component({
  selector: 'app-cv',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  templateUrl: './cv.html',
  styleUrl: './cv.scss',
})
export class Cv {
  protected readonly perfil = PERFIL;
  /** Dentro de un marco ajeno (una vista previa) el navegador bloquea la impresión. */
  protected readonly sePuedeImprimir = window.self === window.top;

  protected imprimir(): void {
    window.print();
  }

  protected sinProtocolo(url: string): string {
    return url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
  }
}
